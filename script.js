/**
 * CipherKey — Secure Password Generator
 * Author: Deepika
 * Version: 1.0.0
 *
 * Uses the Web Crypto API (crypto.getRandomValues) for
 * cryptographically secure pseudo-random number generation (CSPRNG).
 */

"use strict";

/* ============================================================
   CHARACTER SETS
   ============================================================ */
const CHAR_SETS = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers:   "0123456789",
  symbols:   "!@#$%^&*()-_=+[]{}|;:',.<>?/`~",
};

/* ============================================================
   STATE
   ============================================================ */
let currentPassword = "";

/* ============================================================
   DOM REFERENCES
   ============================================================ */
const $ = (id) => document.getElementById(id);

const els = {
  passwordOutput:   $("passwordOutput"),
  passwordPlaceholder: $("passwordPlaceholder"),
  copyBtn:          $("copyBtn"),
  copyIcon:         $("copyIcon"),
  checkIcon:        $("checkIcon"),
  strengthBar:      $("strengthBar"),
  strengthText:     $("strengthText"),
  entropyValue:     $("entropyValue"),
  lengthRange:      $("lengthRange"),
  lengthDisplay:    $("lengthDisplay"),
  errorMessage:     $("errorMessage"),
  generateBtn:      $("generateBtn"),
  toastContainer:   $("toastContainer"),
  uppercase:        $("uppercase"),
  lowercase:        $("lowercase"),
  numbers:          $("numbers"),
  symbols:          $("symbols"),
};

/* ============================================================
   CSPRNG — Cryptographically Secure Random Integer
   ============================================================ */
function secureRandom(max) {
  // Use crypto.getRandomValues to avoid Math.random() bias
  const array = new Uint32Array(1);
  let result;
  do {
    crypto.getRandomValues(array);
    result = array[0];
  } while (result >= Math.floor(4294967296 / max) * max);
  return result % max;
}

/* ============================================================
   GET ACTIVE CHARACTER POOL
   ============================================================ */
function getCharPool() {
  let pool = "";
  if (els.uppercase.checked) pool += CHAR_SETS.uppercase;
  if (els.lowercase.checked) pool += CHAR_SETS.lowercase;
  if (els.numbers.checked)   pool += CHAR_SETS.numbers;
  if (els.symbols.checked)   pool += CHAR_SETS.symbols;
  return pool;
}

/* ============================================================
   GENERATE PASSWORD
   ============================================================ */
function generatePassword() {
  const pool   = getCharPool();
  const length = parseInt(els.lengthRange.value, 10);

  // Validation
  if (!pool) {
    showError();
    triggerShake(els.generateBtn);
    return;
  }

  hideError();

  // Build password — ensure at least one char from each selected set
  const requiredChars = [];
  if (els.uppercase.checked) requiredChars.push(CHAR_SETS.uppercase[secureRandom(CHAR_SETS.uppercase.length)]);
  if (els.lowercase.checked) requiredChars.push(CHAR_SETS.lowercase[secureRandom(CHAR_SETS.lowercase.length)]);
  if (els.numbers.checked)   requiredChars.push(CHAR_SETS.numbers[secureRandom(CHAR_SETS.numbers.length)]);
  if (els.symbols.checked)   requiredChars.push(CHAR_SETS.symbols[secureRandom(CHAR_SETS.symbols.length)]);

  const remaining = length - requiredChars.length;
  const passwordArray = [...requiredChars];

  for (let i = 0; i < remaining; i++) {
    passwordArray.push(pool[secureRandom(pool.length)]);
  }

  // Fisher-Yates shuffle for uniform distribution
  for (let i = passwordArray.length - 1; i > 0; i--) {
    const j = secureRandom(i + 1);
    [passwordArray[i], passwordArray[j]] = [passwordArray[j], passwordArray[i]];
  }

  currentPassword = passwordArray.join("");

  // Display
  renderPassword(currentPassword);
  updateStrength(currentPassword, pool.length);
  resetCopyBtn();

  // Animate generate button icon
  animateRefreshIcon();
}

/* ============================================================
   RENDER PASSWORD
   ============================================================ */
function renderPassword(password) {
  els.passwordPlaceholder.style.display = "none";
  els.passwordOutput.classList.add("visible");
  els.passwordOutput.textContent = password;
  els.copyBtn.disabled = false;

  // Typewriter reveal effect
  els.passwordOutput.style.opacity = "0";
  els.passwordOutput.style.transform = "translateY(4px)";
  requestAnimationFrame(() => {
    els.passwordOutput.style.transition = "opacity 0.25s ease, transform 0.25s ease";
    els.passwordOutput.style.opacity = "1";
    els.passwordOutput.style.transform = "translateY(0)";
  });
}

/* ============================================================
   ENTROPY CALCULATION (Shannon)
   ============================================================ */
function calcEntropy(length, poolSize) {
  if (poolSize === 0 || length === 0) return 0;
  return Math.floor(length * Math.log2(poolSize));
}

/* ============================================================
   UPDATE STRENGTH INDICATOR
   ============================================================ */
function updateStrength(password, poolSize) {
  const entropy = calcEntropy(password.length, poolSize);
  els.entropyValue.textContent = `${entropy} bits`;

  let level, label, pct;

  if (entropy < 40) {
    level = "weak";   label = "Weak";   pct = 22;
  } else if (entropy < 72) {
    level = "medium"; label = "Fair";   pct = 58;
  } else if (entropy < 100) {
    level = "strong"; label = "Strong"; pct = 80;
  } else {
    level = "strong"; label = "Excellent"; pct = 100;
  }

  // Update bar
  els.strengthBar.style.width = `${pct}%`;
  els.strengthBar.className = `strength-bar-fill ${level}`;

  // Update text
  els.strengthText.textContent = label;
  els.strengthText.className = `strength-text ${level}`;

  // Update progressbar aria
  const track = els.strengthBar.parentElement;
  track.setAttribute("aria-valuenow", pct);

  // Colour the entropy value
  const colours = { weak: "#fca5a5", medium: "#fcd34d", strong: "#6ee7b7" };
  els.entropyValue.style.color = colours[level] || "var(--text-muted)";
}

/* ============================================================
   COPY PASSWORD
   ============================================================ */
async function copyPassword() {
  if (!currentPassword) return;

  try {
    await navigator.clipboard.writeText(currentPassword);
    showCopySuccess();
    showToast("Password copied to clipboard!", "success");
  } catch (err) {
    // Fallback for older browsers / insecure contexts
    fallbackCopy(currentPassword);
  }
}

function fallbackCopy(text) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.cssText = "position:fixed;top:-9999px;left:-9999px;opacity:0;";
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
    showCopySuccess();
    showToast("Password copied!", "success");
  } catch {
    showToast("Copy failed. Please copy manually.", "error");
  }
  document.body.removeChild(ta);
}

function showCopySuccess() {
  els.copyBtn.classList.add("copied");
  els.copyIcon.classList.add("hidden");
  els.checkIcon.classList.add("visible");

  setTimeout(resetCopyBtn, 2200);
}

function resetCopyBtn() {
  els.copyBtn.classList.remove("copied");
  els.copyIcon.classList.remove("hidden");
  els.checkIcon.classList.remove("visible");
}

/* ============================================================
   UPDATE LENGTH
   ============================================================ */
function updateLength(value) {
  els.lengthDisplay.textContent = value;
  els.lengthRange.setAttribute("aria-valuenow", value);
  // Auto-regenerate if a password exists
  if (currentPassword) {
    generatePassword();
  }
}

/* ============================================================
   UPDATE OPTIONS (checkbox change)
   ============================================================ */
function updateOptions() {
  // Auto-regenerate if a password exists
  if (currentPassword) {
    generatePassword();
  }
}

/* ============================================================
   ERROR HANDLING
   ============================================================ */
function showError() {
  els.errorMessage.classList.remove("hidden");
  showToast("Please select at least one character type.", "warning");
}

function hideError() {
  els.errorMessage.classList.add("hidden");
}

/* ============================================================
   ANIMATIONS
   ============================================================ */
function triggerShake(el) {
  el.style.animation = "none";
  void el.offsetWidth; // reflow
  el.style.animation = "";
}

function animateRefreshIcon() {
  const icon = els.generateBtn.querySelector(".btn-icon");
  if (!icon) return;
  icon.style.animation = "spin 0.5s ease";
  icon.addEventListener("animationend", () => {
    icon.style.animation = "";
  }, { once: true });
}

/* ============================================================
   TOAST NOTIFICATIONS
   ============================================================ */
function showToast(message, type = "success") {
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span class="toast-dot"></span>
    <span>${message}</span>
  `;
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");

  els.toastContainer.appendChild(toast);

  // Auto-dismiss after 2.8s
  setTimeout(() => {
    toast.classList.add("toast-exit");
    toast.addEventListener("animationend", () => toast.remove(), { once: true });
  }, 2800);
}

/* ============================================================
   KEYBOARD SHORTCUTS
   ============================================================ */
document.addEventListener("keydown", (e) => {
  // Ctrl/Cmd + G → Generate
  if ((e.ctrlKey || e.metaKey) && e.key === "g") {
    e.preventDefault();
    generatePassword();
  }
  // Ctrl/Cmd + C → Copy (when not selecting text)
  if ((e.ctrlKey || e.metaKey) && e.key === "k") {
    e.preventDefault();
    if (currentPassword) copyPassword();
  }
});

/* ============================================================
   INIT — Auto-generate on page load
   ============================================================ */
(function init() {
  // Set initial length display
  els.lengthDisplay.textContent = els.lengthRange.value;

  // Generate a password immediately
  generatePassword();

  // Keyboard accessibility for option cards
  document.querySelectorAll(".option-card").forEach((card) => {
    card.addEventListener("keydown", (e) => {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        const cb = card.querySelector("input[type=checkbox]");
        if (cb) {
          cb.checked = !cb.checked;
          cb.dispatchEvent(new Event("change"));
        }
      }
    });
  });
})();
