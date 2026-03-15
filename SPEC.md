# SPEC — App Rules & Flows (Single Source of Truth)

## Purpose
Eureka is a premium idea capture application designed for instant capture with voice activation, shake-to-wake, and encrypted local storage.

## Core User Flow (Must Match)

### 1. App Wake/Launch
The app can be opened in two ways:
- **Voice Activation:** Say "Eureka" → App opens to **front page**
- **Shake Gesture:** Shake phone 3 times → App opens to **front page**

When opened, the app displays the front page with:
- "Eureka" title (centered, large, gradient)
- "Honor the spark within" tagline (centered, below title)
- Hint: "💡 Say 'Eureka' or shake your phone to capture instantly"
- Large "Capture Idea" button (main action)
- Small "Navigate" button (cascades menu on hover)

### 2. Capture Process
**Step 1: Open Capture**
- Press "Capture Idea" button → Opens capture page

**Step 2: Input Methods**
The capture page provides three input methods:
1. **Type** - Default textarea for typing
2. **Talk-to-Text** - Toggle checkbox, transcribes speech to text
3. **Record Audio** - Toggle checkbox, records audio

**IMPORTANT:** Both toggles can be ON simultaneously to get:
- Text transcription + Audio recording

**Step 3: Fill Fields**
- **Title** (optional, max 10 characters, no spaces, letters/numbers only)
- **Category** (optional, max 20 characters)
- **Content** (required, main idea text)

**Step 4: Save**
- Press "Save Idea" button (or Cmd/Ctrl + Enter)
- Idea is encrypted and stored locally
- **Celebration animation shows idea number**
- Returns to front page

## Validation Rules
- **Title**: Max 10 characters, no spaces, alphanumeric only
- **Content**: Required field (cannot be empty)
- **Category**: Optional, max 20 characters
- **Delete Protection**: 24 hours mandatory before deletion allowed

## Data & Storage Rules
### Encryption
- **Algorithm:** AES-GCM 256-bit
- **Key Derivation:** PBKDF2 (120,000 iterations, SHA-256)
- **Storage:** localStorage (encrypted payloads)
- **PIN:** SHA-256 hashed before storage
- **IV:** 12-byte random per encryption

### Data Structure
```javascript
Idea {
  id: string,              // UUID v4
  number: number,          // Sequential idea number
  title: string | null,    // Optional, max 10 chars
  category: string | null, // Optional, max 20 chars
  content: string,         // Main idea text (REQUIRED)
  audio: string,           // Data URL or empty string
  createdAt: number        // Unix timestamp (ms)
}
```

## Navigation Rules
**Front Page:**
- "Capture Idea" button (main action, large, prominent)
- "Navigate" button (small, cascades menu on hover)
  - Visit Ideas
  - Settings
  - Best Practices

**Capture Page:**
- "← Back to Main" button only
- No navigate menu (focused capture experience)

**All Other Pages (Ideas, Settings, Best Practices):**
- "← Back" button (left side)
- "Navigate" dropdown (right side)
- Cascades: Capture Idea, Visit Ideas, Settings, Best Practices, Home

## App Does NOT Do
❌ Never auto-deletes ideas  
❌ Never sends data to servers (unless cloud backup enabled)  
❌ Never tracks or analyzes your ideas  
❌ Never requires account or login  
❌ Never opens capture page on wake (opens front page)  
❌ Never forces PIN (optional feature)  
❌ Never allows saving without content  
❌ Never skips celebration animation on save  

## Performance / UX Principles
1. **Speed First:** Capture in under 10 seconds
2. **Privacy First:** Local storage, encrypted, no tracking
3. **Never Lose:** 24-hour protection, no auto-delete
4. **Flexible Input:** Type, speak, or record
5. **Clean Interface:** Minimal, focused, premium feel
6. **Wake Instantly:** Voice or shake to open
7. **Secure by Default:** Encryption always on

## Open Questions / Conflicts
- Data schema: spec.md uses `createdAt` but implementation uses `savedAt` - **NEEDS RESOLUTION**

## Change Protocol
1. All changes to SPEC must be logged in DECISIONS.md
2. If code conflicts with SPEC, code is wrong
3. Config file changes that affect user behavior must be reflected here
4. No implementation details in SPEC (those go in config files)