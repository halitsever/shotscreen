<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

const sizes = [
  { name: "Small phone", width: 360, height: 800 },
  { name: "iPhone 15", width: 393, height: 852 },
  { name: "iPhone 15 Pro Max", width: 430, height: 932 },
  { name: "iPad", width: 820, height: 1180 },
];

const address = ref("");
const picked = ref(1);
const sideways = ref(false);
const message = ref("");
const shown = ref("");
const stage = ref(null);
const room = ref(0);

const size = computed(() => {
  const { width, height } = sizes[picked.value];
  return sideways.value ? { width: height, height: width } : { width, height };
});
/** The frame keeps the phone's real width and is only drawn smaller when the column is narrower. */
const scale = computed(() => (room.value ? Math.min(1, room.value / size.value.width) : 1));

/** Adds https:// (http:// for local servers) and lets only web addresses through. */
const read = () => {
  const text = address.value.trim();
  const local = /^(localhost|127\.0\.0\.1|\[::1\])(:|\/|$)/i.test(text);
  const full = /^[a-z][a-z\d+.-]*:\/\//i.test(text) ? text : `${local ? "http" : "https"}://${text}`;
  try {
    const url = new URL(full);
    if (!text || !/^https?:$/.test(url.protocol) || (!local && !url.hostname.includes("."))) throw new Error("not a site");
    message.value = "";
    return url.href;
  } catch {
    message.value = "Type a web address, for example example.com or localhost:3000.";
    return "";
  }
};

const openWindow = () => {
  const url = read();
  if (!url) return;
  const popup = window.open(url, "_blank", `popup,width=${size.value.width},height=${size.value.height}`);
  if (popup) popup.opener = null;
  else message.value = "Your browser blocked the new window. Allow pop-ups for this page and try again.";
};

const showHere = () => {
  shown.value = read();
};

let observer;
onMounted(() => {
  observer = new ResizeObserver(([entry]) => (room.value = entry.contentRect.width));
  observer.observe(stage.value);
});
onBeforeUnmount(() => observer?.disconnect());
</script>

<template>
  <form class="viewer" @submit.prevent="openWindow">
    <label class="viewer-address">
      <span>Website address</span>
      <input v-model="address" type="text" inputmode="url" autocapitalize="off" autocomplete="off" spellcheck="false" placeholder="example.com" />
    </label>
    <fieldset>
      <legend>Screen size</legend>
      <label v-for="(s, i) in sizes" :key="s.name"><input v-model="picked" type="radio" name="viewer-size" :value="i" /><span>{{ s.name }}</span></label>
    </fieldset>
    <label class="viewer-turn"><input v-model="sideways" type="checkbox" /> Turn it sideways</label>
    <div class="viewer-buttons">
      <button type="submit">Open in a {{ size.width }} x {{ size.height }} window</button>
      <button type="button" class="second" @click="showHere">Show it here</button>
    </div>
    <p v-if="message" class="viewer-message" role="alert">{{ message }}</p>
    <div ref="stage" class="viewer-stage">
      <template v-if="shown">
        <p>Blank or an error? Then the site doesn't allow being shown inside another page. Use the window button instead.</p>
        <div class="viewer-frame" :style="{ width: `${size.width * scale}px`, height: `${size.height * scale}px` }">
          <iframe
            :src="shown"
            :style="{ width: `${size.width}px`, height: `${size.height}px`, transform: `scale(${scale})` }"
            sandbox="allow-scripts allow-same-origin allow-forms"
            referrerpolicy="no-referrer"
            title="The website at phone size"
          />
        </div>
      </template>
    </div>
  </form>
</template>

<style scoped>
.viewer {
  margin: 24px 0;
  padding: 20px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}
.viewer-address span,
.viewer legend {
  display: block;
  margin-bottom: 8px;
  padding: 0;
  font-weight: 600;
}
.viewer-address input {
  width: 100%;
  min-height: 44px;
  padding: 8px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
  font-size: 16px;
}
.viewer fieldset {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  min-width: 0;
  margin: 16px 0;
  padding: 0;
  border: 0;
}
.viewer fieldset label {
  position: relative;
  cursor: pointer;
}
.viewer fieldset input {
  position: absolute;
  inset: 0;
  opacity: 0;
  cursor: pointer;
}
.viewer fieldset span {
  display: block;
  padding: 8px 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
  font-size: 15px;
  line-height: 1.4;
}
.viewer fieldset input:checked + span {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  font-weight: 600;
}
.viewer-address input:focus-visible,
.viewer button:focus-visible,
.viewer fieldset input:focus-visible + span {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}
.viewer-turn {
  display: flex;
  gap: 8px;
  align-items: center;
  font-size: 15px;
}
.viewer-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 16px;
}
.viewer button {
  min-height: 44px;
  padding: 0 16px;
  border: 1px solid var(--vp-button-brand-border);
  border-radius: 8px;
  background: var(--vp-button-brand-bg);
  color: var(--vp-button-brand-text);
  font-size: 15px;
  font-weight: 600;
}
.viewer button.second {
  border-color: var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
}
.viewer p {
  margin: 12px 0;
  font-size: 15px;
  line-height: 1.6;
}
.viewer .viewer-message {
  color: var(--vp-c-danger-1);
}
.viewer-frame {
  overflow: hidden;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: #fff;
  box-sizing: content-box;
}
.viewer-frame iframe {
  display: block;
  max-width: none;
  border: 0;
  transform-origin: 0 0;
}
</style>
