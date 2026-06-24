# KH Address Picker Extension — Installation Guide

## 📦 What You Get

A **Chrome/Firefox browser extension** (~221 KB ZIP) with Cambodia's complete administrative hierarchy:
- 25 provinces
- 188 districts
- 1,654 communes  
- 14,583 villages

**All data is bundled locally** — works offline, no API rate limiting!

---

## 🔧 Installation

### **Chrome** (Recommended)

1. **Extract the ZIP**
   - Right-click `kh-address-picker-ext.zip` → "Extract All"
   - Or use `unzip kh-address-picker-ext.zip` on Mac/Linux

2. **Open Extensions Manager**
   - Go to `chrome://extensions/` in Chrome
   - Or: Menu → More Tools → Extensions

3. **Enable Developer Mode**
   - Toggle "Developer mode" in the top-right corner

4. **Load Unpacked**
   - Click "Load unpacked"
   - Select the extracted `kh-address-picker-ext` folder
   - Click "Open"

5. **Done!** ✅
   - You should see the 🇰🇭 button on any webpage
   - The extension is now active

---

### **Firefox** (Temporary Load)

1. **Extract the ZIP**
   - Right-click → "Extract All" or `unzip` command

2. **Open About Debugging**
   - Go to `about:debugging#/runtime/this-firefox` in Firefox
   - Or: Menu → Settings → Extensions & Themes → Debug Add-ons (gear icon)

3. **Load Temporary Add-on**
   - Click "Load Temporary Add-on"
   - Navigate to extracted folder
   - Select `manifest.json`
   - Click "Open"

4. **Done!** ✅
   - Extension is now active
   - **Note:** Temporary load persists until you restart Firefox

---

### **Firefox** (Permanent Installation)

For permanent Firefox use, submit to [Firefox Add-ons (AMO)](https://addons.mozilla.org/):
- Sign up at AMO
- Submit extension for review
- Once approved, users can install directly from AMO store

Or install locally using `about:config` for development (advanced).

---

## 🎯 How to Use

1. **Click the 🇰🇭 button**
   - Floating button in bottom-right corner of any webpage

2. **Three ways to find addresses:**

   **Option A: Search** (Fastest)
   - Type in search box: "phnom penh", "ព្នៅពេញ", "battambang", etc.
   - Results show full hierarchy: Village → Commune → District → Province
   - Click any result to auto-populate the dropdowns

   **Option B: Cascading Dropdowns**
   - Province → District → Commune → Village
   - Select step-by-step using dropdown menus

   **Option C: Mix Both**
   - Start with dropdown, then search within results

3. **Copy Address**
   - Once selected, you'll see three copy buttons:
     - **Copy Khmer** — Full address in Khmer (ខ្មែរ)
     - **Copy English** — Full address in English
     - **Copy codes** — Administrative codes (e.g., 12/1201/120101/12010101)

4. **Paste Anywhere**
   - In forms, documents, spreadsheets, etc.
   - The address will be formatted and ready to use

---

## 🔍 Search Tips

| What to Search | Result | Example |
|---|---|---|
| Village name | All villages with that name | "រង្គា" → Rangka, Rangka 2, etc. |
| Commune name | All villages in communes with that name | "ទឹកលាយ" → Shows all villages |
| District name | All areas in that district | "ក្រុង" → All Phnom Penh communes |
| Province name | All areas in that province | "ព្នៅពេញ" → All Phnom Penh locations |
| English/Khmer mix | Mixed search works! | "battambang" + "បន្ទាយ" both work |

---

## 📊 Data Information

**Source:** Cambodia_Geographical_List_2025.csv  
**Format:** Local JSON (minified, no compression needed)  
**Records:** 14,583 villages across Cambodia  
**Languages:** Bilingual (Khmer/English)  

**Size:**
- Uncompressed: 1.1 MB
- ZIP (compressed): 221 KB
- Loads in: <1 second

---

## ⚙️ What's Included

```
kh-address-picker-ext/
├── manifest.json          (Extension configuration)
├── README.md             (Overview)
├── js/
│   └── content.js        (Main extension script)
├── data/
│   └── data.json         (All Cambodia address data)
└── assets/
    ├── icon-16.png       (Taskbar icon)
    ├── icon-48.png       (Menu icon)
    ├── icon-128.png      (Large icon)
    └── icon.svg          (Vector source)
```

---

## 🐛 Troubleshooting

### "Extension not appearing"
- **Chrome:** Refresh webpage or restart Chrome
- **Firefox:** Temporary extensions disappear on restart; reload if needed

### "Data not loading"
- Ensure ZIP was extracted completely (all folders present)
- Check browser console (F12 → Console tab) for errors
- Try disabling other extensions temporarily

### "Search not working"
- Click the 🇰🇭 button to open panel first
- Type in the search box at the top
- Wait ~150ms for results to appear

### "Can't copy address"
- Make sure you've selected all levels: Province → District → Commune → Village
- Or search and click a result to auto-populate
- Check browser clipboard permissions

---

## ✨ Features

✅ **Offline** — No internet needed, works anywhere  
✅ **Fast** — Instant search, no lag  
✅ **Bilingual** — Khmer (ខ្មែរ) & English support  
✅ **Copy-Paste** — One-click copy to clipboard  
✅ **Open Source** — MIT license, inspect the code  
✅ **Lightweight** — Only 221 KB  

---

## 📝 License

MIT License — Use freely for personal or commercial projects

---

## 👤 Author

**Meta** @ Neural Collective  
Website: https://tmeta.me

---

**Enjoy! 🇰🇭**
