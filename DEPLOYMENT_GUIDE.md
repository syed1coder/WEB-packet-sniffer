# 🚀 GitHub Pages Deployment Guide

## Quick Deployment (5 Minutes)

### Step 1: Create GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click the **"+"** icon → **"New repository"**
3. Repository name: `network-packet-sniffer`
4. Description: "Network Packet Sniffer with Anomaly Detection"
5. Make it **Public**
6. ✅ Check "Add a README file"
7. Click **"Create repository"**

### Step 2: Upload Files

**Upload these files to your repository:**

```
index.html
styles.css
script.js
README.md (use README_GITHUB.md content)
```

**Via Web Interface:**
1. Click **"Add file"** → **"Upload files"**
2. Drag and drop: `index.html`, `styles.css`, `script.js`
3. Commit message: "Initial commit - Web version"
4. Click **"Commit changes"**

**Or via Command Line:**
```bash
# Clone your new repository
git clone https://github.com/yourusername/network-packet-sniffer.git
cd network-packet-sniffer

# Copy web files
cp /path/to/index.html .
cp /path/to/styles.css .
cp /path/to/script.js .

# Add and commit
git add index.html styles.css script.js
git commit -m "Add web version"
git push origin main
```

### Step 3: Enable GitHub Pages

1. Go to repository **Settings**
2. Scroll down to **"Pages"** in left sidebar
3. Under **"Build and deployment"**:
   - Source: **Deploy from a branch**
   - Branch: **main** (or master)
   - Folder: **/ (root)**
4. Click **"Save"**
5. Wait 1-2 minutes for deployment

### Step 4: Access Your Site

Your site will be live at:
```
https://yourusername.github.io/network-packet-sniffer
```

---

## Full Project Deployment (Including Python Files)

### Create Directory Structure

```bash
network-packet-sniffer/
├── index.html                          # Web app
├── styles.css                          # Styling
├── script.js                           # JavaScript
├── python/                             # Python implementation
│   ├── packet_sniffer.py
│   ├── packet_sniffer_gui.py
│   ├── analyze_traffic.py
│   ├── email_alerter.py
│   ├── generate_demo_data.py
│   ├── generate_report.py
│   └── requirements.txt
├── docs/                               # Documentation
│   ├── QUICKSTART.md
│   └── Network_Packet_Sniffer_Report.pdf
└── README.md
```

### Upload All Files

```bash
# Initialize git
git init
git add .
git commit -m "Initial commit"

# Add remote
git remote add origin https://github.com/yourusername/network-packet-sniffer.git

# Push
git branch -M main
git push -u origin main
```

---

## Configuration Updates

### Update README.md

Replace `yourusername` with your actual GitHub username in:
```markdown
https://yourusername.github.io/network-packet-sniffer
https://github.com/yourusername/network-packet-sniffer
```

### Update index.html

In the "About" tab, update the GitHub link:
```html
<a href="https://github.com/yourusername/network-packet-sniffer" class="btn btn-primary" target="_blank">
    <i class="fab fa-github"></i> View on GitHub
</a>
```

---

## Custom Domain (Optional)

### Add Custom Domain

1. Go to repository **Settings** → **Pages**
2. Under **"Custom domain"**, enter: `yoursite.com`
3. Click **"Save"**
4. Wait for DNS check

### Configure DNS

Add these records to your domain DNS:

**For apex domain (example.com):**
```
A     @     185.199.108.153
A     @     185.199.109.153
A     @     185.199.110.153
A     @     185.199.111.153
```

**For subdomain (www.example.com):**
```
CNAME www   yourusername.github.io
```

---

## Testing Your Deployment

### 1. Check Build Status

- Go to **Actions** tab
- Look for green checkmark ✅
- If red ❌, click to see error

### 2. Test Features

Visit your site and verify:
- ✅ Page loads correctly
- ✅ Start/Stop buttons work
- ✅ Packets appear in log
- ✅ Charts update in real-time
- ✅ Alerts are displayed
- ✅ All tabs work
- ✅ Export function works

### 3. Mobile Testing

Test on mobile devices:
- ✅ Responsive layout
- ✅ Buttons are clickable
- ✅ Charts are visible
- ✅ Tabs work

---

## Troubleshooting

### Site Not Loading

**Problem:** 404 error after deployment

**Solutions:**
1. Check Settings → Pages shows green success message
2. Ensure `index.html` is in root directory (not in subfolder)
3. Wait 5-10 minutes for initial deployment
4. Hard refresh browser: `Ctrl+F5` (Windows) or `Cmd+Shift+R` (Mac)

### Charts Not Displaying

**Problem:** Blank chart areas

**Solutions:**
1. Open browser console (F12)
2. Check for CDN loading errors
3. Verify Chart.js CDN is accessible
4. Check network tab for failed requests

### Buttons Not Working

**Problem:** Clicking Start/Stop does nothing

**Solutions:**
1. Check browser console for JavaScript errors
2. Verify `script.js` loaded correctly
3. Clear browser cache
4. Try different browser

### Styling Issues

**Problem:** Page looks broken or unstyled

**Solutions:**
1. Check `styles.css` loaded (Network tab in F12)
2. Verify file paths are correct
3. Check for CSS syntax errors
4. Clear browser cache

---

## Analytics (Optional)

### Add Google Analytics

1. Get tracking ID from Google Analytics
2. Add to `index.html` before `</head>`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_TRACKING_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_TRACKING_ID');
</script>
```

---

## SEO Optimization

### Add Meta Tags

In `index.html` `<head>`:

```html
<meta name="description" content="Real-time network packet sniffer with anomaly detection. Detect port scanning and packet flooding attacks.">
<meta name="keywords" content="packet sniffer, network security, anomaly detection, cybersecurity">
<meta name="author" content="Your Name">
<meta property="og:title" content="Network Packet Sniffer">
<meta property="og:description" content="Real-time traffic analysis with anomaly detection">
<meta property="og:image" content="https://yourusername.github.io/network-packet-sniffer/preview.png">
<meta property="og:url" content="https://yourusername.github.io/network-packet-sniffer">
<meta name="twitter:card" content="summary_large_image">
```

### Create Preview Image

Create `preview.png` (1200x630px) showing your dashboard.

---

## Updating Your Site

### Make Changes

```bash
# Edit files locally
nano index.html

# Commit changes
git add .
git commit -m "Update feature X"
git push origin main
```

Changes will be live in 1-2 minutes.

---

## Backup Your Work

### Clone to Local

```bash
git clone https://github.com/yourusername/network-packet-sniffer.git
cd network-packet-sniffer
```

### Create Releases

1. Go to **Releases** → **"Create a new release"**
2. Tag: `v1.0.0`
3. Title: "Initial Release"
4. Description: Feature list
5. Attach Python files as `.zip`
6. Click **"Publish release"**

---

## Success Checklist

- [ ] Repository created on GitHub
- [ ] Files uploaded (index.html, styles.css, script.js)
- [ ] GitHub Pages enabled in Settings
- [ ] Site accessible at github.io URL
- [ ] All features tested and working
- [ ] README updated with correct URLs
- [ ] Optional: Custom domain configured
- [ ] Optional: Analytics added
- [ ] Optional: SEO optimized

---

## 🎉 Congratulations!

Your Network Packet Sniffer is now live and accessible worldwide!

**Share your project:**
- Tweet about it
- Post on LinkedIn
- Add to your portfolio
- Submit to awesome lists

**Next steps:**
- Add more features
- Improve documentation
- Create video demo
- Write blog post

---

## Support

Need help? 
- Check [GitHub Pages Documentation](https://docs.github.com/en/pages)
- Ask on [Stack Overflow](https://stackoverflow.com/questions/tagged/github-pages)
- Open issue in your repository

Good luck! 🚀
