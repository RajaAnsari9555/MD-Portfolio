# 🚀 Deployment Guide

## Quick Deploy to Vercel (Recommended)

### Method 1: Using Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Navigate to your project
cd portfolio

# Login to Vercel
vercel login

# Deploy
vercel
```

### Method 2: Using Vercel Dashboard

1. Go to [vercel.com](https://vercel.com)
2. Click "Add New Project"
3. Import your GitHub repository
4. Click "Deploy"

That's it! Your portfolio will be live in ~2 minutes.

## Alternative: Deploy to Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Build and deploy
npm run build
netlify deploy --prod
```

## Alternative: Deploy to Railway

1. Go to [railway.app](https://railway.app)
2. Click "New Project"
3. Select "Deploy from GitHub"
4. Connect your repository
5. Railway will auto-detect Next.js and deploy

## Environment Variables

No environment variables needed for basic deployment!

If you add:
- Database connections
- API keys
- Authentication secrets

Add them in your hosting platform's environment variables section.

## Build Commands

```bash
# Development
npm run dev

# Production build
npm run build

# Start production server
npm start

# Type check
npm run lint
```

## Domain Setup

### Custom Domain on Vercel
1. Go to Project Settings → Domains
2. Add your domain
3. Update DNS records as instructed

### Custom Domain on Netlify
1. Go to Domain Settings
2. Add custom domain
3. Update DNS records

## Performance Tips

✅ **Already Optimized:**
- Server-side rendering
- Image optimization (use Next.js Image component)
- Code splitting
- Lazy loading

🎯 **Additional Optimizations:**
- Add `loading="lazy"` to images
- Use WebP format for images
- Enable caching headers
- Add meta tags for SEO

## SEO Setup

Add to `app/layout.tsx`:

```tsx
export const metadata = {
  title: 'Your Name - Full Stack Developer',
  description: 'Full Stack Developer specializing in MERN Stack with 2 years of experience',
  keywords: ['Full Stack Developer', 'MERN Stack', 'React', 'Node.js'],
  authors: [{ name: 'Your Name' }],
  openGraph: {
    title: 'Your Name - Full Stack Developer',
    description: 'Full Stack Developer specializing in MERN Stack',
    url: 'https://yoursite.com',
    siteName: 'Your Portfolio',
    images: [{ url: 'https://yoursite.com/og-image.png' }],
  },
}
```

## Analytics Setup (Optional)

### Google Analytics

```bash
npm install @next/third-parties
```

Add to `app/layout.tsx`:

```tsx
import { GoogleAnalytics } from '@next/third-parties/google'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <GoogleAnalytics gaId="G-XXXXXXXXXX" />
      </body>
    </html>
  )
}
```

## Troubleshooting

### Build Fails
```bash
# Clear cache and reinstall
rm -rf .next node_modules
npm install
npm run build
```

### Three.js Errors
- Ensure you're using `"use client"` directive
- Check browser compatibility (WebGL required)

### Slow Performance
- Reduce particle count in Three.js background
- Optimize images
- Enable caching

## Security Checklist

✅ No sensitive data in code
✅ Environment variables secured
✅ HTTPS enabled (automatic on Vercel/Netlify)
✅ CSP headers configured (optional)

## Post-Deployment

1. **Test on multiple devices**
   - Mobile
   - Tablet  
   - Desktop

2. **Test on multiple browsers**
   - Chrome
   - Firefox
   - Safari
   - Edge

3. **Check performance**
   - Use Lighthouse in Chrome DevTools
   - Aim for 90+ score

4. **Share your portfolio**
   - LinkedIn
   - GitHub README
   - Resume
   - Job applications

## Monitoring (Optional)

### Vercel Analytics
Automatically included - check your dashboard

### Uptime Monitoring
- [UptimeRobot](https://uptimerobot.com) (Free)
- [Better Uptime](https://betteruptime.com) (Free tier)

Your portfolio is ready for the world! 🌍
