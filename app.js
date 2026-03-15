const IDEAS_KEY = "eurekaIdeasEncryptedV2";
const SETTINGS_KEY = "eurekaSettingsV2";
const ENCRYPTION_KEY_KEY = "eurekaLocalEncryptionKeyV2";
const LEGACY_IDEAS_KEY = "ideas";
const UNLOCK_WINDOW_MS = 10 * 60 * 1000;
const DELETE_DELAY_HOURS = 24;

const PAGES = {
  wake: document.getElementById("wakePage"),
  front: document.getElementById("frontPage"),
  capture: document.getElementById("capturePage"),
  ideas: document.getElementById("ideasPage"),
  settings: document.getElementById("settingsPage"),
  pin: document.getElementById("pinPage")
};

const wakeStatus = document.getElementById("wakeStatus");
const captureStatus = document.getElementById("captureStatus");
const pinStatus = document.getElementById("pinStatus");

const captureBtn = document.getElementById("captureBtn");
const viewIdeasBtn = document.getElementById("viewIdeasBtn");
const settingsBtn = document.getElementById("settingsBtn");
const backFromCapture = document.getElementById("backFromCapture");
const backFromIdeas = document.getElementById("backFromIdeas");
const backFromSettings = document.getElementById("backFromSettings");

const enableWakeWordBtn = document.getElementById("enableWakeWordBtn");
const enableShakeBtn = document.getElementById("enableShakeBtn");
const manualOpenBtn = document.getElementById("manualOpenBtn");

const saveIdeaBtn = document.getElementById("saveIdeaBtn");
const ideaTitle = document.getElementById("ideaTitle");
const ideaCategory = document.getElementById("ideaCategory");
const ideaContent = document.getElementById("ideaContent");
const talkToTextToggle = document.getElementById("talkToTextToggle");
const recordToggle = document.getElementById("recordToggle");

const sortSelect = document.getElementById("sortSelect");
const ideasList = document.getElementById("ideasList");

const pinInput = document.getElementById("pinInput");
const pinConfirmInput = document.getElementById("pinConfirmInput");
const savePinBtn = document.getElementById("savePinBtn");
const removePinBtn = document.getElementById("removePinBtn");
const cloudBackupToggle = document.getElementById("cloudBackupToggle");

const pinVerifyInput = document.getElementById("pinVerifyInput");
const unlockBtn = document.getElementById("unlockBtn");
const cancelUnlockBtn = document.getElementById("cancelUnlockBtn");

let ideas = [];
let settings = {
  pinSalt: null,
  pinHash: null,
  cloudBackup: false
};

let unlockExpiresAt = 0;
let pendingUnlockAction = null;
let appAwake = false;
let sortMode = "date-desc";

let wakeRecognition = null;
let captureRecognition = null;
let shouldKeepCaptureRecognition = false;

let mediaRecorder = null;
let recordingStream = null;
let recordingChunks = [];
let currentAudioBlob = null;

let shakeEnabled = false;
let shakeCount = 0;
let lastShakeAt = 0;
const SHAKE_THRESHOLD = 14;
const SHAKE_INTERVAL_MS = 300;
const SHAKE_RESET_MS = 2400;

function showPage(page) {
  Object.values(PAGES).forEach((el) => el.classList.add("hidden"));
  page.classList.remove("hidden");
}

function showFrontPage() {
  showPage(PAGES.front);
}

function hasPin() {
  return Boolean(settings.pinSalt && settings.pinHash);
}

function isUnlocked() {
  if (!hasPin()) return true;
  return Date.now() < unlockExpiresAt;
}

function setStatus(el, msg) {
  el.textContent = msg || "";
}

function formatDate(timestamp) {
  const d = new Date(timestamp);
  return d.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit"
  });
}

function sanitize(text) {
  const div = document.createElement("div");
  div.textContent = text == null ? "" : String(text);
  return div.innerHTML;
}

function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

function downloadTextFile(filename, text) {
  const blob = new Blob([text], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function bytesToBase64(bytes) {
  const chunkSize = 0x8000;
  let binary = "";
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const sub = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...sub);
  }
  return btoa(binary);
}

function base64ToBytes(base64) {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function randomBytes(size) {
  const bytes = new Uint8Array(size);
  crypto.getRandomValues(bytes);
  return bytes;
}

async function sha256Hex(input) {
  const data = new TextEncoder().encode(input);
  const hash = await crypto.subtle.digest("SHA-256", data);
  const bytes = new Uint8Array(hash);
  return Array.from(bytes).map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function getOrCreateAesKey() {
  let encodedKey = localStorage.getItem(ENCRYPTION_KEY_KEY);
  if (!encodedKey) {
    encodedKey = bytesToBase64(randomBytes(32));
    localStorage.setItem(ENCRYPTION_KEY_KEY, encodedKey);
  }

  const raw = base64ToBytes(encodedKey);
  return crypto.subtle.importKey(
    "raw",
    raw,
    { name: "AES-GCM" },
    false,
    ["encrypt", "decrypt"]
  );
}

async function encryptObject(data) {
  const key = await getOrCreateAesKey();
  const iv = randomBytes(12);
  const plaintext = new TextEncoder().encode(JSON.stringify(data));
  const ciphertext = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, plaintext);
  return {
    iv: bytesToBase64(iv),
    data: bytesToBase64(new Uint8Array(ciphertext))
  };
}

async function decryptObject(payload) {
  if (!payload || !payload.iv || !payload.data) return [];
  try {
    const key = await getOrCreateAesKey();
    const iv = base64ToBytes(payload.iv);
    const data = base64ToBytes(payload.data);
    const plaintext = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, data);
    return JSON.parse(new TextDecoder().decode(plaintext));
  } catch {
    return [];
  }
}

async function loadSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    settings = {
      pinSalt: parsed.pinSalt || null,
      pinHash: parsed.pinHash || null,
      cloudBackup: Boolean(parsed.cloudBackup)
    };
  } catch {
    settings = { pinSalt: null, pinHash: null, cloudBackup: false };
  }

  cloudBackupToggle.checked = settings.cloudBackup;
}

function saveSettings() {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

async function loadIdeas() {
  const raw = localStorage.getItem(IDEAS_KEY);
  if (!raw) {
    const legacyRaw = localStorage.getItem(LEGACY_IDEAS_KEY);
    if (!legacyRaw) {
      ideas = [];
      return;
    }

    try {
      const legacy = JSON.parse(legacyRaw);
      if (!Array.isArray(legacy)) {
        ideas = [];
        return;
      }

      ideas = legacy.map((item) => {
        const firstSession = Array.isArray(item.sessions) && item.sessions.length
          ? item.sessions[item.sessions.length - 1]
          : null;
        const content = item.content || firstSession?.content || "";

        return {
          id: item.id || crypto.randomUUID(),
          title: (item.title || "").toString().trim() || null,
          category: (item.category || "").toString().trim() || null,
          content: content.toString(),
          notes: (item.notes || "").toString(),
          captureModes: {
            talkToText: false,
            record: false
          },
          audio: null,
          createdAt: Number(item.createdAt) || Date.now(),
          updatedAt: Number(item.updatedAt) || Number(item.createdAt) || Date.now()
        };
      }).filter((item) => item.content.trim().length > 0);

      await persistIdeas();
      localStorage.removeItem(LEGACY_IDEAS_KEY);
    } catch {
      ideas = [];
    }
    return;
  }

  try {
    const payload = JSON.parse(raw);
    const parsed = await decryptObject(payload);
    ideas = Array.isArray(parsed) ? parsed : [];
  } catch {
    ideas = [];
  }
}

async function persistIdeas() {
  const encrypted = await encryptObject(ideas);
  localStorage.setItem(IDEAS_KEY, JSON.stringify(encrypted));
}

function sortIdeas(list) {
  const copy = [...list];
  switch (sortMode) {
    case "date-asc":
      return copy.sort((a, b) => a.createdAt - b.createdAt);
    case "title-asc":
      return copy.sort((a, b) => (a.title || "").localeCompare(b.title || ""));
    case "title-desc":
      return copy.sort((a, b) => (b.title || "").localeCompare(a.title || ""));
    case "date-desc":
    default:
      return copy.sort((a, b) => b.createdAt - a.createdAt);
  }
}

function renderIdeas() {
  if (!ideas.length) {
    ideasList.innerHTML = "<p class='muted'>No ideas yet.</p>";
    return;
  }

  const sorted = sortIdeas(ideas);
  ideasList.innerHTML = sorted.map((idea) => {
    const title = sanitize(idea.title || "Untitled");
    const category = sanitize(idea.category || "No category");
    const content = sanitize(idea.content || "");
    const notes = sanitize(idea.notes || "");
    const createdAt = formatDate(idea.createdAt);
    const canDelete = Date.now() - idea.createdAt >= DELETE_DELAY_HOURS * 60 * 60 * 1000;

    const recordingChip = idea.audio ? "<span class='chip'>Audio attached</span>" : "";
    const talkChip = idea.captureModes?.talkToText ? "<span class='chip'>Talk-to-text used</span>" : "";

    return `
      <article class="idea-card" data-id="${sanitize(idea.id)}">
        <div class="idea-meta">
          <div class="idea-title">${title}</div>
          <div class="idea-category">Category: ${category}</div>
          <div class="idea-date">Saved: ${createdAt}</div>
        </div>
        <div class="row">${talkChip}${recordingChip}</div>
        <div class="idea-content">${content}</div>
        <div class="idea-notes ${notes ? "" : "empty"}">${notes || "No extra notes yet."}</div>
        <div class="idea-actions">
          <button class="btn btn-secondary rename-btn" data-id="${sanitize(idea.id)}">Rename</button>
          <button class="btn btn-secondary notes-btn" data-id="${sanitize(idea.id)}">Add Notes</button>
          <button class="btn btn-secondary export-btn" data-id="${sanitize(idea.id)}">Export</button>
          ${canDelete ? `<button class="btn btn-danger delete-btn" data-id="${sanitize(idea.id)}">Delete</button>` : `<span class="chip">Delete unlocks after 24h</span>`}
        </div>
      </article>
    `;
  }).join("");

  attachIdeaActionHandlers();
}

function attachIdeaActionHandlers() {
  document.querySelectorAll(".rename-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.dataset.id;
      const idea = ideas.find((x) => x.id === id);
      if (!idea) return;

      const next = window.prompt("Rename idea (optional, max 10 chars)", idea.title || "");
      if (next === null) return;
      const trimmed = next.trim();
      if (trimmed.length > 10) {
        alert("Title must be 10 characters or fewer.");
        return;
      }

      idea.title = trimmed || null;
      idea.updatedAt = Date.now();
      await persistIdeas();
      renderIdeas();
    });
  });

  document.querySelectorAll(".notes-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.dataset.id;
      const idea = ideas.find((x) => x.id === id);
      if (!idea) return;

      const next = window.prompt("Add or update notes", idea.notes || "");
      if (next === null) return;

      idea.notes = next.trim();
      idea.updatedAt = Date.now();
      await persistIdeas();
      renderIdeas();
    });
  });

  document.querySelectorAll(".export-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      requireUnlock(() => {
        const idea = ideas.find((x) => x.id === id);
        if (!idea) return;
        downloadTextFile(`eureka-idea-${idea.id}.json`, JSON.stringify(idea, null, 2));
      });
    });
  });

  document.querySelectorAll(".delete-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.dataset.id;
      const idx = ideas.findIndex((x) => x.id === id);
      if (idx < 0) return;

      const item = ideas[idx];
      const canDelete = Date.now() - item.createdAt >= DELETE_DELAY_HOURS * 60 * 60 * 1000;
      if (!canDelete) {
        alert("Delete is blocked for the first 24 hours.");
        return;
      }

      if (!window.confirm("Delete this idea? This is manual and permanent.")) return;
      ideas.splice(idx, 1);
      await persistIdeas();
      renderIdeas();
    });
  });
}

function clearCaptureInputs() {
  ideaTitle.value = "";
  ideaCategory.value = "";
  ideaContent.value = "";
  talkToTextToggle.checked = false;
  recordToggle.checked = false;
  currentAudioBlob = null;
  setStatus(captureStatus, "Type or use toggles above. Both toggles can be ON together.");
}

async function saveIdea() {
  const title = ideaTitle.value.trim();
  const category = ideaCategory.value.trim();
  const content = ideaContent.value.trim();

  if (title.length > 10) {
    alert("Title must be 10 characters or fewer.");
    return;
  }

  if (!content) {
    alert("Content is required.");
    ideaContent.focus();
    return;
  }

  if (mediaRecorder && mediaRecorder.state === "recording") {
    await stopRecording();
    recordToggle.checked = false;
  }

  const audioData = currentAudioBlob ? await blobToDataUrl(currentAudioBlob) : null;

  ideas.push({
    id: crypto.randomUUID(),
    title: title || null,
    category: category || null,
    content,
    notes: "",
    captureModes: {
      talkToText: talkToTextToggle.checked,
      record: Boolean(audioData)
    },
    audio: audioData ? {
      mimeType: currentAudioBlob.type || "audio/webm",
      dataUrl: audioData
    } : null,
    createdAt: Date.now(),
    updatedAt: Date.now()
  });

  await persistIdeas();
  await stopCaptureSpeech();
  clearCaptureInputs();
  showFrontPage();
}

function ensureCaptureSpeech() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    setStatus(captureStatus, "Talk-to-text is not supported on this browser.");
    talkToTextToggle.checked = false;
    return;
  }

  if (!captureRecognition) {
    captureRecognition = new SR();
    captureRecognition.lang = "en-US";
    captureRecognition.continuous = true;
    captureRecognition.interimResults = true;

    captureRecognition.onresult = (event) => {
      let transcript = "";
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        transcript += event.results[i][0].transcript;
      }
      if (transcript.trim()) {
        ideaContent.value = `${ideaContent.value} ${transcript.trim()}`.trim();
      }
      setStatus(captureStatus, "Talk-to-text active. Recording can run at the same time.");
    };

    captureRecognition.onend = () => {
      if (shouldKeepCaptureRecognition) {
        try {
          captureRecognition.start();
        } catch {
          setStatus(captureStatus, "Talk-to-text restarted. If it fails again, toggle it off/on.");
        }
      }
    };

    captureRecognition.onerror = () => {
      setStatus(captureStatus, "Talk-to-text error. Check mic permissions.");
    };
  }

  shouldKeepCaptureRecognition = true;
  try {
    captureRecognition.start();
    setStatus(captureStatus, "Talk-to-text active.");
  } catch {
    setStatus(captureStatus, "Talk-to-text already active.");
  }
}

async function stopCaptureSpeech() {
  shouldKeepCaptureRecognition = false;
  if (!captureRecognition) return;
  try {
    captureRecognition.stop();
  } catch {
    // no-op
  }
}

async function startRecording() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === "undefined") {
    setStatus(captureStatus, "Audio recording is not supported on this browser.");
    recordToggle.checked = false;
    return;
  }

  try {
    currentAudioBlob = null;
    recordingChunks = [];
    recordingStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mediaRecorder = new MediaRecorder(recordingStream);

    mediaRecorder.ondataavailable = (event) => {
      if (event.data && event.data.size > 0) {
        recordingChunks.push(event.data);
      }
    };

    mediaRecorder.onstop = () => {
      currentAudioBlob = new Blob(recordingChunks, { type: mediaRecorder.mimeType || "audio/webm" });
      if (recordingStream) {
        recordingStream.getTracks().forEach((t) => t.stop());
      }
      setStatus(captureStatus, "Recording saved for this idea.");
    };

    mediaRecorder.start();
    setStatus(captureStatus, "Recording audio now.");
  } catch {
    setStatus(captureStatus, "Microphone access denied or unavailable.");
    recordToggle.checked = false;
  }
}

function stopRecording() {
  return new Promise((resolve) => {
    if (!mediaRecorder || mediaRecorder.state !== "recording") {
      resolve(currentAudioBlob);
      return;
    }

    const onStop = () => {
      mediaRecorder.removeEventListener("stop", onStop);
      resolve(currentAudioBlob);
    };

    mediaRecorder.addEventListener("stop", onStop);
    mediaRecorder.stop();
  });
}

function requireUnlock(action) {
  if (isUnlocked()) {
    action();
    return;
  }

  pendingUnlockAction = action;
  pinVerifyInput.value = "";
  setStatus(pinStatus, "");
  showPage(PAGES.pin);
}

async function verifyPinAndContinue() {
  const pin = pinVerifyInput.value.trim();
  if (!pin) {
    setStatus(pinStatus, "Enter your PIN.");
    return;
  }

  const hash = await sha256Hex(`${pin}:${settings.pinSalt}`);
  if (hash !== settings.pinHash) {
    setStatus(pinStatus, "Incorrect PIN.");
    return;
  }

  unlockExpiresAt = Date.now() + UNLOCK_WINDOW_MS;
  const action = pendingUnlockAction;
  pendingUnlockAction = null;
  showFrontPage();
  if (typeof action === "function") action();
}

async function savePin() {
  const pin = pinInput.value.trim();
  const confirm = pinConfirmInput.value.trim();

  if (!/^\d{4,12}$/.test(pin)) {
    alert("PIN must be 4 to 12 digits.");
    return;
  }

  if (pin !== confirm) {
    alert("PIN entries do not match.");
    return;
  }

  const salt = bytesToBase64(randomBytes(16));
  const hash = await sha256Hex(`${pin}:${salt}`);

  settings.pinSalt = salt;
  settings.pinHash = hash;
  saveSettings();
  pinInput.value = "";
  pinConfirmInput.value = "";
  alert("PIN saved. Ideas and exports are now PIN-protected.");
}

function removePin() {
  if (!hasPin()) return;
  if (!window.confirm("Remove PIN protection?")) return;
  settings.pinSalt = null;
  settings.pinHash = null;
  unlockExpiresAt = 0;
  saveSettings();
  alert("PIN removed.");
}

function onDeviceMotion(event) {
  if (!shakeEnabled || appAwake) return;

  const accel = event.accelerationIncludingGravity;
  if (!accel) return;

  const magnitude = Math.sqrt(
    (accel.x || 0) * (accel.x || 0) +
    (accel.y || 0) * (accel.y || 0) +
    (accel.z || 0) * (accel.z || 0)
  );

  const now = Date.now();
  if (now - lastShakeAt > SHAKE_RESET_MS) {
    shakeCount = 0;
  }

  if (magnitude > SHAKE_THRESHOLD && now - lastShakeAt > SHAKE_INTERVAL_MS) {
    shakeCount += 1;
    lastShakeAt = now;
    setStatus(wakeStatus, `Shake detected (${shakeCount}/3)`);

    if (shakeCount >= 3) {
      openApp("Wake trigger: shake x3 detected.");
    }
  }
}

function openApp(message) {
  appAwake = true;
  setStatus(wakeStatus, message || "App opened.");
  stopWakeRecognition();
  showFrontPage();
}

function setupWakeRecognition() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    setStatus(wakeStatus, "Voice wake is not supported on this browser.");
    return;
  }

  if (!wakeRecognition) {
    wakeRecognition = new SR();
    wakeRecognition.lang = "en-US";
    wakeRecognition.continuous = true;
    wakeRecognition.interimResults = true;

    wakeRecognition.onresult = (event) => {
      let text = "";
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        text += ` ${event.results[i][0].transcript}`;
      }
      if (text.toLowerCase().includes("eureka")) {
        openApp("Wake trigger: voice command received.");
      }
    };

    wakeRecognition.onerror = () => {
      setStatus(wakeStatus, "Voice wake error. Check microphone permissions.");
    };

    wakeRecognition.onend = () => {
      if (!appAwake && wakeRecognition) {
        try {
          wakeRecognition.start();
        } catch {
          // no-op
        }
      }
    };
  }

  try {
    wakeRecognition.start();
    setStatus(wakeStatus, "Voice wake listening for 'Eureka'.");
  } catch {
    setStatus(wakeStatus, "Voice wake is already listening.");
  }
}

function stopWakeRecognition() {
  if (!wakeRecognition) return;
  try {
    wakeRecognition.stop();
  } catch {
    // no-op
  }
}

async function enableShakeWake() {
  if (typeof window.DeviceMotionEvent === "undefined") {
    setStatus(wakeStatus, "Shake wake is not supported on this device.");
    return;
  }

  if (typeof window.DeviceMotionEvent.requestPermission === "function") {
    try {
      const result = await window.DeviceMotionEvent.requestPermission();
      if (result !== "granted") {
        setStatus(wakeStatus, "Motion permission denied.");
        return;
      }
    } catch {
      setStatus(wakeStatus, "Motion permission was not granted.");
      return;
    }
  }

  shakeEnabled = true;
  setStatus(wakeStatus, "Shake wake enabled. Shake the phone 3 times.");
}

function bindEvents() {
  enableWakeWordBtn.addEventListener("click", setupWakeRecognition);
  enableShakeBtn.addEventListener("click", enableShakeWake);
  manualOpenBtn.addEventListener("click", () => openApp("App opened for desktop testing."));

  captureBtn.addEventListener("click", () => {
    clearCaptureInputs();
    showPage(PAGES.capture);
  });

  viewIdeasBtn.addEventListener("click", () => {
    requireUnlock(() => {
      renderIdeas();
      showPage(PAGES.ideas);
    });
  });

  settingsBtn.addEventListener("click", () => showPage(PAGES.settings));

  backFromCapture.addEventListener("click", async () => {
    await stopCaptureSpeech();
    if (mediaRecorder && mediaRecorder.state === "recording") {
      await stopRecording();
      recordToggle.checked = false;
    }
    showFrontPage();
  });

  backFromIdeas.addEventListener("click", () => showFrontPage());
  backFromSettings.addEventListener("click", () => showFrontPage());

  saveIdeaBtn.addEventListener("click", saveIdea);

  talkToTextToggle.addEventListener("change", async () => {
    if (talkToTextToggle.checked) {
      ensureCaptureSpeech();
    } else {
      await stopCaptureSpeech();
      setStatus(captureStatus, "Talk-to-text off.");
    }
  });

  recordToggle.addEventListener("change", async () => {
    if (recordToggle.checked) {
      await startRecording();
    } else {
      await stopRecording();
      setStatus(captureStatus, "Recording stopped.");
    }
  });

  sortSelect.addEventListener("change", () => {
    sortMode = sortSelect.value;
    renderIdeas();
  });

  savePinBtn.addEventListener("click", savePin);
  removePinBtn.addEventListener("click", removePin);

  cloudBackupToggle.addEventListener("change", () => {
    settings.cloudBackup = cloudBackupToggle.checked;
    saveSettings();
  });

  unlockBtn.addEventListener("click", verifyPinAndContinue);
  cancelUnlockBtn.addEventListener("click", () => {
    pendingUnlockAction = null;
    showFrontPage();
  });

  window.addEventListener("devicemotion", onDeviceMotion);
}

async function init() {
  await loadSettings();
  await loadIdeas();
  bindEvents();
  showPage(PAGES.wake);
}

init();
