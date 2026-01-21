# CSV Master - New Features Guide

## 🎉 Enhanced Column Extractor

The Column Extractor has been upgraded with powerful new features to give you more control over your data extraction process!

### ✨ New Features

#### 1. **Preview Before Download** 👁️

Before downloading your extracted CSV, you can now preview exactly what data will be included!

**How to use:**
1. Select the columns you want to extract
2. Click the **"Preview"** button
3. A modal window will open showing:
   - First 10 rows of the extracted data
   - All selected columns
   - Total row and column count
   - Filename that will be used

**Benefits:**
- ✅ Verify you selected the right columns
- ✅ Check data format before downloading
- ✅ Avoid downloading incorrect extractions
- ✅ Save time by catching mistakes early

---

#### 2. **Custom Filename Editor** ✏️

You can now customize the filename before downloading!

**How to use:**

**Option A - From Preview Modal:**
1. Click "Preview" button
2. In the preview modal, you'll see the filename
3. Click the **edit icon** (pencil) next to the filename
4. Type your custom filename
5. Click "Done"
6. Download with your custom name

**Option B - Direct Download:**
- The default filename is `extracted_[original_filename]`
- You can preview to change it before downloading

**Benefits:**
- ✅ Organize your files better
- ✅ Use descriptive names
- ✅ No need to rename after download
- ✅ Professional file management

---

### 📋 Complete Workflow

Here's the complete extraction workflow with the new features:

```
1. Upload CSV file
   ↓
2. Navigate to "Extractor" tab
   ↓
3. Select columns to extract
   ↓
4. Click "Preview" (optional but recommended)
   ↓
5. Review the data in preview modal
   ↓
6. Edit filename if needed
   ↓
7. Click "Download CSV"
   ↓
8. File downloads to your Downloads folder
```

---

### 🎨 Preview Modal Features

The preview modal includes:

#### Header Section
- **Title**: "Preview Extracted Data"
- **Stats**: Shows "X of Y rows • Z columns"
- **Close button**: X icon to close without downloading

#### Filename Section
- **Current filename** displayed in monospace font
- **Edit button** to customize the name
- **Live editing** with instant preview
- **Auto .csv extension** (you just type the name)

#### Data Preview
- **Table view** with all selected columns
- **First 10 rows** displayed
- **Scrollable** if many columns
- **Row counter** showing remaining rows

#### Action Buttons
- **Cancel**: Close preview without downloading
- **Download CSV**: Proceed with download

---

### 💡 Tips & Best Practices

1. **Always Preview First**
   - Especially for large files
   - Verify column selection
   - Check data quality

2. **Use Descriptive Filenames**
   - Include date: `sales_2024_extracted`
   - Include purpose: `customer_emails_only`
   - Keep it short but clear

3. **Check Row Count**
   - Preview shows total rows
   - Verify it matches expectations
   - Ensure no data loss

4. **Column Selection**
   - Use "Select All" / "Deselect All" for speed
   - Click individual columns to toggle
   - Selected columns show in purple

---

### 🔒 Privacy & Security

**Important Notes:**

- ✅ All processing happens in your browser
- ✅ No data is sent to any server
- ✅ Preview is generated locally
- ✅ Your data never leaves your device
- ✅ Completely private and secure

---

### ⚠️ Browser Download Location

**Note about download location:**

Due to browser security restrictions, we **cannot** let you choose the download location directly. Files will always download to your browser's default Downloads folder.

**Default locations:**
- **Mac**: `/Users/[username]/Downloads/`
- **Windows**: `C:\Users\[username]\Downloads\`
- **Linux**: `/home/[username]/Downloads/`

**Workaround:**
- You can change your browser's default download location in browser settings
- Or move files after download
- Or use the custom filename feature to organize better

---

### 📊 Example Use Cases

#### Use Case 1: Extract Email List
```
1. Upload customer database CSV
2. Select only "Email" and "Name" columns
3. Preview to verify
4. Rename to "customer_emails_2024"
5. Download
```

#### Use Case 2: Remove Sensitive Data
```
1. Upload full dataset
2. Deselect sensitive columns (SSN, passwords, etc.)
3. Preview to ensure sensitive data removed
4. Rename to "public_dataset"
5. Download
```

#### Use Case 3: Create Report Subset
```
1. Upload sales data
2. Select only reporting columns
3. Preview to verify calculations
4. Rename to "monthly_sales_report"
5. Download
```

---

### 🐛 Troubleshooting

**Preview not showing?**
- Make sure you selected at least one column
- Check browser console for errors
- Try refreshing the page

**Download not working?**
- Check browser download settings
- Ensure pop-ups aren't blocked
- Try a different browser

**Filename not changing?**
- Click the edit icon in preview
- Type new name (without .csv)
- Click "Done" before downloading

---

### 🚀 Coming Soon

Future enhancements we're considering:

- [ ] Export to different formats (Excel, JSON, etc.)
- [ ] Column reordering in preview
- [ ] Data filtering before extraction
- [ ] Bulk column selection by pattern
- [ ] Save extraction templates
- [ ] Column statistics in preview

---

### 📞 Feedback

Have suggestions for the Column Extractor? We'd love to hear from you!

- Email: support@csvmaster.com
- Feature requests welcome!

---

**Last Updated:** 2025-11-21
**Version:** 2.0
