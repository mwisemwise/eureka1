# Eureka - Internal API Documentation

## 📚 Overview

This document describes the internal JavaScript API for Eureka. While Eureka doesn't currently expose a public API, this documents the internal functions for developers and future plugin systems.

## 🔐 Encryption API

### `b64Encode(bytes)`
Encodes a byte array to base64 string.

**Parameters:**
- `bytes` (Uint8Array): Bytes to encode

**Returns:** `string` - Base64 encoded string

**Example:**
```javascript
const bytes = new Uint8Array([72, 101, 108, 108, 111]);
const encoded = b64Encode(bytes);
// Returns: "SGVsbG8="
```

---

### `b64Decode(str)`
Decodes a base64 string to byte array.

**Parameters:**
- `str` (string): Base64 string

**Returns:** `Uint8Array` - Decoded bytes

**Example:**
```javascript
const decoded = b64Decode("SGVsbG8=");
// Returns: Uint8Array [72, 101, 108, 108, 111]
```

---

### `digestText(text)`
Creates SHA-256 hash of text.

**Parameters:**
- `text` (string): Text to hash

**Returns:** `Promise<string>` - Base64 encoded hash

**Example:**
```javascript
const hash = await digestText("my-pin-1234");
```

---

### `encryptPayload(obj, secret)`
Encrypts an object using AES-GCM.

**Parameters:**
- `obj` (Object): Object to encrypt
- `secret` (string): Encryption secret

**Returns:** `Promise<{iv: string, data: string}>` - Encrypted payload

**Example:**
```javascript
const encrypted = await encryptPayload(
  { ideas: [...] },
  "my-secret-key"
);
```

---

### `decryptPayload(payload, secret)`
Decrypts a payload using AES-GCM.

**Parameters:**
- `payload` (Object): Encrypted payload with `iv` and `data`
- `secret` (string): Decryption secret

**Returns:** `Promise<Object>` - Decrypted object

**Example:**
```javascript
const decrypted = await decryptPayload(
  { iv: "...", data: "..." },
  "my-secret-key"
);
```

## 💾 Storage API

### `getIdeas()`
Retrieves and decrypts all ideas.

**Returns:** `Promise<Array<Idea>>` - Array of idea objects

**Example:**
```javascript
const ideas = await getIdeas();
console.log(ideas.length); // 42
```

---

### `saveIdeas(ideas)`
Encrypts and saves ideas to localStorage.

**Parameters:**
- `ideas` (Array<Idea>): Array of idea objects

**Returns:** `Promise<boolean>` - Success status

**Example:**
```javascript
const success = await saveIdeas([...ideas, newIdea]);
```

---

### `getNextIdeaNumber()`
Gets the next available idea number.

**Returns:** `number` - Next idea number

**Example:**
```javascript
const nextNum = getNextIdeaNumber(); // 43
```

---

### `incrementIdeaCounter()`
Increments and returns the idea counter.

**Returns:** `number` - New idea number

**Example:**
```javascript
const ideaNum = incrementIdeaCounter(); // 43
```

## 🎤 Voice API

### `initWakeWord()`
Initializes wake word detection for "Eureka".

**Returns:** `void`

**Example:**
```javascript
initWakeWord();
// Now listening for "Eureka"
```

---

### `startDictation()`
Starts voice-to-text transcription.

**Returns:** `void`

**Example:**
```javascript
startDictation();
// Microphone activated for transcription
```

---

### `toggleAudioRecording()`
Starts or stops audio recording.

**Returns:** `Promise<void>`

**Example:**
```javascript
await toggleAudioRecording(); // Start recording
await toggleAudioRecording(); // Stop recording
```

## 📱 Shake Detection API

### `initShakeToWake()`
Initializes shake detection.

**Returns:** `void`

**Example:**
```javascript
initShakeToWake();
// Now listening for device shake
```

## 🎨 UI API

### `showPage(page)`
Shows a specific page and hides others.

**Parameters:**
- `page` (HTMLElement): Page element to show

**Returns:** `void`

**Example:**
```javascript
showPage(capturePage);
```

---

### `showCapturePage()`
Shows the idea capture page.

**Returns:** `void`

**Example:**
```javascript
showCapturePage();
```

---

### `showIdeasPage()`
Shows the ideas list page (with PIN check).

**Returns:** `void`

**Example:**
```javascript
showIdeasPage();
```

---

### `renderIdeas()`
Renders the ideas list.

**Returns:** `Promise<void>`

**Example:**
```javascript
await renderIdeas();
```

---

### `showCelebration(ideaNumber)`
Shows celebration overlay.

**Parameters:**
- `ideaNumber` (number): Idea number to display

**Returns:** `void`

**Example:**
```javascript
showCelebration(42);
```

## ✅ Validation API

### `validateTitle(title)`
Validates an idea title.

**Parameters:**
- `title` (string): Title to validate

**Returns:** `Promise<{valid: boolean, error: string}>`

**Rules:**
- Max 10 characters
- No spaces
- Letters and numbers only
- No duplicates

**Example:**
```javascript
const result = await validateTitle("MyIdea");
if (!result.valid) {
  console.error(result.error);
}
```

## 🔢 Utility API

### `formatDateTime(timestamp)`
Formats a timestamp to readable date/time.

**Parameters:**
- `timestamp` (number): Unix timestamp in milliseconds

**Returns:** `string` - Formatted date string

**Example:**
```javascript
const formatted = formatDateTime(1705334400000);
// Returns: "Jan 15, 2024 at 2:00 PM"
```

---

### `sortIdeas(ideas, sortType)`
Sorts ideas by specified criteria.

**Parameters:**
- `ideas` (Array<Idea>): Ideas to sort
- `sortType` (string): Sort type ('date-desc', 'date-asc', 'title-asc', 'title-desc')

**Returns:** `Array<Idea>` - Sorted ideas

**Example:**
```javascript
const sorted = sortIdeas(ideas, 'date-desc');
```

---

### `escapeHtml(text)`
Escapes HTML special characters.

**Parameters:**
- `text` (string): Text to escape

**Returns:** `string` - Escaped text

**Example:**
```javascript
const safe = escapeHtml('<script>alert("xss")</script>');
```

---

### `exportIdeas()`
Exports ideas to JSON file.

**Returns:** `void`

**Example:**
```javascript
exportIdeas();
// Downloads eureka-ideas-[timestamp].json
```

## 🔐 PIN API

### `createPIN(pin)`
Creates and stores a PIN.

**Parameters:**
- `pin` (string): 4-6 digit PIN

**Returns:** `boolean` - Success status

**Example:**
```javascript
const success = createPIN("1234");
```

---

### `verifyPIN(pin)`
Verifies a PIN.

**Parameters:**
- `pin` (string): PIN to verify

**Returns:** `boolean` - Verification result

**Example:**
```javascript
if (verifyPIN("1234")) {
  // PIN correct
}
```

---

### `disablePIN()`
Disables PIN protection.

**Returns:** `void`

**Example:**
```javascript
disablePIN();
```

## 📊 Data Types

### Idea Object
```typescript
interface Idea {
  id: string;           // UUID v4
  number: number;       // Sequential number
  title: string | null; // Optional title (max 10 chars)
  content: string;      // Idea text
  audio: string;        // Data URL or empty string
  createdAt: number;    // Unix timestamp (ms)
  source: 'text' | 'voice';
}
```

### Settings Object
```typescript
interface Settings {
  voiceTrigger: boolean;
  shakeTrigger: boolean;
  shakeSensitivity: number;
  securityMode: 'none' | 'pin' | 'biometric';
}
```

## 🔮 Future API (v2.0)

### Plugin System
```javascript
// Proposed plugin API
Eureka.registerPlugin({
  name: 'my-plugin',
  version: '1.0.0',
  hooks: {
    onIdeaSaved: async (idea) => {
      // Called when idea is saved
    },
    onIdeaDeleted: async (id) => {
      // Called when idea is deleted
    },
    onExport: async (ideas) => {
      // Called during export
    }
  }
});
```

### Cloud Sync API
```javascript
// Proposed sync API
await Eureka.sync.enable({
  provider: 'custom',
  endpoint: 'https://api.example.com',
  apiKey: 'xxx'
});

await Eureka.sync.push(); // Push local changes
await Eureka.sync.pull(); // Pull remote changes
```

## 🐛 Error Handling

All async functions may throw errors. Always use try-catch:

```javascript
try {
  const ideas = await getIdeas();
} catch (error) {
  console.error('Failed to load ideas:', error);
  // Handle error gracefully
}
```

## 📝 Notes

- All encryption uses Web Crypto API
- Storage uses localStorage (5-10MB limit)
- Voice features require HTTPS or localhost
- Shake detection requires device motion permission

---

**Last Updated**: January 15, 2024  
**API Version**: 1.0
