# Deployment Guide for SciTech by Informosio

## 🚀 Quick Deploy to Vercel (Recommended)

Vercel is the easiest way to deploy your Next.js application and is created by the same team that built Next.js.

### Steps:

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: SciTech website"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings
   - Click "Deploy"

3. **Configure Custom Domain**
   - In Vercel dashboard, go to your project
   - Navigate to "Settings" → "Domains"
   - Add your subdomain (e.g., `scitech.informosio.com`)
   - Follow DNS configuration instructions:
     - Add a CNAME record pointing to `cname.vercel-dns.com`
     - Or add A records as provided by Vercel

### Environment Variables (if needed in future)
In Vercel dashboard → Settings → Environment Variables, add:
- `NEXT_PUBLIC_API_URL` (if using external API)
- `DATABASE_URL` (if using database)
- etc.

---

## 🌐 Alternative Deployment Options

### Deploy to Netlify

1. **Build Settings**
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Install command: `npm install`

2. **Deploy**
   ```bash
   npm install -g netlify-cli
   netlify login
   netlify init
   netlify deploy --prod
   ```

3. **Custom Domain**
   - Go to Domain settings in Netlify
   - Add custom domain
   - Configure DNS with CNAME record

### Deploy to Railway

1. **Install Railway CLI**
   ```bash
   npm install -g @railway/cli
   ```

2. **Deploy**
   ```bash
   railway login
   railway init
   railway up
   ```

3. **Add Custom Domain**
   - In Railway dashboard, go to Settings
   - Add custom domain
   - Configure DNS

### Deploy to DigitalOcean App Platform

1. **Connect Repository**
   - Go to DigitalOcean App Platform
   - Create new app from GitHub

2. **Configure Build**
   - Build command: `npm run build`
   - Run command: `npm start`

3. **Add Domain**
   - In app settings, add custom domain
   - Update DNS records

---

## 🔧 DNS Configuration for Subdomain

To set up `scitech.informosio.com` subdomain:

### Option 1: CNAME Record (Recommended)
```
Type: CNAME
Name: scitech
Value: cname.vercel-dns.com (or your hosting provider's CNAME)
TTL: 3600
```

### Option 2: A Record
```
Type: A
Name: scitech
Value: [Your hosting provider's IP address]
TTL: 3600
```

---

## 📊 Post-Deployment Checklist

- [ ] Verify all pages load correctly
- [ ] Test navigation between pages
- [ ] Check mobile responsiveness
- [ ] Verify images load properly
- [ ] Test search functionality
- [ ] Check newsletter form
- [ ] Verify category filtering
- [ ] Test article pages
- [ ] Check SEO meta tags
- [ ] Set up analytics (Google Analytics, Plausible, etc.)
- [ ] Configure SSL certificate (usually automatic)
- [ ] Test performance with Lighthouse
- [ ] Set up monitoring (Sentry, LogRocket, etc.)

---

## 🔐 Security Considerations

1. **Environment Variables**: Never commit sensitive data
2. **HTTPS**: Ensure SSL is enabled (automatic on Vercel)
3. **Headers**: Consider adding security headers in `next.config.ts`
4. **Rate Limiting**: Implement for newsletter/contact forms
5. **Content Security Policy**: Add CSP headers if needed

---

## 📈 Performance Optimization

Already implemented:
- ✅ Next.js Image Optimization
- ✅ Static page generation where possible
- ✅ Tailwind CSS purging
- ✅ Code splitting

Consider adding:
- [ ] CDN for static assets
- [ ] Redis caching (if using dynamic data)
- [ ] Database connection pooling
- [ ] Image optimization service (Cloudinary, imgix)

---

## 🔄 Continuous Deployment

With Vercel/Netlify/Railway:
- Automatic deployments on `git push` to main branch
- Preview deployments for pull requests
- Rollback capability
- Environment-specific deployments

---

## 📞 Support

For deployment issues:
- Vercel: [vercel.com/support](https://vercel.com/support)
- Netlify: [netlify.com/support](https://netlify.com/support)
- Railway: [railway.app/help](https://railway.app/help)

---

## 🎉 You're Ready!

Your SciTech website is now ready to be deployed. Choose your preferred hosting platform and follow the steps above.

**Recommended**: Start with Vercel for the easiest deployment experience with Next.js.
