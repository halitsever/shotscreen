<script setup>
import { computed, ref } from "vue";
import { commands, shellPath } from "./cleanup.js";

const PLACES = [["~/Desktop", "Desktop"], ["~/Pictures", "Pictures"], ["~", "My whole home folder"], ["", "Another folder"]];
const AGES = [[0, "Any age"], [7, "Older than a week"], [30, "Older than 30 days"], [365, "Older than a year"]];

const place = ref("~/Desktop");
const custom = ref("~/Pictures/Screenshots");
const days = ref(30);
const copied = ref("");
const folder = computed(() => place.value || custom.value);
const problem = computed(() => {
  if (!shellPath(folder.value)) return "Write the folder, for example ~/Pictures/Screenshots.";
  if (!/^[~/]/.test(folder.value.trim())) return "Start the folder with ~/ or /.";
  return "";
});
const lines = computed(() => commands(folder.value, days.value));

async function copy(which) {
  await navigator.clipboard.writeText(lines.value[which]);
  copied.value = which;
  setTimeout(() => (copied.value = ""), 1500);
}
</script>

<template>
  <div class="cc">
    <div class="cc-fields">
      <label>Look in <select v-model="place"><option v-for="[value, name] in PLACES" :key="name" :value="value">{{ name }}</option></select></label>
      <label>Screenshots <select v-model.number="days"><option v-for="[value, name] in AGES" :key="value" :value="value">{{ name }}</option></select></label>
      <label v-if="!place" class="cc-wide">Folder <input v-model="custom" type="text" spellcheck="false" autocapitalize="off" autocomplete="off" /></label>
    </div>
    <p v-if="problem" role="alert">{{ problem }}</p>
    <template v-else>
      <div v-for="[which, title] in [['list', '1. See which files it finds'], ['trash', '2. Move them to the Trash']]" :key="which">
        <p class="cc-title">{{ title }}</p>
        <pre tabindex="0"><code>{{ lines[which] }}</code></pre>
        <button type="button" @click="copy(which)">{{ copied === which ? "Copied" : "Copy" }}</button>
      </div>
      <p class="cc-note">Folders inside it are searched too. The files stay in the Trash until you empty it. Step 2 needs macOS 15 or later.</p>
    </template>
  </div>
</template>

<style scoped>
.cc { margin: 24px 0; padding: 20px; border: 1px solid var(--vp-c-divider); border-radius: 12px; background: var(--vp-c-bg-soft); }
.cc p { margin: 0; }
.cc-fields { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 14px; }
.cc label { font-size: 15px; font-weight: 500; }
.cc :is(select, input) { width: 100%; height: 42px; margin-top: 5px; padding: 0 12px; border: 1px solid var(--vp-c-divider); border-radius: 8px; background: var(--vp-c-bg); color: var(--vp-c-text-1); font-size: 16px; font-weight: 400; }
.cc select { appearance: auto; }
.cc-wide { grid-column: 1 / -1; }
.cc .cc-title { margin: 18px 0 8px; font-weight: 600; }
.cc pre { margin: 0; padding: 12px 14px; overflow-x: auto; border: 1px solid var(--vp-c-divider); border-radius: 8px; background: var(--vp-c-bg); }
.cc code { padding: 0; background: none; font-size: 14px; color: var(--vp-c-text-1); }
.cc button { min-height: 38px; margin-top: 8px; padding: 0 14px; border: 1px solid var(--vp-c-divider); border-radius: 8px; background: var(--vp-c-bg); font-size: 14px; font-weight: 500; }
.cc :is(select, input, button, pre):focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 2px; }
.cc [role="alert"], .cc .cc-note { margin-top: 14px; }
.cc .cc-note { font-size: 14px; color: var(--vp-c-text-2); }
@media (max-width: 560px) { .cc { padding: 14px; } }
</style>
