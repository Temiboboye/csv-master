# 🚀 DEPLOYMENT GUIDE - Cloudflare Pages + GitHub Actions

Complete step-by-step guide to deploy CSV Master to Cloudflare Pages with automatic deployments.

---

## 📋 PREREQUISITES

Before starting, make sure you have:
- [ ] GitHub account
- [ ] Cloudflare account (free tier works!)
- [ ] Git installed on your computer
- [ ] Your CSV Master files ready

---

## 🎯 STEP 1: PREPARE YOUR PROJECT

### 1.1 Initialize Git Repository

```bash
cd /Users/kabiyesi/Documents/apps/qbupdate

# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - CSV Master"
```

### 1.2 Create .gitignore

```bash
# Create .gitignore file
cat > .gitignore << 'EOF'
# Node modules
node_modules/
npm-debug.log*

# OS files
.DS_Store
Thumbs.db

# IDE
.vscode/
.idea/

# Temporary files
*.log
*.tmp

# Build files (keep public/)
dist/
build/

# Environment variables
.env
.env.local

# Documentation drafts
*-DRAFT.md
*-TODO.md
EOF
```

---

## 🎯 STEP 2: CREATE GITHUB REPOSITORY

### 2.1 Create Repository on GitHub

1. Go to https://github.com/new
2. Repository name: `csv-master`
3. Description: "Free online CSV tools - view, extract, split, convert"
4. Choose: **Public** (or Private if you prefer)
5. **DON'T** initialize with README (we already have one)
6. Click "Create repository"

### 2.2 Push to GitHub

```bash
# Add GitHub remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/csv-master.git

# Push to GitHub
git branch -M main
git push -u origin main
```

---

## 🎯 STEP 3: SETUP CLOUDFLARE PAGES

### 3.1 Create Cloudflare Account

1. Go to https://dash.cloudflare.com/sign-up
2. Sign up (free tier is perfect)
3. Verify your email

### 3.2 Create Pages Project

1. Go to https://dash.cloudflare.com/
2. Click "Workers & Pages" in left sidebar
3. Click "Create application"
4. Click "Pages" tab
5. Click "Connect to Git"

### 3.3 Connect GitHub

1. Click "Connect GitHub"
2. Authorize Cloudflare
3. Select your `csv-master` repository
4. Click "Begin setup"

### 3.4 Configure Build Settings

**Project name:** `csv-master`

**Production branch:** `main`

**Build settings:**
- Framework preset: `None`
- Build command: (leave empty)
- Build output directory: `public`

Click "Save and Deploy"

**Your site will be live at:** `https://csv-master.pages.dev`

---

## 🎯 STEP 4: SETUP GITHUB ACTIONS (OPTIONAL)

This enables automatic deployments on every push.

### 4.1 Get Cloudflare API Token

1. Go to https://dash.cloudflare.com/profile/api-tokens
2. Click "Create Token"
3. Use template: "Edit Cloudflare Workers"
4. Or create custom token with:
   - Account → Cloudflare Pages → Edit
5. Click "Continue to summary"
6. Click "Create Token"
7. **Copy the token** (you won't see it again!)

### 4.2 Get Cloudflare Account ID

1. Go to https://dash.cloudflare.com/
2. Click "Workers & Pages"
3. On the right side, you'll see "Account ID"
4. **Copy the Account ID**

### 4.3 Add GitHub Secrets

1. Go to your GitHub repository
2. Click "Settings" tab
3. Click "Secrets and variables" → "Actions"
4. Click "New repository secret"

**Add these two secrets:**

**Secret 1:**
- Name: `CLOUDFLARE_API_TOKEN`
- Value: [paste your API token]

**Secret 2:**
- Name: `CLOUDFLARE_ACCOUNT_ID`
- Value: [paste your account ID]

### 4.4 Verify GitHub Actions

The workflow file is already created at `.github/workflows/deploy.yml`

**Test it:**
1. Make a small change to any file
2. Commit and push:
```bash
git add .
git commit -m "Test deployment"
git push
```
3. Go to GitHub → Actions tab
4. Watch the deployment run!

---

## 🎯 STEP 5: CUSTOM DOMAIN (OPTIONAL)

### 5.1 Add Domain to Cloudflare

1. Go to Cloudflare dashboard
2. Click "Add site"
3. Enter your domain (e.g., `csvmaster.com`)
4. Choose Free plan
5. Follow DNS setup instructions

### 5.2 Connect Domain to Pages

1. Go to Workers & Pages
2. Click your `csv-master` project
3. Click "Custom domains" tab
4. Click "Set up a custom domain"
5. Enter your domain: `csvmaster.com`
6. Click "Continue"
7. Cloudflare will automatically configure DNS

**Your site will be live at:** `https://csvmaster.com`

---

## 🎯 STEP 6: UPDATE URLS IN CODE

### 6.1 Update Meta Tags

Replace `https://csvmaster.com` with your actual domain in these files:

**Files to update:**
- `public/index.html`
- `public/about.html`
- `public/contact.html`
- `public/csv-viewer.html`
- `public/column-extractor.html`
- `public/csv-splitter.html`
- `public/data-converter.html`

**Find and replace:**
```html
<!-- Change this -->
<meta property="og:url" content="https://csvmaster.com/">

<!-- To your actual domain -->
<meta property="og:url" content="https://your-domain.com/">
```

### 6.2 Update Sitemap

Edit `public/sitemap.xml`:

```xml
<!-- Change all URLs from -->
<loc>https://csvmaster.com/</loc>

<!-- To your actual domain -->
<loc>https://your-domain.com/</loc>
```

### 6.3 Commit and Push

```bash
git add .
git commit -m "Update URLs to production domain"
git push
```

GitHub Actions will automatically deploy!

---

## ✅ VERIFICATION CHECKLIST

After deployment, verify:

- [ ] Homepage loads: `https://your-site.pages.dev/`
- [ ] All 4 tools work:
  - [ ] CSV Viewer
  - [ ] Column Extractor
  - [ ] CSV Splitter
  - [ ] Data Converter
- [ ] About page loads
- [ ] Contact page loads
- [ ] Files download correctly
- [ ] Mobile responsive
- [ ] HTTPS enabled (automatic)
- [ ] Fast loading (Cloudflare CDN)

---

## 🔧 TROUBLESHOOTING

### Deployment Failed

**Check:**
1. Build output directory is set to `public`
2. All files are in `public/` folder
3. No build command needed (static site)

### 404 Errors

**Check:**
1. File paths are correct (case-sensitive)
2. All files are in `public/` folder
3. Links use absolute paths (`/styles.css` not `styles.css`)

### GitHub Actions Not Running

**Check:**
1. Secrets are added correctly
2. Workflow file is in `.github/workflows/deploy.yml`
3. You have push access to repository

### Custom Domain Not Working

**Check:**
1. DNS records are correct (Cloudflare auto-configures)
2. Wait 5-10 minutes for DNS propagation
3. Clear browser cache

---

## 📊 DEPLOYMENT METHODS COMPARISON

| Method | Pros | Cons |
|--------|------|------|
| **Cloudflare Pages (Git)** | Auto-deploy on push, Free SSL, Global CDN | Requires GitHub |
| **GitHub Actions** | More control, Custom workflows | More complex setup |
| **Manual (Wrangler)** | Quick testing, No Git needed | Manual each time |

**Recommended:** Use Cloudflare Pages Git integration (simplest!)

---

## 🎉 YOU'RE DONE!

Your CSV Master is now:
- ✅ Hosted on Cloudflare Pages
- ✅ Auto-deploys on Git push
- ✅ Has free SSL certificate
- ✅ Served via global CDN
- ✅ Lightning fast worldwide

**Your site:** `https://csv-master.pages.dev`

---

## 📝 NEXT STEPS

1. **SEO:**
   - Submit sitemap to Google Search Console
   - Submit to Bing Webmaster Tools
   - Add to CSV tool directories

2. **Analytics:**
   - Add Google Analytics
   - Or use Cloudflare Web Analytics (privacy-friendly)

3. **Monitoring:**
   - Set up Cloudflare alerts
   - Monitor uptime

4. **Marketing:**
   - Share on social media
   - Post on Product Hunt
   - Submit to tool directories

---

## 🆘 NEED HELP?

**Common Issues:**
- Check GitHub Actions logs
- Check Cloudflare Pages deployment logs
- Verify all secrets are set correctly

**Resources:**
- [Cloudflare Pages Docs](https://developers.cloudflare.com/pages/)
- [GitHub Actions Docs](https://docs.github.com/en/actions)

---

**Happy Deploying! 🚀**
