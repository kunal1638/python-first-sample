# SciTech by Informosio

A modern, responsive Science and Technology news website built with Next.js, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Modern Design**: Clean, professional interface with gradient accents and smooth transitions
- **Responsive Layout**: Fully responsive design that works on all devices
- **Category System**: Organized content across 5 main categories:
  - AI & Machine Learning
  - Space & Astronomy
  - Physics
  - Biology
  - Technology News
- **Article Pages**: Beautiful article layouts with featured images and author information
- **Search Functionality**: Search across all articles by title, content, or category
- **Newsletter Subscription**: Email subscription form for weekly updates
- **SEO Optimized**: Proper meta tags and semantic HTML structure

## 📁 Project Structure

```
scitech-informosio/
├── app/
│   ├── about/              # About page
│   ├── article/[slug]/     # Individual article pages
│   ├── articles/           # All articles listing
│   ├── categories/         # Categories overview
│   ├── category/[slug]/    # Category-specific articles
│   ├── search/             # Search functionality
│   ├── layout.tsx          # Root layout with header/footer
│   ├── page.tsx            # Homepage
│   └── globals.css         # Global styles
├── components/
│   ├── ArticleCard.tsx     # Article card component
│   ├── Footer.tsx          # Site footer
│   ├── Header.tsx          # Site header with navigation
│   └── Newsletter.tsx      # Newsletter subscription form
├── lib/
│   └── articles.ts         # Article data and helper functions
└── public/                 # Static assets
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd scitech-informosio
```

2. Install dependencies (already done):
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## 🎨 Customization

### Adding New Articles

Edit `/lib/articles.ts` and add new article objects to the `articles` array:

```typescript
{
  id: 'unique-id',
  title: 'Your Article Title',
  excerpt: 'Brief description...',
  content: 'Full article content...',
  category: 'Category Name',
  categorySlug: 'category-slug',
  date: 'Oct 28, 2025',
  readTime: '5 min read',
  slug: 'article-url-slug',
  image: 'https://example.com/image.jpg',
  author: 'Author Name',
  authorBio: 'Author bio...',
}
```

### Changing Colors

The site uses Tailwind CSS. Main color scheme:
- Primary: Blue (blue-600)
- Secondary: Purple (purple-600)
- Accent colors for categories (defined in category pages)

### Updating Categories

Categories are defined in:
- `/components/Header.tsx` (navigation)
- `/components/Footer.tsx` (footer links)
- `/app/category/[slug]/page.tsx` (category definitions)

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import the repository in Vercel
3. Vercel will automatically detect Next.js and deploy

### Deploy to Other Platforms

The site can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## 📝 Content Management

Currently, articles are stored in `/lib/articles.ts`. For a production site, consider integrating:
- **Headless CMS**: Contentful, Sanity, Strapi
- **Database**: PostgreSQL, MongoDB
- **Static CMS**: Markdown files with frontmatter

## 🔧 Technologies Used

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Fonts**: Inter (Google Fonts)
- **Images**: Next.js Image Optimization
- **Deployment**: Vercel-ready

## 📱 Pages

- `/` - Homepage with featured article and latest posts
- `/articles` - All articles listing
- `/categories` - Categories overview
- `/category/[slug]` - Category-specific articles
- `/article/[slug]` - Individual article page
- `/search` - Search functionality
- `/about` - About page

## 🎯 Future Enhancements

- Add comments system
- Implement user authentication
- Add bookmarking functionality
- Create admin dashboard for content management
- Add RSS feed
- Implement analytics
- Add social sharing with Open Graph tags
- Create mobile app version

## 📄 License

This project is created for Informosio. All rights reserved.

## 🤝 Contributing

For contributions or suggestions, please contact the Informosio team.

---

Built with ❤️ for science and technology enthusiasts
