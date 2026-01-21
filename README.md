# CSV Master

Free online CSV tools for viewing, extracting, splitting, and converting CSV files.

## 🚀 Live Demo

Visit: [CSV Master](https://csv-master.pages.dev) (update with your actual domain)

## 🛠️ Tools

- **CSV Viewer** - View and browse CSV files with pagination
- **Column Extractor** - Extract specific columns from CSV files
- **CSV Splitter** - Split large CSV files into smaller chunks
- **Data Converter** - Convert between CSV, JSON, XML, and TSV formats

## ✨ Features

- 🔒 **100% Private** - All processing happens in your browser
- ⚡ **Lightning Fast** - No server uploads, instant processing
- 💰 **Completely Free** - No subscriptions, no hidden costs
- 📱 **Works Everywhere** - Desktop, tablet, or mobile
- 🚀 **No Signup Required** - Start using immediately

## 🏗️ Tech Stack

- Pure HTML, CSS, JavaScript
- [PapaParse](https://www.papaparse.com/) for CSV parsing
- Client-side processing only
- Hosted on Cloudflare Pages

## 📦 Project Structure

```
csv-master/
├── public/              # Static files (deployed)
│   ├── index.html      # Homepage
│   ├── about.html      # About page
│   ├── contact.html    # Contact page
│   ├── csv-viewer.html
│   ├── column-extractor.html
│   ├── csv-splitter.html
│   ├── data-converter.html
│   ├── styles.css      # Global styles
│   ├── common.js       # Shared JavaScript
│   ├── logo.png
│   ├── sitemap.xml
│   └── robots.txt
├── .github/
│   └── workflows/
│       └── deploy.yml  # GitHub Actions deployment
└── README.md
```

## 🚀 Deployment

### Automatic Deployment (GitHub Actions)

Every push to `main` branch automatically deploys to Cloudflare Pages.

### Manual Deployment

1. Install Wrangler CLI:
```bash
npm install -g wrangler
```

2. Login to Cloudflare:
```bash
wrangler login
```

3. Deploy:
```bash
wrangler pages deploy public --project-name=csv-master
```

## 🔧 Local Development

1. Clone the repository:
```bash
git clone https://github.com/yourusername/csv-master.git
cd csv-master
```

2. Start local server:
```bash
python3 -m http.server 8000 --directory public
```

3. Open browser:
```
http://localhost:8000
```

## 📝 Configuration

### GitHub Secrets

Add these secrets to your GitHub repository:

- `CLOUDFLARE_API_TOKEN` - Your Cloudflare API token
- `CLOUDFLARE_ACCOUNT_ID` - Your Cloudflare account ID

### Custom Domain

1. Go to Cloudflare Pages dashboard
2. Select your project
3. Go to "Custom domains"
4. Add your domain (e.g., csvmaster.com)

## 🌐 SEO

- Sitemap: `/sitemap.xml`
- Robots: `/robots.txt`
- Meta tags optimized for each page
- Open Graph tags for social sharing
- Structured data for rich snippets

## 📄 License

MIT License - Feel free to use for personal or commercial projects

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Contact

- Website: [CSV Master](https://csv-master.pages.dev)
- Email: hello@csvmaster.com

## 🙏 Acknowledgments

- [PapaParse](https://www.papaparse.com/) - CSV parsing library
- [Cloudflare Pages](https://pages.cloudflare.com/) - Hosting
- [Inter Font](https://fonts.google.com/specimen/Inter) - Typography

---

Made with ❤️ for the data community
