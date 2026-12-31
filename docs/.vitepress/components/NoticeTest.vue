<script setup>
import { computed, onBeforeUnmount, ref } from "vue";

const LENGTH = 30;
const running = ref(false);
const done = ref(false);
const left = ref(LENGTH);
const events = ref([]);
let started = 0;
let timer = 0;
let size = "";

const names = computed(() => new Set(events.value.map((e) => e.kind)));
const verdict = computed(() => {
  if (!events.value.length) return "This page noticed nothing. If you took a screenshot, it has no idea.";
  if (names.value.has("print")) return "This page saw the Print Screen key. It still doesn't know whether a picture was saved.";
  if (names.value.has("blur") || names.value.has("hide")) return "This page saw that you looked away for a moment. A message or another window looks the same.";
  if (names.value.has("size")) return "This page saw its own size change, as some full page capture tools cause.";
  return "This page saw some keys. It can't tell a screenshot from any other shortcut.";
});

function add(kind, text) {
  const at = ((performance.now() - started) / 1000).toFixed(1);
  if (events.value.length < 40) events.value.push({ kind, text, at });
}

function down(e) {
  if (e.repeat) return;
  if (e.key === "PrintScreen") add("print", "Print Screen key pressed");
  else if (["Shift", "Meta", "Control", "Alt"].includes(e.key)) add("keys", `${{ Meta: "Command or Windows", Alt: "Option or Alt" }[e.key] ?? e.key} key pressed`);
  else if (e.metaKey || e.ctrlKey) add("keys", "Another key pressed together with it");
}
function up(e) {
  // Windows gives a page the release of Print Screen, often without the press.
  if (e.key === "PrintScreen" && !names.value.has("print")) add("print", "Print Screen key released");
}
const blur = () => add("blur", "The page lost the focus");
const hide = () => add("hide", document.hidden ? "The page was hidden" : "The page is visible again");
function resize() {
  const now = `${innerWidth} × ${innerHeight}`;
  if (now !== size) add("size", `The page changed size to ${now}`);
  size = now;
}

const LISTEN = [
  [() => window, "keydown", down],
  [() => window, "keyup", up],
  [() => window, "blur", blur],
  [() => document, "visibilitychange", hide],
  [() => window, "resize", resize],
];

function start() {
  events.value = [];
  done.value = false;
  running.value = true;
  left.value = LENGTH;
  started = performance.now();
  size = `${innerWidth} × ${innerHeight}`;
  for (const [target, name, handler] of LISTEN) target().addEventListener(name, handler);
  timer = setInterval(() => {
    left.value = Math.max(0, LENGTH - Math.floor((performance.now() - started) / 1000));
    if (!left.value) stop();
  }, 250);
}

function stop() {
  if (!running.value) return;
  clearInterval(timer);
  for (const [target, name, handler] of LISTEN) target().removeEventListener(name, handler);
  running.value = false;
  done.value = true;
}
onBeforeUnmount(stop);
</script>

<template>
  <div class="nt">
    <p class="nt-title">Test it: does this page notice your screenshot?</p>
    <p v-if="!running && !done">Start the test, then take a screenshot of this page the way you normally do. The page shows everything it was told.</p>
    <p v-if="running">Take the screenshot now, then come back here. {{ left }} seconds left.</p>
    <div class="nt-row">
      <button v-if="!running" type="button" @click="start">{{ done ? "Test again" : "Start the test" }}</button>
      <button v-else type="button" @click="stop">I took it, show the result</button>
    </div>
    <div aria-live="polite">
      <p v-if="done" class="nt-verdict">{{ verdict }}</p>
    </div>
    <ol v-if="events.length" class="nt-log">
      <li v-for="(e, i) in events" :key="i"><span>{{ e.at }} s</span> {{ e.text }}</li>
    </ol>
    <p class="nt-note">Nothing is sent anywhere. The list is gone when you reload.</p>
  </div>
</template>

<style scoped>
.nt { margin: 24px 0; padding: 20px; border: 1px solid var(--vp-c-divider); border-radius: 12px; background: var(--vp-c-bg-soft); }
.nt p { margin: 0; }
.nt .nt-title { margin-bottom: 6px; font-size: 18px; font-weight: 600; }
.nt-row { margin-top: 14px; }
.nt button { min-height: 42px; padding: 0 16px; border: 1px solid var(--vp-c-divider); border-radius: 8px; background: var(--vp-c-bg); font-size: 15px; font-weight: 500; }
.nt button:hover { border-color: var(--vp-c-brand-1); }
.nt button:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 2px; }
.nt .nt-verdict { margin-top: 16px; font-weight: 600; }
.nt .nt-log { max-height: 260px; margin: 12px 0 0; padding: 0; overflow-y: auto; list-style: none; }
.nt-log li { margin: 0; padding: 7px 0; border-top: 1px solid var(--vp-c-divider); font-size: 15px; }
.nt-log span { display: inline-block; min-width: 56px; color: var(--vp-c-text-2); font-variant-numeric: tabular-nums; }
.nt .nt-note { margin-top: 14px; font-size: 14px; color: var(--vp-c-text-2); }
@media (max-width: 560px) { .nt { padding: 14px; } }
</style>
