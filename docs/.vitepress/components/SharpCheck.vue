<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { origin, readInfo, zoomFor } from "./sharp.js";

const screenInfo = ref(null);
const file = ref(null);
const error = ref("");
const over = ref(false);
const want = ref("");
let turn = 0;

function measure() {
  const scale = window.devicePixelRatio || 1;
  screenInfo.value = { w: Math.round(screen.width * scale), h: Math.round(screen.height * scale), scale: Math.round(scale * 100) / 100 };
}

async function load(f) {
  const mine = ++turn;
  error.value = "";
  const url = URL.createObjectURL(f);
  const img = new Image();
  img.src = url;
  try {
    await img.decode();
    const info = readInfo(new Uint8Array(await f.slice(0, 200000).arrayBuffer()));
    if (mine !== turn) return;
    file.value = { ...info, name: f.name, w: img.naturalWidth, h: img.naturalHeight };
  } catch {
    if (mine === turn) error.value = "This browser can't open that file as an image.";
  } finally {
    URL.revokeObjectURL(url);
  }
}
function pick(e) {
  if (e.target.files?.[0]) load(e.target.files[0]);
  e.target.value = "";
}
function drop(e) {
  over.value = false;
  if (e.dataTransfer?.files?.[0]) load(e.dataTransfer.files[0]);
}
function paste(e) {
  const f = [...(e.clipboardData?.files ?? [])].find((one) => one.type.startsWith("image/"));
  if (!f) return;
  e.preventDefault();
  load(f);
}

const target = computed(() => Math.min(100000, Math.max(0, Math.round(Number(want.value) || 0))));
const advice = computed(() => {
  const f = file.value;
  const n = target.value;
  if (!f || !n) return "";
  if (f.w >= n) return `Enough. You have ${f.w} pixels, so the image will only be made smaller.`;
  const zoom = zoomFor(f.w, n);
  const start = `Not enough: ${f.w} pixels would be stretched to ${n}.`;
  return zoom
    ? `${start} If it shows a web page, zoom the page from 100% to ${zoom}% and take the same part again.`
    : `${start} That is more than five times as wide, so zooming is not enough. Use one of the other ways below.`;
});

onMounted(() => {
  measure();
  window.addEventListener("resize", measure);
  window.addEventListener("paste", paste);
});
onBeforeUnmount(() => {
  window.removeEventListener("resize", measure);
  window.removeEventListener("paste", paste);
});
</script>

<template>
  <section class="sc" :class="{ over }" aria-label="Check a screenshot's resolution" @dragover.prevent="over = true" @dragleave="over = false" @drop.prevent="drop">
    <p v-if="screenInfo">A full screenshot of the screen you are on now has about <b>{{ screenInfo.w }} x {{ screenInfo.h }}</b> pixels<template v-if="screenInfo.scale !== 1">, {{ screenInfo.scale }} for each point</template>.</p>
    <div class="sc-row">
      <label class="sc-btn"><input type="file" accept="image/*" @change="pick" />Check a screenshot</label>
      <span>or paste one, or drop it here. It stays in this page.</span>
    </div>
    <div v-if="file" class="sc-out" role="status">
      <p><b>{{ file.w }} x {{ file.h }} pixels</b>, {{ file.kind }}</p>
      <p>{{ origin(file) }}</p>
      <ul>
        <li>Sharp on a Retina screen up to {{ Math.floor(file.w / 2) }} points wide</li>
        <li>Sharp on paper up to {{ (file.w / 300 * 2.54).toFixed(1) }} cm ({{ (file.w / 300).toFixed(1) }} in) wide, at 300 dots per inch</li>
      </ul>
      <label class="sc-want" for="sc-want">Width you need, in pixels</label>
      <input id="sc-want" v-model="want" type="number" inputmode="numeric" min="1" placeholder="2400" />
      <p v-if="advice">{{ advice }}</p>
    </div>
    <p v-if="error" class="sc-error" role="alert">{{ error }}</p>
  </section>
</template>

<style scoped>
.sc { margin: 24px 0; padding: 20px; border: 1px solid var(--vp-c-divider); border-radius: 12px; background: var(--vp-c-bg-soft); }
.sc.over { border-color: var(--vp-c-brand-1); }
.sc p { margin: 0 0 14px; }
.sc-row { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 14px; font-size: 15px; }
.sc-btn { position: relative; display: inline-flex; align-items: center; min-height: 42px; padding: 0 16px; border-radius: 8px; background: var(--vp-button-brand-bg); color: var(--vp-button-brand-text); font-weight: 500; cursor: pointer; }
.sc-btn input { position: absolute; inset: 0; width: 100%; opacity: 0; cursor: pointer; }
.sc-btn:focus-within, #sc-want:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 2px; }
.sc-out { margin-top: 18px; padding-top: 16px; border-top: 1px solid var(--vp-c-divider); }
.sc-out ul { margin: 0 0 16px; }
.sc-want { display: block; margin-bottom: 6px; font-weight: 500; }
#sc-want { width: 140px; min-height: 42px; margin-bottom: 12px; padding: 0 12px; border: 1px solid var(--vp-c-divider); border-radius: 8px; background: var(--vp-c-bg); font-size: 16px; }
.sc-out p:last-child { margin-bottom: 0; }
.sc .sc-error { margin: 14px 0 0; padding: 12px 14px; border-radius: 8px; background: var(--vp-c-danger-soft); }
@media (max-width: 560px) { .sc { padding: 14px; } }
</style>
