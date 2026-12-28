<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";

const src = ref("");
const info = ref(null);
const error = ref("");
const picture = ref(null);
const canRead = ref(false);
let turn = 0;

const size = (bytes) => (bytes < 1e6 ? `${Math.max(1, Math.round(bytes / 1000))} KB` : `${(bytes / 1e6).toFixed(1)} MB`);
const two = (n) => String(n).padStart(2, "0");

function clear() {
  if (src.value) URL.revokeObjectURL(src.value);
  src.value = "";
  info.value = null;
}

async function show(file) {
  const mine = ++turn;
  const url = URL.createObjectURL(file);
  const img = new Image();
  img.src = url;
  try {
    await img.decode();
  } catch {
    URL.revokeObjectURL(url);
    if (mine !== turn) return;
    clear();
    error.value = "The clipboard holds a file that this browser can't show as an image.";
    return;
  }
  if (mine !== turn) return URL.revokeObjectURL(url);
  clear();
  error.value = "";
  src.value = url;
  info.value = { width: img.naturalWidth, height: img.naturalHeight, bytes: file.size };
}

/** Says what is on the clipboard when it is not a picture. */
function missing(text) {
  turn++;
  clear();
  error.value = text?.trim()
    ? "Your clipboard holds text, not a picture. Take the screenshot again and hold Control while you press the keys."
    : "There is no picture on your clipboard. Take the screenshot again and hold Control while you press the keys.";
}

function paste(e) {
  if (e.target instanceof Element && e.target.closest("input, textarea")) return;
  const file = [...(e.clipboardData?.files ?? [])].find((f) => f.type.startsWith("image/"));
  e.preventDefault();
  if (file) show(file);
  else missing(e.clipboardData?.getData("text/plain"));
}

async function read() {
  try {
    const items = await navigator.clipboard.read();
    for (const item of items) {
      const type = item.types.find((t) => t.startsWith("image/"));
      if (type) return show(await item.getType(type));
    }
    missing(items.some((item) => item.types.includes("text/plain")) ? "text" : "");
  } catch {
    error.value = "The browser didn't allow reading the clipboard. Press Command V instead.";
  }
}

function save(type) {
  const img = picture.value;
  const canvas = document.createElement("canvas");
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;
  const g = canvas.getContext("2d");
  /** JPEG has no transparency, and the shadow of a window would turn black. */
  if (type === "image/jpeg") {
    g.fillStyle = "#ffffff";
    g.fillRect(0, 0, canvas.width, canvas.height);
  }
  g.drawImage(img, 0, 0);
  canvas.toBlob(
    (blob) => {
      if (!blob) return (error.value = "The browser couldn't make the file.");
      const now = new Date();
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = `screenshot-${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}-${two(now.getHours())}${two(now.getMinutes())}${two(now.getSeconds())}.${type === "image/jpeg" ? "jpg" : "png"}`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 10000);
    },
    type,
    0.9,
  );
}

onMounted(() => {
  canRead.value = !!navigator.clipboard?.read;
  window.addEventListener("paste", paste);
});
onBeforeUnmount(() => {
  window.removeEventListener("paste", paste);
  clear();
});
</script>

<template>
  <div class="pb">
    <div v-if="!src" class="pb-start">
      <p><strong>Press <kbd>Command</kbd> <kbd>V</kbd> anywhere on this page</strong></p>
      <button v-if="canRead" type="button" class="pb-btn" @click="read">Or paste with a click</button>
    </div>
    <div aria-live="polite">
      <p v-if="error" class="pb-error">{{ error }}</p>
      <template v-if="src">
        <img ref="picture" :src="src" alt="The picture from your clipboard" />
        <p class="pb-info">Your clipboard holds a picture, {{ info.width }} x {{ info.height }} pixels, {{ size(info.bytes) }}.</p>
        <div class="pb-row">
          <button type="button" class="pb-btn main" @click="save('image/png')">Save as PNG</button>
          <button type="button" class="pb-btn" @click="save('image/jpeg')">Save as JPG</button>
          <button type="button" class="pb-btn" @click="clear">Clear</button>
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped>
.pb { margin: 24px 0; padding: 20px; border: 1px solid var(--vp-c-divider); border-radius: 12px; background: var(--vp-c-bg-soft); }
.pb p { margin: 0; }
.pb-start { display: grid; justify-items: center; gap: 14px; padding: 24px 0; text-align: center; }
.pb img { display: block; max-width: 100%; max-height: 50vh; margin: 0 auto; border: 1px solid var(--vp-c-divider); border-radius: 4px; }
.pb .pb-info { margin: 14px 0; font-size: 15px; }
.pb-row { display: flex; flex-wrap: wrap; gap: 10px; }
.pb-btn { min-height: 42px; padding: 0 16px; border: 1px solid var(--vp-c-divider); border-radius: 8px; background: var(--vp-c-bg); font-size: 15px; font-weight: 500; }
.pb-btn:hover { border-color: var(--vp-c-brand-1); }
.pb-btn.main { border-color: transparent; background: var(--vp-button-brand-bg); color: var(--vp-button-brand-text); }
.pb-btn:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 2px; }
.pb .pb-error { padding: 12px 14px; border-radius: 8px; background: var(--vp-c-danger-soft); }
@media (max-width: 560px) { .pb { padding: 14px; } }
</style>
