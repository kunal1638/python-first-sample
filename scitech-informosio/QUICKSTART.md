# 🚀 Quick Start Guide

Get your SciTech website running in 5 minutes!

## Step 1: Navigate to Project
```bash
cd /vercel/sandbox/scitech-informosio
```

## Step 2: Start Development Server
```bash
npm run dev
```

The site will be available at: **http://localhost:3000**

## Step 3: Explore the Site

Visit these pages:
- **Homepage**: http://localhost:3000
- **All Articles**: http://localhost:3000/articles
- **Categories**: http://localhost:3000/categories
- **AI Category**: http://localhost:3000/category/ai-ml
- **Sample Article**: http://localhost:3000/article/future-quantum-computing
- **Search**: http://localhost:3000/search
- **About**: http://localhost:3000/about

## Step 4: Customize Content

### Add Your Own Articles
Edit: `/lib/articles.ts`

```typescript
export const articles: Article[] = [
  {
    id: '7',
    title: 'Your New Article Title',
    excerpt: 'Brief description of your article...',
    content: 'Full article content goes here...',
    category: 'AI & Machine Learning',
    categorySlug: 'ai-ml',
    date: 'Nov 1, 2025',
    readTime: '5 min read',
    slug: 'your-article-slug',
    image: 'https://your-image-url.com/image.jpg',
    author: 'Your Name',
    authorBio: 'Your bio...',
  },
  // ... existing articles
];
```

### Update Site Branding
Edit: `/app/layout.tsx`

```typescript
export const metadata: Metadata = {
  title: "Your Custom Title",
  description: "Your custom description",
};
```

### Change Logo Text
Edit: `/components/Header.tsx` (line ~20)

```typescript
<span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
  YourBrand
</span>
```

## Step 5: Build for Production

```bash
npm run build
```

This creates an optimized production build in `.next` folder.

## Step 6: Deploy

### Option A: Deploy to Vercel (Easiest)
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

### Option B: Manual Deployment
1. Push code to GitHub
2. Connect repository to Vercel/Netlify
3. Deploy automatically

See **DEPLOYMENT.md** for detailed instructions.

## 📁 Key Files to Know

| File | Purpose |
|------|---------|
| `/lib/articles.ts` | All article content and data |
| `/app/page.tsx` | Homepage |
| `/components/Header.tsx` | Site header and navigation |
| `/components/Footer.tsx` | Site footer |
| `/app/globals.css` | Global styles (DO NOT MODIFY) |
| `/next.config.ts` | Next.js configuration |

## 🎨 Quick Customizations

### Change Primary Color
Find and replace in all files:
- `blue-600` → `your-color-600`
- `blue-500` → `your-color-500`

### Add Social Media Links
Edit: `/components/Footer.tsx` (lines ~30-50)

### Update Newsletter Form
Edit: `/components/Newsletter.tsx`

### Modify Categories
Edit category list in:
- `/components/Header.tsx`
- `/components/Footer.tsx`
- `/app/category/[slug]/page.tsx`

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
npm run dev -- -p 3001
```

### Build Errors
```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

### Image Not Loading
- Check image URL is accessible
- Verify domain is in `next.config.ts` remotePatterns
- Use HTTPS URLs only

## 📚 Learn More

- **Next.js Docs**: https://nextjs.org/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **TypeScript**: https://www.typescriptlang.org/docs

## ✅ Checklist

- [ ] Site running on localhost:3000
- [ ] Explored all pages
- [ ] Updated article content
- [ ] Customized branding
- [ ] Changed colors (optional)
- [ ] Built successfully
- [ ] Ready to deploy

## 🎉 You're All Set!

Your SciTech website is ready to go. Start customizing and deploy when ready!

**Need Help?** Check README.md or DEPLOYMENT.md for more details.
