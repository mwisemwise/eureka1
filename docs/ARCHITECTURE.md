# Eureka - System Architecture

## 🏗️ Overview

Eureka is built as a hybrid desktop/web application using Tauri for native capabilities and vanilla JavaScript for the UI layer.

## 📐 Architecture Diagram

```
┌─────────────────────────────────────────────────────────┐
│                     User Interface                       │
│                  (HTML/CSS/JavaScript)                   │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐             │
│  │  Capture │  │   Ideas  │  │ Settings │             │
│  │   Page   │  │   List   │  │   Page   │             │
│  └──────────┘  └──────────┘  └──────────┘             │
└─────────────────────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────┐
│                  Application Logic                       │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │   Storage    │  │    Voice     │  │  Encryption  │ │
│  │   Manager    │  │  Recognition │  │    Layer     │ │
│  └──────────────┘  └──────────────┘  └──────────────┘ │
└─────────────────────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────┐
│                   Tauri Backend                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │ System Tray  │  │   Global     │  │     File     │ │
│  │              │  │   Hotkeys    │  │    System    │ │
│  └──────────────┘  └──────────────┘  └──────────────┘ │
└─────────────────────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────┐
│                  Operating System                        │
│              (macOS / Windows / Linux)                   │
└─────────────────────────────────────────────────────────┘
```

## 🎨 Frontend Architecture

### Technology Stack
- **HTML5** - Structure
- **CSS3** - Styling with CSS Variables
- **Vanilla JavaScript** - No frameworks for minimal bundle size

### Key Components

#### 1. Page Manager
```javascript
// Handles navigation between pages
- showFrontPage()
- showCapturePage()
- showIdeasPage()
- showSettingsPage()
```

#### 2. Storage Manager
```javascript
// Manages encrypted local storage
- getIdeas()
- saveIdeas()
- encryptPayload()
- decryptPayload()
```

#### 3. Voice Manager
```javascript
// Handles voice features
- initWakeWord()
- startDictation()
- toggleAudioRecording()
```

#### 4. UI Manager
```javascript
// Renders UI components
- renderIdeas()
- showCelebration()
- updateSwitch()
```

### State Management
```javascript
const state = {
  settings: { ...DEFAULT_SETTINGS },
  ideas: [],
  search: '',
  sortMode: 'date-desc',
  isAuthenticated: false,
  pinSecret: '',
  // ... more state
}
```

## 🔐 Security Architecture

### Encryption Flow

```
User Input
    │
    ▼
[PIN/Install Secret]
    │
    ▼
[PBKDF2 Key Derivation]
  (120,000 iterations)
    │
    ▼
[AES-GCM Encryption]
  (256-bit key)
    │
    ▼
[Base64 Encoding]
    │
    ▼
localStorage
```

### Key Components

1. **Install Secret**
   - Generated on first use
   - 32-byte random value
   - Stored in localStorage
   - Used when PIN is not enabled

2. **PIN Protection**
   - Optional 4-6 digit PIN
   - Hashed before storage
   - Used as encryption key when enabled

3. **Encryption Algorithm**
   - AES-GCM (Authenticated Encryption)
   - 256-bit keys
   - 12-byte random IV per encryption
   - PBKDF2 for key derivation

## 🗄️ Data Architecture

### Storage Schema

```javascript
// localStorage keys
{
  "eureka_install_secret": "base64_encoded_secret",
  "eureka_pin": "hashed_pin",
  "eureka_pin_enabled": "true|false",
  "eureka_ideas_enc": "{iv: '...', data: '...'}",
  "ideaCounter": "42",
  "eureka.settings.v1": "{...settings...}"
}
```

### Idea Object Schema

```javascript
{
  id: "uuid-v4",
  number: 42,
  title: "MyIdea" | null,
  content: "The actual idea text",
  audio: "data:audio/webm;base64,..." | "",
  createdAt: 1705334400000,
  source: "text" | "voice"
}
```

## 🎤 Voice Architecture

### Wake Word Detection

```
Microphone Input
    │
    ▼
[Web Speech API]
    │
    ▼
[Continuous Recognition]
    │
    ▼
[Transcript Analysis]
    │
    ▼
[Match "eureka"?]
    │
    ├─ Yes → Open Capture Page
    └─ No  → Continue Listening
```

### Voice-to-Text

```
User Clicks Dictate
    │
    ▼
[Request Mic Permission]
    │
    ▼
[Start Recognition]
    │
    ▼
[Transcribe Speech]
    │
    ▼
[Append to Text Input]
```

### Audio Recording

```
User Clicks Record
    │
    ▼
[Request Mic Permission]
    │
    ▼
[MediaRecorder API]
    │
    ▼
[Capture Audio Chunks]
    │
    ▼
[Create Blob]
    │
    ▼
[Convert to Data URL]
    │
    ▼
[Store with Idea]
```

## 🖥️ Desktop Architecture (Tauri)

### Rust Backend

```rust
main.rs
├── System Tray Setup
│   ├── Menu Items
│   └── Event Handlers
├── Global Shortcuts
│   └── Cmd/Ctrl+Shift+E
└── Window Management
    ├── Show/Hide
    └── Focus
```

### IPC Communication

```
Frontend (JS)          Backend (Rust)
    │                       │
    │   window.eval()       │
    │──────────────────────>│
    │                       │
    │   System Events       │
    │<──────────────────────│
    │                       │
```

## 📱 Shake Detection

```
Device Motion Event
    │
    ▼
[Read Accelerometer]
    │
    ▼
[Calculate Magnitude]
  |x| + |y| + |z|
    │
    ▼
[Threshold Check]
  (magnitude > 25)
    │
    ▼
[Debounce]
  (1 second cooldown)
    │
    ▼
[Open Capture Page]
```

## 🔄 Data Flow

### Saving an Idea

```
1. User enters text
2. Optional: Add title
3. Optional: Record audio
4. Click Save
5. Validate title (if present)
6. Generate idea number
7. Create idea object
8. Encrypt ideas array
9. Save to localStorage
10. Show celebration
11. Navigate to front page
```

### Loading Ideas

```
1. Navigate to Ideas page
2. Check PIN protection
3. If protected: Show PIN screen
4. User enters PIN
5. Verify PIN
6. Decrypt ideas
7. Sort ideas
8. Render cards
9. Attach event handlers
```

## 🎯 Performance Optimizations

### Bundle Size
- No external frameworks
- Inline CSS and JS
- Minimal dependencies
- Tree-shaking in Tauri

### Startup Time
- Lazy load features
- Defer non-critical JS
- Optimize encryption
- Cache DOM queries

### Memory Usage
- Efficient data structures
- Cleanup event listeners
- Limit stored ideas (future)
- Compress audio (future)

## 🔌 Extension Points

### Future Plugin System

```javascript
// Potential plugin API
Eureka.registerPlugin({
  name: 'notion-sync',
  hooks: {
    onIdeaSaved: async (idea) => {
      // Sync to Notion
    }
  }
})
```

## 🧪 Testing Strategy

### Unit Tests
- Encryption/decryption
- Idea validation
- Sorting algorithms
- Date formatting

### Integration Tests
- Save and load flow
- PIN protection
- Voice features
- Export functionality

### E2E Tests
- Complete user flows
- Cross-platform testing
- Performance benchmarks

## 📊 Monitoring

### Metrics to Track
- Startup time
- Encryption speed
- Memory usage
- Crash rate
- Feature usage

### Error Handling
- Try-catch blocks
- Graceful degradation
- User-friendly messages
- Recovery mechanisms

## 🔮 Future Architecture

### v2.0 Considerations
- Cloud sync layer
- Conflict resolution
- Offline queue
- Background sync
- Push notifications

### v3.0 Considerations
- Mobile architecture
- Native iOS/Android
- Shared core logic
- Platform-specific UI

## 📚 Technology Decisions

### Why Tauri?
- ✅ Small bundle size
- ✅ Native performance
- ✅ Rust security
- ✅ Web technologies
- ❌ Newer than Electron

### Why Vanilla JS?
- ✅ No build step
- ✅ Minimal bundle
- ✅ Fast startup
- ✅ Easy to understand
- ❌ More manual work

### Why Local-First?
- ✅ Privacy
- ✅ Speed
- ✅ Offline-first
- ✅ No server costs
- ❌ No sync (yet)

---

**Last Updated**: January 15, 2024  
**Architecture Version**: 1.0
