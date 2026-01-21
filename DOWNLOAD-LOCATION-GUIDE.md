# 📁 DOWNLOAD LOCATION GUIDE

## 🎯 WHERE ARE MY DOWNLOADED FILES?

### Default Download Location (Mac):
```
/Users/[your-username]/Downloads/
```

**To find your downloads:**
1. Open **Finder**
2. Look in the sidebar for **"Downloads"** folder
3. Or press `Cmd + Option + L` to open Downloads folder
4. Files are named: `extracted_data.csv` or `[your-filename].csv`

---

## ❌ WHY CAN'T I CHOOSE THE LOCATION?

**Browser Security:**
- Browsers don't allow websites to choose download locations
- This prevents malicious sites from saving files anywhere
- It's a security feature, not a bug

**What Happens:**
- Files automatically download to your browser's default download folder
- You can't change this via JavaScript/website code
- Only browser settings can change the default location

---

## ✅ SOLUTIONS

### Option 1: Change Browser Download Settings (Recommended)

**Chrome:**
1. Open Chrome Settings (`Cmd + ,`)
2. Search for "Downloads"
3. Enable "Ask where to save each file before downloading"
4. Now Chrome will ask you where to save each file!

**Safari:**
1. Open Safari Preferences (`Cmd + ,`)
2. Go to "General" tab
3. Change "File download location" dropdown
4. Or choose "Ask for each download"

**Firefox:**
1. Open Firefox Preferences (`Cmd + ,`)
2. Search for "Downloads"
3. Select "Always ask you where to save files"

---

### Option 2: Change Default Download Folder

**Chrome:**
1. Settings → Downloads
2. Click "Change" next to "Location"
3. Choose your preferred folder

**Safari:**
1. Preferences → General
2. "File download location" dropdown
3. Choose folder or "Other..."

**Firefox:**
1. Preferences → General → Downloads
2. Click "Browse" to choose folder

---

### Option 3: Move Files After Download

**Quick Method:**
1. Download completes
2. Click the download in browser (bottom of window)
3. Drag file to desired location in Finder

**Or:**
1. Open Downloads folder
2. Select the file
3. Drag to desired location

---

## 🔍 HOW TO FIND DOWNLOADED FILES

### Method 1: Browser Downloads
- **Chrome:** Click download icon (↓) in top-right
- **Safari:** Click download icon in top-right
- **Firefox:** Click download icon in toolbar
- Shows all recent downloads with "Show in Finder" option

### Method 2: Finder
1. Open Finder
2. Click "Downloads" in sidebar
3. Sort by "Date Modified" to see newest files

### Method 3: Spotlight
1. Press `Cmd + Space`
2. Type your filename (e.g., "extracted_data")
3. Press Enter to open or `Cmd + Enter` to show in Finder

---

## 💡 BEST PRACTICE

### Enable "Ask Where to Save"

**Why:**
- You choose location for each download
- More control over file organization
- Prevents Downloads folder clutter

**How (Chrome):**
```
Settings → Downloads → 
☑️ Ask where to save each file before downloading
```

**Result:**
- Every download shows a save dialog
- You choose the location
- You can rename the file before saving

---

## 🎯 QUICK TIPS

### Tip 1: Check Browser Downloads
Look at the bottom of your browser window - downloads usually show there with a "Show in Folder" option.

### Tip 2: Check Downloads Folder
```bash
# Open Downloads folder from Terminal
open ~/Downloads
```

### Tip 3: Search for File
```bash
# Find recently downloaded CSV files
mdfind -name "*.csv" -onlyin ~/Downloads
```

### Tip 4: Sort by Date
In Finder Downloads folder, click "Date Modified" column to see newest files first.

---

## 🔧 TROUBLESHOOTING

### "I don't see my file!"

**Check:**
1. ✅ Browser downloads list (click ↓ icon)
2. ✅ Downloads folder (`Cmd + Option + L`)
3. ✅ Browser might have blocked download (check address bar)
4. ✅ File might have different name than expected
5. ✅ Check browser console (F12) for errors

### "Download seems to work but no file appears"

**Possible causes:**
1. Browser blocked the download (check for notification)
2. Antivirus software blocked it
3. Disk full (check storage)
4. Browser permissions issue

**Solutions:**
1. Check browser's download settings
2. Allow downloads from localhost
3. Try different browser
4. Check browser console for errors

---

## 📝 ALTERNATIVE: SHOW LOCATION AFTER DOWNLOAD

I can add a helpful message that tells you where the file was saved!

**Would you like me to add:**
- A message showing the default download location
- A button to open Downloads folder
- Instructions on how to find the file

---

## 🎨 ENHANCED DOWNLOAD EXPERIENCE

### What I Can Add:

**1. Download Location Message:**
```
✅ Download Complete!
📁 File saved to: /Users/[you]/Downloads/extracted_data.csv
💡 Tip: Press Cmd+Option+L to open Downloads folder
```

**2. Open Downloads Folder Button:**
```
[Open Downloads Folder] button
(Opens Finder to Downloads)
```

**3. File Info:**
```
✅ Downloaded: extracted_data.csv
📊 Size: 2.5 KB
📁 Location: Downloads folder
```

---

## ✅ RECOMMENDED SETUP

**For Best Experience:**

1. **Enable "Ask where to save"** in browser settings
   - You choose location each time
   - Most flexible option

2. **Or set a default project folder**
   - Change default download location
   - All files go to your preferred folder

3. **Use browser download manager**
   - Click download icon to see all downloads
   - "Show in Finder" for each file

---

## 🚀 QUICK ACTIONS

**To find your downloaded file RIGHT NOW:**

1. Press `Cmd + Option + L` (Opens Downloads folder)
2. Or click the download icon in your browser
3. Or search Spotlight: `Cmd + Space` → type filename

**Your file is most likely in:**
```
/Users/[your-username]/Downloads/
```

---

**Would you like me to add a message showing the download location and a tip to find the file?** 

Let me know and I can enhance the download success message! 📁
