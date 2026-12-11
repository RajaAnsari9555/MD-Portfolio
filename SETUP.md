# Portfolio Setup Guide

## 🎨 Add Your Images

### Company Logos (Experience Section)
Place your company logos in `/public/` folder:
- `company-logo.png` - Your company logos

### Project Images  
Place your project screenshots in `/public/` folder:
- `project-1.png` - DigiGo Care
- `project-2.png` - SkillUp  
- `project-3.png` - Typeverse
- `project-4.png` - Real-Time Chat

## 📝 Update Your Information

### Contact Links
In `app/page.tsx`, update these lines (around line 320-340):

```tsx
<a href="mailto:your.email@example.com">  // ← Change to your email
<a href="https://linkedin.com/in/yourprofile">  // ← Change to your LinkedIn
<a href="https://github.com/yourusername">  // ← Change to your GitHub
```

### Experience Details
Currently showing:
- **DigiGo Plus Marketing Pvt Ltd** - Full Stack Developer (Present)
- **Omnexia Technology** - Team Lead (8 Months)

Update the description and tech stack as needed in the `ExperienceCard` components.

### Projects
Currently showing:
1. **DigiGo Care** - Healthcare SaaS
2. **SkillUp** - EdTech Platform
3. **Typeverse** - Typing Practice Platform
4. **Real-Time Chat** - Enterprise Chat System

## 🚀 Run Development Server

```bash
cd portfolio
npm run dev
```

Visit: **http://localhost:3000**

## ✨ Features

- ✅ **Three.js Background** - Animated particle starfield
- ✅ **Glassmorphism Design** - Modern glass effect UI
- ✅ **Smooth Animations** - Framer Motion scroll animations
- ✅ **Navbar** - Transparent navbar with blur effect
- ✅ **Sections**: Hero, About, Experience, Skills, Projects, Contact
- ✅ **Responsive Design** - Works on all devices
- ✅ **Dark Theme** - Professional dark gradient background

## 🎯 Sections Overview

1. **Hero** - Your name and tagline with CTA buttons
2. **About** - Background and career goals
3. **Experience** - Your work history with company logos
4. **Skills** - Technical skills organized by category
5. **Projects** - Featured projects with images
6. **Contact** - Social links and contact information

## 🛠️ Tech Stack

- Next.js 16 (App Router)
- Three.js (3D Background)
- Framer Motion (Animations)
- Tailwind CSS (Styling)
- TypeScript

## 📦 Deploy

Ready to deploy on:
- Vercel (Recommended)
- Netlify
- Railway
- Any Node.js hosting

```bash
npm run build
npm start
```

Your professional portfolio is ready! 🎉
