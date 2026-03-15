# Eureka

> Honor the spark within

A premium idea capture application with voice recognition, shake-to-wake, and encrypted local storage.

## ✨ Features

- 🎤 **Wake Word "Eureka"** - Hands-free voice activation
- 📱 **Shake-to-Wake** - Quick capture with device shake
- 🔒 **Encrypted Storage** - Your ideas stay private and secure
- 🎨 **Premium Design** - Beautiful, minimal interface
- 💾 **Offline First** - Works completely offline
- 🖥️ **Native Desktop App** - Not a web page, a real app
- ⚡ **Global Hotkey** - Cmd/Ctrl + Shift + E for quick capture
- 🔔 **System Tray** - Runs in background
- 🎯 **24-Hour Protection** - Ideas can't be deleted for 24 hours
- 📤 **Export** - Export your ideas as JSON

## 🚀 Quick Start

### Desktop App (Recommended)

```bash
# Install dependencies
npm install

# Generate app icons
npm install -g @tauri-apps/cli
cd src-tauri && cargo tauri icon icons/icon.svg && cd ..

# Run development
npm run dev

# Build production
npm run build
```

See [QUICKSTART.md](QUICKSTART.md) for detailed instructions.

### Web Version

Open `eureka-hybrid-codex.html` in a modern browser.

### Phone App (Android)

This repo now includes a Capacitor Android app wrapper.

```bash
npm install
npm run mobile:sync
npm run mobile:open:android
```

See `PHONE_APP.md` for full phone install/run instructions.

## 📦 Installation

### Prerequisites

- **Rust** - [Install Rust](https://rustup.rs/)
- **Node.js** - [Install Node](https://nodejs.org/)
- **Platform-specific tools** - See [BUILD.md](BUILD.md)

### Build from Source

```bash
git clone [YOUR_REPO_URL]
cd eureka-app
npm install
npm run build
```

## 🎯 Usage

### Quick Capture
1. Click "Capture Idea" button
2. Type or speak your idea
3. Optionally add a title (max 10 characters, no spaces)
4. Save with Cmd/Ctrl + Enter

### Voice Features
- Say "Eureka" to open capture (wake word)
- Shake device to open capture
- Use voice-to-text for transcription
- Record audio notes

### Security
- Enable PIN protection in Settings
- Ideas are encrypted at rest
- No cloud sync by default

## 🏗️ Project Structure

```
eureka-app/
├── eureka-hybrid-codex.html   # Main application
├── android/                   # Android phone app project
├── capacitor.config.ts        # Capacitor config
├── package.json                # Dependencies
├── src-tauri/                  # Desktop app
│   ├── Cargo.toml
│   ├── tauri.conf.json
│   └── src/main.rs
├── docs/                       # Documentation
│   ├── spec.md
│   ├── MVP.md
│   └── ROADMAP.md
└── assets/                     # Icons and images
```

## 🛠️ Development

```bash
# Run in development mode
npm run dev

# Build for production
npm run build

# Build for specific platform
npm run build:mac
npm run build:win
npm run build:linux
```

## 📱 Platforms

- ✅ macOS (Intel + Apple Silicon)
- ✅ Windows (x64)
- ✅ Linux (x64)
- ✅ Web (modern browsers)

## 🤝 Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## 📄 License

MIT License - see [LICENSE.md](LICENSE.md)

## 🗺️ Roadmap

See [ROADMAP.md](docs/ROADMAP.md) for planned features.

## 📚 Documentation

- [Quick Start Guide](QUICKSTART.md)
- [Build Instructions](BUILD.md)
- [Technical Specification](docs/spec.md)
- [Architecture](docs/ARCHITECTURE.md)
- [MVP Scope](docs/MVP.md)

## 💡 About

Eureka is designed for capturing ideas the moment they strike. No friction, no complexity, just pure idea capture.

## 🔗 Links

- Website: [YOUR_WEBSITE]
- Documentation: [YOUR_DOCS]
- Support: [YOUR_SUPPORT_EMAIL]

---

Made with ✨ by [YOUR_NAME]
