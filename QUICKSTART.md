# Eureka Desktop App - Quick Start

## 🚀 Get Started in 5 Minutes

## 📱 Phone App (Android) Quick Start

```bash
npm install
npm run mobile:sync
npm run mobile:open:android
```

Then run the app from Android Studio on an emulator or connected phone.
Detailed guide: `PHONE_APP.md`

### Step 1: Install Prerequisites

**macOS:**
```bash
# Install Homebrew if you don't have it
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install Rust
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh

# Install Xcode Command Line Tools
xcode-select --install
```

**Windows:**
1. Download and install Rust: https://rustup.rs/
2. Download and install Visual Studio Build Tools: https://visualstudio.microsoft.com/visual-cpp-build-tools/
   - Select "Desktop development with C++"

**Linux:**
```bash
# Install Rust
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh

# Install dependencies
sudo apt update && sudo apt install -y \
  libwebkit2gtk-4.0-dev \
  build-essential \
  curl \
  wget \
  file \
  libssl-dev \
  libgtk-3-dev \
  libayatana-appindicator3-dev \
  librsvg2-dev
```

### Step 2: Install Node Dependencies

```bash
npm install
```

### Step 3: Generate App Icons

```bash
# Install Tauri CLI globally
npm install -g @tauri-apps/cli

# Generate all icon sizes from SVG
cd src-tauri
cargo tauri icon icons/icon.svg
cd ..
```

### Step 4: Run Development Build

```bash
npm run dev
```

The app will open in a native window!

### Step 5: Build Production App

```bash
npm run build
```

Find your app in: `src-tauri/target/release/bundle/`

## 🎯 What You Get

### Premium Desktop Features:
- ✨ Native app icon in dock/taskbar
- ⚡ Global hotkey: `Cmd/Ctrl + Shift + E`
- 🔔 System tray integration
- 🎤 Wake word "Eureka"
- 📱 Shake-to-wake
- 🔒 Encrypted local storage
- 💾 Runs completely offline

### File Sizes:
- macOS: ~8MB
- Windows: ~6MB  
- Linux: ~10MB

## 🎨 Premium vs Web App

| Feature | Web App | Desktop App |
|---------|---------|-------------|
| Icon in dock/taskbar | ❌ | ✅ |
| Global hotkeys | ❌ | ✅ |
| System tray | ❌ | ✅ |
| Native notifications | Limited | ✅ |
| Runs in background | ❌ | ✅ |
| Professional feel | ❌ | ✅ |
| Installable | ❌ | ✅ |
| Code signed | ❌ | ✅ |

## 🔥 Pro Tips

### Development
- Use `npm run dev` for hot reload during development
- Check console for wake word status
- Test shake-to-wake on mobile devices

### Distribution
1. Build for all platforms:
   ```bash
   npm run build:mac
   npm run build:win
   npm run build:linux
   ```

2. Code sign (required for distribution):
   - macOS: Get Apple Developer account ($99/year)
   - Windows: Get code signing certificate (~$100-400/year)

3. Distribute via:
   - Your own website
   - Gumroad
   - Paddle
   - Mac App Store
   - Microsoft Store

## 🐛 Common Issues

**"Command not found: cargo"**
```bash
source $HOME/.cargo/env
```

**Icons not showing**
```bash
cd src-tauri
cargo tauri icon icons/icon.svg
```

**Build fails on macOS**
```bash
xcode-select --install
rustup update stable
```

**Build fails on Windows**
- Restart terminal after installing Visual Studio Build Tools
- Make sure "Desktop development with C++" is selected

## 📦 Distribution Checklist

Before releasing:
- [ ] Test on clean machine
- [ ] Code sign application
- [ ] Notarize (macOS)
- [ ] Create installer
- [ ] Test installer
- [ ] Prepare release notes
- [ ] Set up auto-updates (optional)

## 🎓 Next Steps

1. Customize the app icon in `src-tauri/icons/icon.svg`
2. Update app name in `src-tauri/tauri.conf.json`
3. Add auto-updater (see Tauri docs)
4. Set up CI/CD for automated builds
5. Create landing page for downloads

## 💰 Monetization Ready

This setup is perfect for:
- Selling on Gumroad ($0 + 10% fee)
- Selling on your website (Stripe/Paddle)
- Mac App Store (30% fee)
- Microsoft Store (15% fee)
- One-time purchase or subscription

## 📚 Resources

- Tauri Docs: https://tauri.app/
- Icon Generator: https://tauri.app/v1/guides/features/icons
- Code Signing: https://tauri.app/v1/guides/distribution/sign-macos
- Auto Updates: https://tauri.app/v1/guides/distribution/updater

---

**You now have a premium desktop app, not a cheap web page!** 🎉
