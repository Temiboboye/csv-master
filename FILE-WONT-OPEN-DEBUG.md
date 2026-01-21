# 🔧 TROUBLESHOOTING: Downloaded File Cannot Be Opened

## 🎯 THE PROBLEM

The file downloads successfully, but when you try to open it:
- Excel shows an error
- Or the file appears corrupted
- Or it opens but shows garbled data

---

## 🧪 DIAGNOSTIC STEPS

### Step 1: Use the Test Page

I've created a debug page to help identify the issue:

**URL:** http://localhost:8000/test-column-extractor.html

**This page will:**
1. Show detailed logging of what's happening
2. Display the actual data being generated
3. Show file size and content preview
4. Help identify where the problem is

**Please try:**
1. Open the test page
2. Upload your CSV file
3. Select columns
4. Click "Test Download"
4. Check the debug information
5. Tell me what errors you see

---

## 🔍 COMMON CAUSES & FIXES

### Issue 1: File Extension Mismatch

**Problem:** File downloads as `.csv` but contains wrong format

**Check:**
1. What's the actual file extension? (.csv or .txt?)
2. Does the filename match what you entered?

**Fix:** Make sure format selection matches the extension

---

### Issue 2: Empty or Corrupted File

**Problem:** File is 0 bytes or corrupted

**Check:**
```bash
# In Terminal, check file size
ls -lh ~/Downloads/extracted_data.csv
```

**If 0 bytes:**
- The data extraction failed
- Check browser console (F12) for errors

---

### Issue 3: Encoding Issues

**Problem:** File opens but shows weird characters

**Symptoms:**
- Special characters look wrong
- Accents appear as �
- Non-English text is garbled

**Current Fix:** We added UTF-8 BOM
**Additional Fix:** Try opening with specific encoding

---

### Issue 4: Excel-Specific Issues

**Problem:** Excel says "file format doesn't match extension"

**Try:**
1. Right-click file → Open With → TextEdit/Notepad
2. Does it look correct as plain text?
3. If yes, it's an Excel issue
4. If no, the CSV generation is broken

---

## 🚀 IMMEDIATE TESTS

### Test 1: Check File Contents

**Mac:**
```bash
# View first few lines
head ~/Downloads/extracted_data.csv

# Or open in TextEdit
open -a TextEdit ~/Downloads/extracted_data.csv
```

**What to look for:**
- Does it show column headers?
- Does it show data rows?
- Are values separated by commas?
- Any weird characters at the start?

---

### Test 2: Check File Size

```bash
ls -lh ~/Downloads/extracted_data.csv
```

**Expected:** Should be > 0 bytes
**If 0 bytes:** Download failed completely

---

### Test 3: Try Different Application

**Instead of Excel, try:**
1. Google Sheets (upload the file)
2. TextEdit (Mac) or Notepad (Windows)
3. VS Code or any text editor
4. Numbers (Mac)

**This tells us:**
- If it's an Excel-specific issue
- Or if the file is genuinely corrupted

---

## 📋 WHAT I NEED FROM YOU

To fix this properly, please tell me:

1. **What happens when you try to open the file?**
   - Specific error message?
   - Does Excel crash?
   - Does it open but show wrong data?

2. **What application are you using?**
   - Excel (which version?)
   - Google Sheets?
   - Numbers?
   - Other?

3. **Can you open the file in TextEdit/Notepad?**
   - Does it show readable text?
   - Or is it completely garbled?

4. **What's the file size?**
   - 0 bytes?
   - A few KB?
   - Larger?

5. **Try the test page:**
   - http://localhost:8000/test-column-extractor.html
   - What does the debug info show?
   - Any errors in the yellow debug box?

---

## 🔧 POTENTIAL FIXES

Based on what you tell me, I can:

### Fix 1: Remove BOM
If BOM is causing issues:
```javascript
// Instead of:
const blob = new Blob([BOM + content], ...);

// Use:
const blob = new Blob([content], ...);
```

### Fix 2: Change MIME Type
```javascript
// Try different MIME type
const blob = new Blob([content], { 
    type: 'application/octet-stream' 
});
```

### Fix 3: Add Proper Headers
```javascript
// Force download with specific headers
const blob = new Blob([content], { 
    type: 'text/csv;charset=utf-8;' 
});
```

### Fix 4: Different Encoding
```javascript
// Try without UTF-8 BOM
// Or with different encoding
```

---

## 🎯 NEXT STEPS

**Please do this:**

1. **Try the test page:**
   ```
   http://localhost:8000/test-column-extractor.html
   ```

2. **Check the file in TextEdit:**
   ```bash
   open -a TextEdit ~/Downloads/test_extract.csv
   ```

3. **Tell me:**
   - What error you see when opening
   - What the file looks like in TextEdit
   - What the debug page shows

**Then I can provide the exact fix you need!**

---

## 💡 QUICK DIAGNOSTIC

**Open Terminal and run:**
```bash
# Check if file exists and size
ls -lh ~/Downloads/*.csv | tail -5

# View file content
cat ~/Downloads/extracted_data.csv | head -20
```

**Send me the output and I'll know exactly what's wrong!**

---

**Let's figure this out together. Please try the test page and let me know what you see!** 🔍
