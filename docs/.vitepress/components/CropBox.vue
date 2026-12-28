<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { around, boxFrom, centred, clamp, grab, move } from "./crop.js";

/** With `snip` the box can also cut along a line drawn by hand. */
const props = defineProps({ snip: Boolean });

const src = ref("");
const image = ref(null);
const box = ref(null);
const ratio = ref(0);
const byHand = ref(props.snip);
const line = ref([]);
const error = ref("");
const done = ref("");
const over = ref(false);
const canCopy = ref(false);
const stage = ref(null);
const picture = ref(null);
let drag = null;
let turn = 0;

const ratios = [
  ["Free", 0],
  ["Square", 1],
  ["16:9", 16 / 9],
  ["4:3", 4 / 3],
];

const pct = (n, total) => `${(n / total) * 100}%`;
const frame = computed(() => {
  const b = box.value;
  const i = image.value;
  return b && i ? { left: pct(b.x, i.w), top: pct(b.y, i.h), width: pct(b.w, i.w), height: pct(b.h, i.h) } : {};
});
const outline = computed(() => line.value.map((p) => `${p.x},${p.y}`).join(" "));
const usable = computed(() => !!box.value && box.value.w > 0 && box.value.h > 0);

async function load(file) {
  const mine = ++turn;
  const url = URL.createObjectURL(file);
  const img = new Image();
  img.src = url;
  try {
    await img.decode();
    if (!img.naturalWidth) throw new Error("no size");
  } catch {
    URL.revokeObjectURL(url);
    if (mine === turn) error.value = "This browser can't open that file as an image.";
    return;
  }
  if (mine !== turn) return URL.revokeObjectURL(url);
  if (src.value) URL.revokeObjectURL(src.value);
  src.value = url;
  image.value = { w: img.naturalWidth, h: img.naturalHeight };
  error.value = done.value = "";
  ratio.value = 0;
  box.value = null;
  line.value = [];
}

function pick(e) {
  const file = e.target.files?.[0];
  if (file) load(file);
  e.target.value = "";
}

function drop(e) {
  over.value = false;
  const file = e.dataTransfer?.files?.[0];
  if (file) load(file);
}

function paste(e) {
  const file = [...(e.clipboardData?.files ?? [])].find((f) => f.type.startsWith("image/"));
  if (!file) return;
  e.preventDefault();
  load(file);
}

/** An example window, drawn here so nobody needs a file to try the box. */
function sample() {
  const c = document.createElement("canvas");
  c.width = 1200;
  c.height = 750;
  const g = c.getContext("2d");
  const rect = (color, x, y, w, h) => ((g.fillStyle = color), g.fillRect(x, y, w, h));
  rect("#5b7aa8", 0, 0, 1200, 750);
  rect("#ffffff", 150, 90, 900, 570);
  rect("#dfe3ea", 150, 90, 900, 56);
  ["#ff5f57", "#febc2e", "#28c840"].forEach((color, i) => {
    g.fillStyle = color;
    g.beginPath();
    g.arc(184 + i * 30, 118, 9, 0, 7);
    g.fill();
  });
  g.fillStyle = "#1f2937";
  g.font = "600 44px system-ui, sans-serif";
  g.fillText("Keep only this part", 210, 240);
  for (let i = 0; i < 5; i++) rect("#cbd2dc", 210, 290 + i * 56, i % 2 ? 620 : 760, 18);
  c.toBlob((blob) => blob && load(blob), "image/png");
}

function point(e) {
  const r = picture.value.getBoundingClientRect();
  return { x: ((e.clientX - r.left) / r.width) * image.value.w, y: ((e.clientY - r.top) / r.height) * image.value.h, scale: image.value.w / r.width };
}

const inside = (p) => ({ x: clamp(p.x, 0, image.value.w), y: clamp(p.y, 0, image.value.h) });

function down(e) {
  if (e.button) return;
  const p = point(e);
  if (byHand.value) {
    drag = { hand: true, id: e.pointerId };
    line.value = [inside(p)];
    box.value = null;
    done.value = "";
    return stage.value.setPointerCapture(e.pointerId);
  }
  const part = grab(box.value, p, (e.pointerType === "touch" ? 22 : 12) * p.scale);
  const b = box.value;
  if (part === "in") drag = { from: p, box: b };
  else if (part) drag = { corner: { x: part[1] === "l" ? b.x + b.w : b.x, y: part[0] === "t" ? b.y + b.h : b.y } };
  else drag = { corner: p, old: b };
  drag.id = e.pointerId;
  stage.value.setPointerCapture(e.pointerId);
  done.value = "";
}

function go(e) {
  if (!drag || e.pointerId !== drag.id) return;
  const p = point(e);
  if (drag.hand) return line.value.push(inside(p));
  box.value = drag.corner ? boxFrom(drag.corner, p, image.value, ratio.value) : move(drag.box, p.x - drag.from.x, p.y - drag.from.y, image.value);
}

function up(e) {
  if (!drag || e.pointerId !== drag.id) return;
  if (drag.hand) {
    const b = around(line.value, image.value);
    if (line.value.length > 2 && b.w > 1 && b.h > 1) box.value = b;
    else line.value = [];
  }
  /** A click without a drag keeps the box that was there. */
  if ("old" in drag && (!box.value || box.value.w < 2 || box.value.h < 2)) box.value = drag.old;
  drag = null;
}

function key(e) {
  const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
  if (!d || !image.value || byHand.value) return;
  e.preventDefault();
  done.value = "";
  const step = e.shiftKey ? 10 : 1;
  const b = box.value ?? { x: 0, y: 0, w: image.value.w, h: image.value.h };
  /** Option resizes from the bottom right corner, plain arrows move. */
  box.value = e.altKey
    ? boxFrom({ x: b.x, y: b.y }, { x: Math.max(b.x + 1, b.x + b.w + d[0] * step), y: Math.max(b.y + 1, b.y + b.h + d[1] * step) }, image.value, 0)
    : move(b, d[0] * step, d[1] * step, image.value);
}

function hand(on) {
  byHand.value = on;
  box.value = null;
  line.value = [];
  done.value = "";
}

function shape(value) {
  ratio.value = value;
  done.value = "";
  if (value) box.value = centred(image.value, value);
}

function cut() {
  const b = box.value;
  const c = document.createElement("canvas");
  c.width = b.w;
  c.height = b.h;
  const g = c.getContext("2d");
  if (byHand.value) {
    g.beginPath();
    for (const p of line.value) g.lineTo(p.x - b.x, p.y - b.y);
    g.clip();
  }
  g.drawImage(picture.value, b.x, b.y, b.w, b.h, 0, 0, b.w, b.h);
  return new Promise((resolve, reject) => c.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("empty"))), "image/png"));
}

async function copy() {
  try {
    /** Safari only allows the write when the promise is handed over inside the click. */
    await navigator.clipboard.write([new ClipboardItem({ "image/png": cut() })]);
    done.value = "Copied. Paste it with Command V.";
  } catch {
    done.value = "The browser didn't allow copying. Use Download instead.";
  }
}

async function save() {
  const { w, h } = box.value;
  const url = URL.createObjectURL(await cut());
  const a = document.createElement("a");
  a.href = url;
  a.download = `${byHand.value ? "snip" : "screenshot"}-${w}x${h}.png`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
  done.value = "Saved as a PNG. Your original file is unchanged.";
}

onMounted(() => {
  canCopy.value = typeof ClipboardItem !== "undefined" && !!navigator.clipboard?.write;
  window.addEventListener("paste", paste);
});
onBeforeUnmount(() => {
  window.removeEventListener("paste", paste);
  if (src.value) URL.revokeObjectURL(src.value);
});
</script>

<template>
  <div class="crop" :class="{ over }" @dragover.prevent="over = true" @dragleave="over = false" @drop.prevent="drop">
    <div v-if="!src" class="crop-start">
      <p><strong>Paste a screenshot with <kbd>Command</kbd> <kbd>V</kbd></strong></p>
      <p>or drop the file here</p>
      <div class="crop-row">
        <label class="crop-btn"><input type="file" accept="image/*" @change="pick" />Choose a file</label>
        <button type="button" class="crop-line" @click="sample">Try an example</button>
      </div>
    </div>
    <template v-else>
      <div v-if="snip" class="crop-row">
        <button type="button" class="crop-line" :aria-pressed="byHand" @click="hand(true)">Free-form</button>
        <button type="button" class="crop-line" :aria-pressed="!byHand" @click="hand(false)">Rectangle</button>
      </div>
      <div v-else class="crop-row">
        <button v-for="[name, value] in ratios" :key="name" type="button" class="crop-line" :aria-pressed="ratio === value" @click="shape(value)">{{ name }}</button>
      </div>
      <div ref="stage" class="crop-stage" tabindex="0" role="group" aria-label="Crop area. Arrow keys move the box, Option with arrow keys resizes it." @pointerdown="down" @pointermove="go" @pointerup="up" @pointercancel="up" @keydown="key">
        <img ref="picture" :src="src" alt="Your screenshot" draggable="false" />
        <svg v-if="line.length" class="crop-hand" :viewBox="`0 0 ${image.w} ${image.h}`" aria-hidden="true">
          <path v-if="usable" fill-rule="evenodd" :d="`M0 0H${image.w}V${image.h}H0ZM${outline}Z`" />
          <polyline :points="outline" />
        </svg>
        <div v-else-if="usable" class="crop-box" :style="frame"><i v-for="c in ['tl', 'tr', 'bl', 'br']" :key="c" :class="c"></i></div>
      </div>
      <p class="crop-size" aria-live="polite">
        <template v-if="usable">{{ box.w }} x {{ box.h }} pixels<template v-if="byHand">, transparent around your shape</template><template v-if="done">. {{ done }}</template></template>
        <template v-else-if="byHand">Draw around the part you want to keep. Let go to close the shape.</template>
        <template v-else>Drag over the part you want to keep. The image is {{ image.w }} x {{ image.h }} pixels.</template>
      </p>
      <div class="crop-row">
        <button v-if="canCopy" type="button" class="crop-btn" :disabled="!usable" @click="copy">Copy</button>
        <button type="button" :class="canCopy ? 'crop-line' : 'crop-btn'" :disabled="!usable" @click="save">Download</button>
        <label class="crop-line"><input type="file" accept="image/*" @change="pick" />Other image</label>
      </div>
    </template>
    <p v-if="error" class="crop-error" role="alert">{{ error }}</p>
  </div>
</template>

<style scoped>
.crop { margin: 24px 0; padding: 20px; border: 1px solid var(--vp-c-divider); border-radius: 12px; background: var(--vp-c-bg-soft); }
.crop.over { border-color: var(--vp-c-brand-1); }
.crop-start { padding: 20px 0; text-align: center; }
.crop-start p { margin: 0 0 4px; }
.crop-start .crop-row { justify-content: center; margin-top: 16px; }
.crop-row { display: flex; flex-wrap: wrap; gap: 8px; }
.crop-btn, .crop-line { position: relative; display: inline-flex; align-items: center; min-height: 40px; padding: 0 16px; border: 1px solid var(--vp-c-divider); border-radius: 8px; background: var(--vp-c-bg); font-size: 15px; font-weight: 500; line-height: 1.4; cursor: pointer; }
.crop-btn { border-color: transparent; background: var(--vp-button-brand-bg); color: var(--vp-button-brand-text); }
.crop-btn:disabled, .crop-line:disabled { opacity: 0.5; cursor: default; }
.crop-line[aria-pressed="true"] { border-color: var(--vp-c-brand-1); color: var(--vp-c-brand-1); font-weight: 600; }
.crop-row input { position: absolute; inset: 0; width: 100%; opacity: 0; cursor: pointer; }
.crop-row label:focus-within, .crop-stage:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 2px; }
.crop-stage { position: relative; width: fit-content; max-width: 100%; margin: 16px auto 0; overflow: hidden; border-radius: 4px; cursor: crosshair; touch-action: none; user-select: none; }
.crop-stage img { display: block; max-width: 100%; max-height: 60vh; width: auto; height: auto; }
.crop-box { position: absolute; box-shadow: 0 0 0 9999px rgb(0 0 0 / 0.5); outline: 1px solid #fff; cursor: move; }
.crop-box i { position: absolute; width: 14px; height: 14px; margin: -7px; border: 2px solid #fff; border-radius: 50%; background: var(--vp-c-brand-1); }
.crop-box .tl { left: 0; top: 0; cursor: nwse-resize; }
.crop-box .tr { left: 100%; top: 0; cursor: nesw-resize; }
.crop-box .bl { left: 0; top: 100%; cursor: nesw-resize; }
.crop-box .br { left: 100%; top: 100%; cursor: nwse-resize; }
.crop-hand { position: absolute; inset: 0; width: 100%; height: 100%; }
.crop-hand path { fill: rgb(0 0 0 / 0.5); }
.crop-hand polyline { fill: none; stroke: #fff; stroke-width: 2; vector-effect: non-scaling-stroke; }
.crop-size { margin: 12px 0; font-size: 15px; font-variant-numeric: tabular-nums; }
.crop-error { margin: 12px 0 0; padding: 12px 14px; border-radius: 8px; background: var(--vp-c-danger-soft); }
@media (max-width: 560px) { .crop { padding: 14px; } }
</style>
