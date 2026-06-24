# KH Address Picker — Chrome/Firefox Extension

Floating cascading picker for Cambodia's full administrative hierarchy (Province → District → Commune → Village) in Khmer & English. Search, browse, and copy formatted addresses anywhere on the web.

## Features

✨ **Works Offline** — All data is bundled locally, no API calls needed  
🔍 **Fast Search** — Instant bilingual search (Khmer/English)  
📋 **Easy Copy** — Copy Khmer address, English address, or administrative codes  
🎨 **Clean UI** — Floating button with cascading dropdown picker  
⚡ **Lightweight** — ~1.2 MB data, optimized for speed  

## Installation

### Chrome
1. Extract the ZIP file to a folder
2. Open Chrome and go to `chrome://extensions/`
3. Enable "Developer mode" (top right)
4. Click "Load unpacked" and select the extension folder
5. Done! You should see the 🇰🇭 floating button on any webpage

### Firefox
1. Extract the ZIP file to a folder
2. Open Firefox and go to `about:debugging#/runtime/this-firefox`
3. Click "Load Temporary Add-on"
4. Select the `manifest.json` file from the extension folder
5. Done! The extension is loaded temporarily (until you restart Firefox)

**For permanent Firefox installation:**
- See [Firefox extension signing](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/Publishing_your_WebExtension) for submission to AMO (Mozilla Add-ons)

## Usage

1. Click the 🇰🇭 button on any webpage
2. Use the search box to find a village, commune, district, or province
3. Or use the cascading dropdowns: Province → District → Commune → Village
4. Click "Copy Khmer", "Copy English", or "Copy codes" to copy the full address
5. Paste it anywhere!

## Data Source

Cambodia Geographical List 2025 — Local CSV-based data (14,583 administrative locations)

## Author

**Meta** @ Neural Collective (tmeta.me)

## License

MIT
