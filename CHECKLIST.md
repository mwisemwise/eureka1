# CHECKLIST — Release Gates (Must pass)

## Core Loop
- [ ] Voice activation opens to front page (not capture page)
- [ ] Shake gesture opens to front page (not capture page)
- [ ] Front page displays: title, tagline, hint, capture button, navigate button
- [ ] Capture button opens capture page
- [ ] Navigate button shows cascading menu
- [ ] All three input methods work: type, talk-to-text, record audio
- [ ] Both toggles can be ON simultaneously (text + audio)
- [ ] Save button works (Cmd/Ctrl + Enter also works)
- [ ] Celebration animation shows idea number
- [ ] Returns to front page after save

## Data Integrity
- [ ] Title validation: max 10 chars, alphanumeric only, no spaces
- [ ] Content validation: required field, cannot save empty
- [ ] Category validation: optional, max 20 chars
- [ ] AES-GCM 256-bit encryption working
- [ ] PBKDF2 key derivation (120,000 iterations)
- [ ] localStorage encrypted payloads
- [ ] 24-hour delete protection active
- [ ] No data loss on app restart

## Security (if applicable)
- [ ] PIN hashed with SHA-256 before storage
- [ ] Random 12-byte IV per encryption
- [ ] No plaintext data in localStorage
- [ ] No data sent to external servers (unless cloud backup enabled)

## Discipline / Code Quality
- [ ] Code matches SPEC.md exactly
- [ ] No "invented requirements" from config files
- [ ] All user behavior changes documented in SPEC
- [ ] DECISIONS.md updated for any rule changes
- [ ] No TODO comments in production code