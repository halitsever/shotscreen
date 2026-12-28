<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";

const DIGITS = { Digit3: "3", Digit4: "4", Digit5: "5" };
const SEEN = { 3: "Did the screen flash or a thumbnail appear?", 4: "Did the pointer turn into a crosshair?", 5: "Did the toolbar open?" };

const mac = ref(true);
const held = ref([]);
/** "" while waiting, then what the last try showed. */
const result = ref("");
const digit = ref("4");
const control = ref(false);
let armed = false;

function mods(e) {
  held.value = [e.ctrlKey && "Control", e.altKey && "Option", e.shiftKey && "Shift", e.metaKey && "Command"].filter(Boolean);
}

function down(e) {
  mods(e);
  const key = DIGITS[e.code];
  if (key && e.metaKey && e.shiftKey) {
    e.preventDefault();
    armed = false;
    digit.value = key;
    result.value = "arrived";
  } else if (key && result.value === "nothing" && !e.metaKey && !e.ctrlKey && !e.altKey) {
    if (key === digit.value) result.value = "keyworks";
  } else if (e.metaKey && e.shiftKey) {
    armed = true;
    control.value = e.ctrlKey;
  } else if (e.altKey && e.shiftKey && key) {
    result.value = "option";
  }
}

/** The page saw Shift and Command, but no number: something else took it. */
function up(e) {
  mods(e);
  if (!armed || (e.metaKey && e.shiftKey)) return;
  armed = false;
  result.value = "taken";
}

/** The Screenshot toolbar can take the focus before the keys go up. */
function blur() {
  held.value = [];
  if (armed) result.value = "taken";
  armed = false;
}

function reset() {
  result.value = "";
  armed = false;
}

onMounted(() => {
  mac.value = /Mac/.test(navigator.platform) && navigator.maxTouchPoints === 0;
  window.addEventListener("keydown", down);
  window.addEventListener("keyup", up);
  window.addEventListener("blur", blur);
});
onBeforeUnmount(() => {
  window.removeEventListener("keydown", down);
  window.removeEventListener("keyup", up);
  window.removeEventListener("blur", blur);
});
</script>

<template>
  <div class="kt">
    <p v-if="!mac" class="kt-note">Open this page on the Mac that has the problem. The test needs its keyboard.</p>
    <template v-else>
      <div class="kt-pick">
        <span>Test</span>
        <button v-for="d in ['3', '4', '5']" :key="d" type="button" :aria-pressed="digit === d" @click="(digit = d), reset()">Shift Command {{ d }}</button>
      </div>
      <p class="kt-keys" aria-hidden="true">
        <kbd v-for="k in ['Shift', 'Command']" :key="k" :class="{ on: held.includes(k) }">{{ k }}</kbd>
        <kbd :class="{ on: result === 'arrived' }">{{ digit }}</kbd>
      </p>
      <div aria-live="polite">
        <p v-if="!result">Press <strong>Shift Command {{ digit }}</strong> now, then let go.</p>

        <template v-else-if="result === 'arrived'">
          <p class="kt-title">The shortcut is off</p>
          <p>The keys work, but they reached this page. macOS would have taken them if the shortcut was on. Open <strong>System Settings › Keyboard › Keyboard Shortcuts › Screenshots</strong> and tick it, or click <strong>Restore Defaults</strong>.</p>
        </template>

        <template v-else-if="result === 'taken'">
          <p class="kt-title">{{ SEEN[digit] }}</p>
          <div class="kt-row">
            <button type="button" class="kt-btn" @click="result = 'works'">Yes</button>
            <button type="button" class="kt-btn" @click="result = 'nothing'">No</button>
          </div>
        </template>

        <template v-else-if="result === 'works'">
          <p class="kt-title">The shortcut works, the file is the problem</p>
          <p v-if="control">You also held <strong>Control</strong>. That copies the screenshot and makes no file. Paste it with Command V.</p>
          <p v-else>Press <strong>Shift Command 5</strong>, click <strong>Options</strong> and look under <strong>Save to</strong>. That is where your screenshots go.</p>
        </template>

        <template v-else-if="result === 'nothing'">
          <p class="kt-title">Now press only {{ digit }}</p>
          <p>This shows whether the key itself works.</p>
          <div class="kt-row"><button type="button" class="kt-btn" @click="result = 'broken'">I pressed it, nothing changed</button></div>
        </template>

        <template v-else-if="result === 'keyworks'">
          <p class="kt-title">Another app probably takes the keys</p>
          <p>The {{ digit }} key works, but the page didn't see it together with Shift and Command. Quit screenshot, clipboard and window apps one by one and try again.</p>
        </template>

        <template v-else-if="result === 'broken'">
          <p class="kt-title">The {{ digit }} key doesn't reach the Mac</p>
          <p>Try another keyboard, or use the Screenshot app in <strong>Applications › Utilities</strong>, which needs no keys.</p>
        </template>

        <template v-else-if="result === 'option'">
          <p class="kt-title">You held Option instead of Command</p>
          <p>On a Windows keyboard, the Windows key is Command.</p>
        </template>
      </div>
      <button v-if="result" type="button" class="kt-again" @click="reset">Start again</button>
    </template>
  </div>
</template>

<style scoped>
.kt { margin: 24px 0; padding: 20px; border: 1px solid var(--vp-c-divider); border-radius: 12px; background: var(--vp-c-bg-soft); }
.kt p { margin: 0; }
.kt-pick { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; font-size: 15px; }
.kt button { min-height: 42px; padding: 0 16px; border: 1px solid var(--vp-c-divider); border-radius: 8px; background: var(--vp-c-bg); font-size: 15px; font-weight: 500; }
.kt button:hover, .kt-pick button[aria-pressed="true"] { border-color: var(--vp-c-brand-1); }
.kt-pick button[aria-pressed="true"] { color: var(--vp-c-brand-1); }
.kt button:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 2px; }
.kt .kt-keys { display: flex; justify-content: center; gap: 8px; margin: 28px 0; }
.kt-keys kbd { padding: 12px 16px; border: 1px solid var(--vp-c-divider); border-radius: 8px; background: var(--vp-c-bg); font-size: 16px; }
.kt-keys kbd.on { border-color: transparent; background: var(--vp-button-brand-bg); color: var(--vp-button-brand-text); }
.kt .kt-title { margin-bottom: 6px; font-size: 18px; font-weight: 600; }
.kt-row { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 14px; }
.kt .kt-again { margin-top: 18px; }
@media (max-width: 560px) { .kt { padding: 14px; } .kt-keys kbd { padding: 10px 12px; } }
</style>
