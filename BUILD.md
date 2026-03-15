# Eureka Desktop App - Build Instructions

## Premium Desktop Application
Eureka is packaged as a native desktop application using Tauri for maximum performance and native feel.

## Prerequisites

### Install Rust
```bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
```

### Install Node.js (for npm)
Download from: https://nodejs.org/

### Platform-Specific Requirements

#### macOS
```bash
xcode-select --install
```

#### Windows
- Install Microsoft Visual Studio C++ Build Tools
- Download from: https://visualstudio.microsoft.com/visual-cpp-build-tools/

#### Linux (Ubuntu/Debian)
```bash
sudo apt update
sudo apt install libwebkit2gtk-4.0-dev \
    build-essential \
    curl \
    wget \
    file \
    libssl-dev \
    libgtk-3-dev \
    libayatana-appindicator3-dev \
    librsvg2-dev
```

## Setup

1. Install dependencies:
```bash
npm install
```

2. Generate icon files from SVG:
```bash
# Install icon generator
npm install -g @tauri-apps/cli

# Generate icons (this creates all required sizes)
cd src-tauri
cargo tauri icon icons/icon.svg
```

## Development

Run in development mode:
```bash
npm run dev
```

## Build Production App

### Build for your current platform:
```bash
npm run build
```

### Build for specific platforms:

**macOS (Universal - Intel + Apple Silicon):**
```bash
npm run build:mac
```

**Windows:**
```bash
npm run build:win
```

**Linux:**
```bash
npm run build:linux
```

## Output

Built applications will be in:
```
src-tauri/target/release/bundle/
```

### File types by platform:

- **macOS**: `.dmg` and `.app`
- **Windows**: `.msi` and `.exe`
- **Linux**: `.deb`, `.AppImage`

## Features

### Desktop Integration
- ✅ Native system tray icon
- ✅ Global hotkey: `Cmd/Ctrl + Shift + E` for quick capture
- ✅ Native notifications
- ✅ Runs in background
- ✅ Auto-launch on startup (optional)

### Premium Features
- ✅ Native window chrome
- ✅ Optimized performance
- ✅ Small bundle size (~5-10MB)
- ✅ No browser required
- ✅ Encrypted local storage
- ✅ Wake word "Eureka"
- ✅ Shake-to-wake

## Distribution

### Code Signing (for production)

#### macOS
1. Get Apple Developer account
2. Create certificates in Xcode
3. Update `src-tauri/tauri.conf.json`:
```json
"macOS": {
  "signingIdentity": "Developer ID Application: Your Name (TEAM_ID)"
}
```

#### Windows
1. Get code signing certificate
2. Update `src-tauri/tauri.conf.json`:
```json
"windows": {
  "certificateThumbprint": "YOUR_CERT_THUMBPRINT"
}
```

### Notarization (macOS)
Required for distribution outside Mac App Store:
```bash
xcrun notarytool submit target/release/bundle/dmg/Eureka_1.0.0_universal.dmg \
  --apple-id "your@email.com" \
  --team-id "TEAM_ID" \
  --password "app-specific-password"
```

## Troubleshooting

### Icons not showing
```bash
cd src-tauri
cargo tauri icon icons/icon.svg
```

### Build fails on macOS
```bash
xcode-select --install
rustup update
```

### Build fails on Windows
- Ensure Visual Studio C++ Build Tools are installed
- Restart terminal after installation

### Build fails on Linux
```bash
sudo apt install libwebkit2gtk-4.0-dev
```

## File Structure
```
eureka-app/
├── eureka-hybrid-kiro.html    # Main app UI
├── package.json                # Node dependencies
├── src-tauri/
│   ├── Cargo.toml             # Rust dependencies
│   ├── tauri.conf.json        # Tauri configuration
│   ├── build.rs               # Build script
│   ├── src/
│   │   └── main.rs            # Rust backend
│   └── icons/
│       └── icon.svg           # App icon source
└── BUILD.md                   # This file
```

## Premium Deployment Checklist

- [ ] Generate all icon sizes
- [ ] Test on target platforms
- [ ] Code sign applications
- [ ] Notarize macOS app
- [ ] Create installer packages
- [ ] Test installers on clean systems
- [ ] Prepare release notes
- [ ] Upload to distribution platform

## Support

For issues, check:
- Tauri docs: https://tauri.app/
- Rust installation: https://rustup.rs/
