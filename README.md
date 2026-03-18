# Expo Go Template

A batteries-included Expo app template optimized for **Expo Go** (no native builds needed).

## What's Included

- 📱 **expo-router** — file-based routing with tabs + stack navigation
- 🗄️ **expo-sqlite** — local database with clients, forms & treatment records CRUD
- ☁️ **Cloudflare R2** — cloud sync via AWS S3-compatible SDK
- 📄 **PDF generation** — expo-print + expo-sharing
- ✍️ **Signature capture** — touch-based SVG signature pad
- 🎨 **Face diagram** — annotatable face outline for treatment mapping
- 💅 **React Native Paper** — Material Design 3 with white + gold theme
- 🚀 **EAS Update** — OTA updates without rebuilding

## Quick Start

1. Click **"Use this template"** on GitHub to create your repo
2. Clone your new repo and install:
   ```bash
   npm install
   ```
3. Link to EAS:
   ```bash
   eas init
   ```
4. Update `app.json`:
   - Set `name`, `slug`, `scheme`, `owner`
   - Replace `PLACEHOLDER` with your EAS project ID
   - Set `bundleIdentifier` / `package`
5. Copy `.env.example` to `.env` and fill in R2 credentials
6. Start developing:
   ```bash
   npx expo start
   ```

## Project Structure

```
app/
  _layout.js          — Root layout (Paper provider + Stack)
  (tabs)/
    _layout.js        — Tab navigator (Clients, Sync)
    index.js          — Client list with search
    sync.js           — Cloud sync screen
  client/
    [id].js           — Client detail
    edit.js           — Add/edit client
  forms/
    intake.js         — Intake form (customize)
    consent.js        — Consent form (customize)
  treatment/
    record.js         — Treatment record (customize)
src/
  components/
    SignatureCanvas.js — Signature capture component
    FaceDiagram.js    — Face annotation component
  db/
    database.js       — SQLite schema + CRUD operations
  utils/
    theme.js          — Color palette + typography
    cloudSync.js      — R2 sync logic
    pdfGenerator.js   — PDF generation helpers
```

## Customization

- **Theme:** Edit `src/utils/theme.js` for colors and fonts
- **Database:** Add tables/fields in `src/db/database.js`
- **Forms:** Customize `app/forms/` screens for your business
- **Sync:** Update R2 bucket config in `.env`

## Deploy

```bash
# iOS
eas update --branch default --message 'release' --environment production --platform ios

# Android
eas update --branch default --message 'release' --environment production --platform android
```

## License

MIT
