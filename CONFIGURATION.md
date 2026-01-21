# CSV Master - Configuration Guide

## 🎯 Quick Start

Your CSV Master website is ready to use! Follow these steps to configure analytics and monetization.

## 📊 Google Analytics Setup

### Step 1: Create Google Analytics Account
1. Go to [Google Analytics](https://analytics.google.com/)
2. Sign in with your Google account
3. Click "Start measuring"
4. Fill in your account details
5. Create a property for your website
6. Choose "Web" as the platform
7. Copy your **Measurement ID** (format: `G-XXXXXXXXXX`)

### Step 2: Add to Your Website
1. Open `src/App.jsx`
2. Find this line:
   ```javascript
   const GA_MEASUREMENT_ID = '';
   ```
3. Replace with your ID:
   ```javascript
   const GA_MEASUREMENT_ID = 'G-XXXXXXXXXX';
   ```
4. Save the file

### Step 3: Verify Installation
1. Run your website: `npm run dev`
2. Open your website in a browser
3. Go to Google Analytics → Reports → Realtime
4. You should see your visit in real-time!

## 💰 Google AdSense Setup

### Step 1: Apply for AdSense
1. Go to [Google AdSense](https://www.google.com/adsense/)
2. Sign in with your Google account
3. Click "Get Started"
4. Enter your website URL
5. Complete the application process
6. Wait for approval (can take 1-2 weeks)

### Step 2: Get Your Publisher ID
1. Once approved, log into AdSense
2. Go to Account → Settings
3. Copy your **Publisher ID** (format: `ca-pub-XXXXXXXXXXXXXXXX`)

### Step 3: Create Ad Units
1. In AdSense, go to Ads → Overview
2. Click "By ad unit"
3. Create a new "Display ads" unit
4. Choose "Horizontal" format
5. Copy the **Ad Slot ID** (format: `1234567890`)

### Step 4: Add to Your Website
1. Open `src/App.jsx`
2. Find these lines:
   ```javascript
   const ADSENSE_CLIENT_ID = '';
   const ADSENSE_SLOT_ID = '';
   ```
3. Replace with your IDs:
   ```javascript
   const ADSENSE_CLIENT_ID = 'ca-pub-XXXXXXXXXXXXXXXX';
   const ADSENSE_SLOT_ID = '1234567890';
   ```
4. Save the file

### Step 5: Verify Ads
1. Run your website: `npm run dev`
2. Navigate to different pages
3. You should see ad placeholders or actual ads (if approved)

## 🌐 SEO Configuration

### Update Your Domain
Replace `https://csvmaster.com` with your actual domain in these files:

#### 1. index.html
```html
<!-- Update all instances of csvmaster.com -->
<meta property="og:url" content="https://YOUR-DOMAIN.com/" />
<meta property="twitter:url" content="https://YOUR-DOMAIN.com/" />
```

#### 2. public/sitemap.xml
```xml
<!-- Update all <loc> tags -->
<loc>https://YOUR-DOMAIN.com/</loc>
<loc>https://YOUR-DOMAIN.com/tools</loc>
<!-- etc. -->
```

#### 3. public/robots.txt
```
Sitemap: https://YOUR-DOMAIN.com/sitemap.xml
```

## 📱 Social Media Setup

### Open Graph Images
1. Create a 1200x630px image for social sharing
2. Save it as `public/og-image.png`
3. Update `index.html`:
   ```html
   <meta property="og:image" content="/og-image.png" />
   ```

### Twitter Card
1. Go to [Twitter Card Validator](https://cards-dev.twitter.com/validator)
2. Enter your website URL
3. Verify the card displays correctly

## 🚀 Deployment Checklist

Before deploying to production:

- [ ] Add Google Analytics ID
- [ ] Add Google AdSense IDs (if approved)
- [ ] Update all domain URLs
- [ ] Update sitemap.xml
- [ ] Update robots.txt
- [ ] Test on mobile devices
- [ ] Test all navigation links
- [ ] Test CSV upload functionality
- [ ] Verify SEO meta tags
- [ ] Check page load speed
- [ ] Test on different browsers

## 📈 Monitoring

### Analytics Events Tracked
- Page views (automatic)
- Navigation between pages
- CSV file uploads
- Tool usage (Viewer, Extractor, Splitter)
- File downloads

### Custom Event Tracking
To track custom events, use:
```javascript
import { trackEvent } from './components/Analytics';

trackEvent('event_name', {
  category: 'category',
  label: 'label',
  value: 123
});
```

## 🔧 Troubleshooting

### Analytics Not Working
- Check that your Measurement ID is correct
- Verify the ID starts with `G-`
- Check browser console for errors
- Disable ad blockers during testing

### Ads Not Showing
- Verify AdSense approval status
- Check that IDs are correct
- AdSense may take 24-48 hours to start showing ads
- Some ad blockers prevent ads from loading

### SEO Issues
- Use [Google Search Console](https://search.google.com/search-console)
- Submit your sitemap.xml
- Check for crawl errors
- Verify structured data with [Rich Results Test](https://search.google.com/test/rich-results)

## 📞 Support

For issues or questions:
- Check the README.md file
- Review component documentation
- Search for similar issues online
- Contact support@csvmaster.com

## 🎉 You're All Set!

Your CSV Master website is now fully configured and ready to launch!

Remember to:
1. Test everything thoroughly
2. Monitor analytics regularly
3. Optimize based on user behavior
4. Keep your content fresh and updated

Good luck! 🚀
