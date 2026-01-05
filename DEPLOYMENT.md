# Deployment Guide - Loan Calculator

This guide will help you deploy the Loan Calculator application to various hosting platforms.

## Prerequisites

- Node.js 16+ and npm installed
- A GitHub account (for most deployment platforms)
- Your code pushed to a GitHub repository

## Build the Application

Before deploying, ensure the application builds successfully:

```bash
npm install
npm run build
```

This creates a `dist/` folder with optimized production files.

---

## Deployment Options

### 1. Vercel (Recommended)

Vercel is the easiest option for deploying Vite applications.

#### Quick Deploy

1. **Install Vercel CLI** (optional):
   ```bash
   npm install -g vercel
   ```

2. **Deploy via CLI**:
   ```bash
   vercel
   ```
   Follow the prompts to link your project.

#### Deploy via GitHub

1. Go to [vercel.com](https://vercel.com)
2. Click "Import Project"
3. Import your GitHub repository
4. Vercel auto-detects Vite settings
5. Click "Deploy"

The `vercel.json` configuration is already included in this project.

**Your app will be live at**: `https://your-project.vercel.app`

---

### 2. Netlify

Another excellent option with great free tier.

#### Deploy via Netlify CLI

1. **Install Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   ```

2. **Login**:
   ```bash
   netlify login
   ```

3. **Initialize and Deploy**:
   ```bash
   netlify init
   ```

4. **Deploy**:
   ```bash
   netlify deploy --prod
   ```

#### Deploy via GitHub

1. Go to [netlify.com](https://netlify.com)
2. Click "New site from Git"
3. Choose your GitHub repository
4. Build settings are auto-detected from `netlify.toml`
5. Click "Deploy site"

**Your app will be live at**: `https://your-project.netlify.app`

---

### 3. GitHub Pages

Free hosting directly from your GitHub repository.

#### Setup

1. **Install gh-pages**:
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**:
   ```json
   {
     "homepage": "https://yourusername.github.io/loan-calculator",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. **Update vite.config.js** to set base path:
   ```javascript
   export default defineConfig({
     plugins: [react()],
     base: '/loan-calculator/'  // Add this line
   })
   ```

4. **Deploy**:
   ```bash
   npm run deploy
   ```

5. **Enable GitHub Pages**:
   - Go to your repository settings
   - Navigate to "Pages"
   - Select branch: `gh-pages`
   - Click Save

**Your app will be live at**: `https://yourusername.github.io/loan-calculator`

---

### 4. Cloudflare Pages

Fast global CDN with excellent free tier.

#### Deploy via Dashboard

1. Go to [dash.cloudflare.com](https://dash.cloudflare.com)
2. Navigate to "Pages"
3. Click "Create a project"
4. Connect your GitHub repository
5. Build settings:
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
6. Click "Save and Deploy"

**Your app will be live at**: `https://your-project.pages.dev`

---

### 5. Railway

Simple deployment with automatic builds.

1. Go to [railway.app](https://railway.app)
2. Click "New Project"
3. Select "Deploy from GitHub repo"
4. Choose your repository
5. Railway auto-detects Vite
6. Click "Deploy"

---

## Post-Deployment Checklist

After deploying, update the following:

### 1. Update Meta Tags

Edit `index.html` and replace placeholder URLs:

```html
<!-- Update these URLs with your actual domain -->
<meta property="og:url" content="https://your-actual-domain.com/" />
<meta property="twitter:url" content="https://your-actual-domain.com/" />
<meta property="og:image" content="https://your-actual-domain.com/og-image.png" />
<meta property="twitter:image" content="https://your-actual-domain.com/og-image.png" />
```

### 2. Create Social Media Preview Image (Optional)

Create an `og-image.png` (1200x630px) and add to your `public/` folder:
- Include app name
- Show calculator interface
- Use your brand colors

### 3. Add Custom Domain (Optional)

#### Vercel
- Go to project settings → Domains
- Add your custom domain
- Update DNS records as instructed

#### Netlify
- Go to site settings → Domain management
- Add custom domain
- Follow DNS configuration steps

### 4. Enable Analytics (Optional)

Add Google Analytics, Plausible, or similar:

```html
<!-- Add to index.html before </head> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=YOUR-GA-ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'YOUR-GA-ID');
</script>
```

---

## Environment Variables

This application doesn't require environment variables, but if you add any in the future:

### Vercel
- Go to project settings → Environment Variables
- Add variables for production/preview/development

### Netlify
- Go to site settings → Build & deploy → Environment
- Add variables

---

## Monitoring & Debugging

### Check Build Logs

All platforms provide build logs:
- **Vercel**: Deployments tab → Click deployment → View logs
- **Netlify**: Deploys tab → Click deploy → Deploy log
- **GitHub Pages**: Actions tab → Click workflow run

### Common Issues

1. **Build fails**: Check Node version (should be 16+)
2. **Blank page**: Check browser console for errors
3. **404 on routes**: Ensure rewrites/redirects are configured
4. **Assets not loading**: Check `base` path in vite.config.js

---

## Performance Optimization

The following optimizations are already implemented:

✅ Code splitting for charts (lazy loading)
✅ Asset caching headers
✅ Minified production build
✅ Tree-shaking unused code

### Additional Optimizations

1. **Enable Brotli compression** (most platforms do this automatically)
2. **Use CDN** (Vercel, Netlify, Cloudflare all include CDN)
3. **Monitor bundle size**:
   ```bash
   npm run build
   # Check dist/ folder size
   ```

---

## Security Headers

Security headers are configured in:
- `vercel.json` for Vercel
- `netlify.toml` for Netlify
- `index.html` for other platforms

Headers include:
- X-Frame-Options: DENY
- X-Content-Type-Options: nosniff
- X-XSS-Protection: 1; mode=block
- Referrer-Policy: strict-origin-when-cross-origin

---

## Rollback

If a deployment breaks production:

### Vercel
- Go to Deployments tab
- Find previous working deployment
- Click three dots → Promote to Production

### Netlify
- Go to Deploys tab
- Find previous deploy
- Click "Publish deploy"

---

## Continuous Deployment

All platforms support auto-deploy on git push:

1. Push to `main` branch → Automatic production deploy
2. Push to other branches → Preview/staging deploy
3. Pull requests → Preview deployment with unique URL

---

## Support

For deployment issues:
- **Vercel**: [vercel.com/support](https://vercel.com/support)
- **Netlify**: [netlify.com/support](https://netlify.com/support)
- **GitHub Pages**: [docs.github.com/pages](https://docs.github.com/pages)

---

## Quick Start Commands

```bash
# Development
npm install
npm run dev

# Production build
npm run build
npm run preview  # Preview production build locally

# Deployment
vercel          # Deploy to Vercel
netlify deploy  # Deploy to Netlify
npm run deploy  # Deploy to GitHub Pages (after setup)
```

---

**Ready to deploy!** Choose your preferred platform and follow the steps above.
