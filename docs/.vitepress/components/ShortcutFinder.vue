<script setup>
import { computed, ref } from "vue";

const keyboard = ref("mac");
const target = ref("screen");
const copy = ref(false);

const boards = { mac: "Apple keyboard", pc: "Windows keyboard" };
const targets = {
  screen: { label: "Entire screen", digit: "3" },
  area: { label: "Selected area", digit: "4", then: "Drag over the area, then let go of the mouse button." },
  window: { label: "One window", digit: "4", then: "Press Space, then click the window." },
  toolbar: { label: "Timer, recording and other options", digit: "5", then: "Pick what to capture in the toolbar." },
};

const names = computed(() => (keyboard.value === "pc" ? { command: "Windows", option: "Alt", control: "Ctrl" } : { command: "Command", option: "Option", control: "Control" }));
/** The toolbar sets its own save location, so Control does not apply to it. */
const canCopy = computed(() => target.value !== "toolbar");
const keys = computed(() => [...(copy.value && canCopy.value ? [names.value.control] : []), "Shift", names.value.command, targets[target.value].digit]);
const result = computed(() => {
  if (!canCopy.value) return "Open Options in the toolbar to choose where the file goes. Clipboard is one of the choices.";
  if (copy.value) return `Nothing is saved. Paste the image with ${names.value.command} V.`;
  return "The PNG file lands on your desktop.";
});
</script>

<template>
  <div class="finder">
    <fieldset>
      <legend>Your keyboard</legend>
      <label v-for="(name, id) in boards" :key="id"><input v-model="keyboard" type="radio" name="finder-keyboard" :value="id" /><span>{{ name }}</span></label>
    </fieldset>
    <fieldset>
      <legend>What to capture</legend>
      <label v-for="(t, id) in targets" :key="id"><input v-model="target" type="radio" name="finder-target" :value="id" /><span>{{ t.label }}</span></label>
    </fieldset>
    <label class="finder-copy" :class="{ off: !canCopy }"><input v-model="copy" type="checkbox" :disabled="!canCopy" /> Copy to the clipboard instead of saving a file</label>
    <div class="finder-out" aria-live="polite">
      <p class="finder-keys"><template v-for="(k, i) in keys" :key="k"><span v-if="i" aria-hidden="true">+</span><kbd>{{ k }}</kbd></template></p>
      <p v-if="targets[target].then">{{ targets[target].then }}<template v-if="target === 'window'"> Hold {{ names.option }} while you click to leave the shadow out.</template></p>
      <p>{{ result }}</p>
    </div>
  </div>
</template>

<style scoped>
.finder {
  margin: 24px 0;
  padding: 20px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}
.finder fieldset {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  min-width: 0;
  margin: 0 0 16px;
  padding: 0;
  border: 0;
}
.finder legend {
  margin-bottom: 8px;
  font-weight: 600;
}
.finder fieldset label {
  position: relative;
  cursor: pointer;
}
.finder fieldset input {
  position: absolute;
  inset: 0;
  opacity: 0;
  cursor: pointer;
}
.finder fieldset span {
  display: block;
  padding: 8px 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
  font-size: 15px;
  line-height: 1.4;
}
.finder fieldset input:checked + span {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  font-weight: 600;
}
.finder fieldset input:focus-visible + span {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}
.finder-copy {
  display: flex;
  gap: 8px;
  align-items: center;
  font-size: 15px;
}
.finder-copy.off {
  color: var(--vp-c-text-3);
}
.finder-out {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid var(--vp-c-divider);
}
.finder-out p {
  margin: 8px 0 0;
}
.finder-keys {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}
.finder-keys kbd {
  padding: 8px 14px;
  border: 1px solid var(--vp-c-divider);
  border-bottom-width: 3px;
  border-radius: 8px;
  background: var(--vp-c-bg);
  font-size: 18px;
  font-weight: 600;
}
</style>
