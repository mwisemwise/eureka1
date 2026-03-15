# Eureka - MVP Scope

## 🎯 Minimum Viable Product

This document defines the core features required for the initial release of Eureka.

## ✅ Must Have (MVP)

### Core Functionality
- [x] Quick idea capture with text input
- [x] Save ideas to encrypted local storage
- [x] View list of saved ideas
- [x] Delete ideas (with 24-hour protection)
- [x] Idea numbering system
- [x] Timestamp for each idea

### Voice Features
- [x] Wake word "Eureka" activation
- [x] Voice-to-text transcription
- [x] Audio recording
- [x] Shake-to-wake

### Security
- [x] AES-GCM encryption
- [x] Optional PIN protection
- [x] Local-only storage

### Desktop App
- [x] Native app for macOS/Windows/Linux
- [x] System tray integration
- [x] Global hotkey (Cmd/Ctrl + Shift + E)
- [x] App icon

### UI/UX
- [x] Clean, minimal interface
- [x] Premium design
- [x] Celebration animation on save
- [x] Responsive layout

### Data Management
- [x] Export to JSON
- [x] Sort by date/title
- [x] Optional idea titles (max 10 chars)

## 🚫 Not in MVP (Future Versions)

### Cloud Features
- [ ] Cloud sync
- [ ] Multi-device sync
- [ ] Backup to cloud
- [ ] Sharing ideas

### Collaboration
- [ ] Team workspaces
- [ ] Shared ideas
- [ ] Comments
- [ ] Real-time collaboration

### Advanced Features
- [ ] Tags/categories
- [ ] Full-text search
- [ ] AI-powered organization
- [ ] Idea connections/linking
- [ ] Rich text editing
- [ ] Attachments (images, files)
- [ ] Reminders/notifications
- [ ] Calendar integration

### Mobile
- [ ] iOS app
- [ ] Android app
- [ ] Mobile-specific gestures

### Integrations
- [ ] Notion integration
- [ ] Evernote import
- [ ] Obsidian sync
- [ ] API for third-party apps

### Customization
- [ ] Themes
- [ ] Custom hotkeys
- [ ] Font selection
- [ ] Layout options

## 📊 Success Metrics

### MVP Launch Goals
- [ ] 100 downloads in first week
- [ ] 5-star average rating
- [ ] < 5% crash rate
- [ ] < 2 second startup time
- [ ] < 10MB bundle size

### User Engagement
- [ ] Average 5+ ideas captured per user
- [ ] 70% daily active users (of installed base)
- [ ] < 10% uninstall rate in first month

## 🗓️ Timeline

### Phase 1: MVP Development (Completed)
- Week 1-2: Core capture functionality
- Week 3: Voice features
- Week 4: Desktop app packaging
- Week 5: Testing and polish

### Phase 2: Launch (Current)
- Week 6: Beta testing
- Week 7: Bug fixes
- Week 8: Public launch

### Phase 3: Post-Launch
- Week 9-12: User feedback and iterations
- Week 13+: Plan v2.0 features

## 🎓 Lessons Learned

### What Worked
- Single-file HTML approach for rapid prototyping
- Tauri for native desktop feel
- Focus on speed and simplicity
- 24-hour delete protection

### What to Improve
- [Add learnings as you go]

## 📝 Notes

### Design Decisions
- **No cloud sync in MVP**: Keeps it simple, private, and fast
- **24-hour delete protection**: Prevents accidental loss
- **10-character title limit**: Forces brevity and clarity
- **No spaces in titles**: Cleaner, more tag-like
- **Wake word "Eureka"**: Memorable and on-brand

### Technical Decisions
- **Tauri over Electron**: Smaller bundle, better performance
- **Single HTML file**: Easier to maintain, faster to load
- **AES-GCM encryption**: Industry standard, secure
- **Local-first**: Privacy and speed

## 🔄 Version Planning

### v1.0 (MVP) - Current
Core capture functionality

### v1.1 - Planned
- Search improvements
- Export formats (Markdown, PDF)
- Keyboard shortcut customization

### v1.2 - Planned
- Tags/categories
- Themes
- Browser extension

### v2.0 - Future
- Cloud sync (optional)
- Mobile apps
- Collaboration features

---

Last Updated: 2024-01-15
