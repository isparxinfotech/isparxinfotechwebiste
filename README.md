# NexaTech Solutions - Modern IT Company Website

A stunning, premium IT company website built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion. Features a modern dark theme with glassmorphism effects, smooth animations, and responsive design.

## ✨ Features

- 🎨 **Premium Design**: Dark theme with vibrant gradients and glassmorphism effects
- ⚡ **High Performance**: Built with Next.js 14 App Router for optimal performance
- 📱 **Fully Responsive**: Mobile-first design that looks great on all devices
- 🎭 **Smooth Animations**: Powered by Framer Motion for delightful interactions
- 🎯 **SEO Optimized**: Built-in SEO best practices with Next.js metadata
- 🌐 **Modern Stack**: TypeScript, Tailwind CSS, and latest web technologies

## 📄 Pages

1. **Homepage** - Hero section, About, Clients, Solutions, Products, Team, FAQ
2. **About Us** - Company story, values, timeline, team culture
3. **Services** - Comprehensive service offerings with process workflow
4. **Products** - Featured products (NexaFlow & DataVault Pro) with detailed features
5. **Career** - Job openings, benefits, company culture
6. **Contact** - Contact form, office locations, contact information

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation Steps

1. **Extract and Navigate to Project**
```bash
cd it-company-website
```

2. **Install Dependencies**
```bash
npm install
```

3. **Run Development Server**
```bash
npm run dev
```

4. **Open in Browser**
Navigate to [http://localhost:3000](http://localhost:3000)

## 📦 Available Scripts

```bash
# Development
npm run dev          # Start development server

# Production
npm run build        # Build for production
npm run start        # Start production server

# Code Quality
npm run lint         # Run ESLint
```

## 🎨 Customization Guide

### 1. Update Company Information

**Logo & Brand Name**
- Edit `components/Navbar.tsx` and `components/Footer.tsx`
- Replace "NexaTech" with your company name
- Update logo in the navbar (currently shows "N")

**Company Details**
- Update contact information in `components/Footer.tsx`
- Modify address, email, phone in `app/contact/page.tsx`

### 2. Customize Colors

Edit `tailwind.config.js` to change the color scheme:

```javascript
colors: {
  primary: {
    // Add your brand colors here
    500: '#yourColor',
  },
}
```

Edit `app/globals.css` for gradient colors:
```css
:root {
  --gradient-1: linear-gradient(135deg, #yourColor1 0%, #yourColor2 100%);
  /* Add more gradients */
}
```

### 3. Update Content

**Homepage**
- Edit `app/page.tsx`
- Update stats, client logos, solutions, products, team, FAQ

**About Page**
- Edit `app/about/page.tsx`
- Update company story, values, milestones

**Services Page**
- Edit `app/services/page.tsx`
- Add/remove services, update process steps

**Products Page**
- Edit `app/products/page.tsx`
- Update product details, features, pricing

**Career Page**
- Edit `app/career/page.tsx`
- Update job openings, benefits, company culture

**Contact Page**
- Edit `app/contact/page.tsx`
- Update form fields, office locations

### 4. Add Real Images

Replace placeholder elements with actual images:

1. Add images to `public/` folder
2. Import and use Next.js Image component:

```tsx
import Image from 'next/image'

<Image 
  src="/your-image.jpg" 
  alt="Description"
  width={500}
  height={300}
/>
```

### 5. Update Fonts

Current fonts: Sora (display) and Inter (body)

To change fonts, edit `app/layout.tsx`:

```tsx
import { YourFont } from 'next/font/google'

const yourFont = YourFont({ 
  subsets: ['latin'],
  variable: '--font-your-font',
})
```

### 6. Configure SEO

Update metadata in each page:

```tsx
export const metadata: Metadata = {
  title: 'Your Page Title',
  description: 'Your page description',
}
```

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import project on [Vercel](https://vercel.com)
3. Deploy with one click

### Deploy to Netlify

1. Build the project: `npm run build`
2. Deploy the `.next` folder to Netlify

### Deploy to Other Platforms

Build command: `npm run build`
Output directory: `.next`
Install command: `npm install`

## 📁 Project Structure

```
it-company-website/
├── app/
│   ├── about/           # About page
│   ├── career/          # Career page
│   ├── contact/         # Contact page
│   ├── products/        # Products page
│   ├── services/        # Services page
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Homepage
│   └── globals.css      # Global styles
├── components/
│   ├── Navbar.tsx       # Navigation component
│   └── Footer.tsx       # Footer component
├── public/              # Static assets
├── package.json
├── tailwind.config.js   # Tailwind configuration
└── tsconfig.json        # TypeScript configuration
```

## 🎯 Key Components

### Navbar
- Sticky navigation with glassmorphism effect
- Mobile-responsive hamburger menu
- Smooth scroll animations

### Footer
- Company information
- Quick links
- Social media links
- Contact details

### Animations
- Framer Motion for smooth page transitions
- Scroll-triggered animations
- Hover effects and micro-interactions

## 🔧 Troubleshooting

**Build Errors**
- Make sure Node.js version is 18+
- Delete `node_modules` and `.next`, then reinstall: `npm install`

**Styling Issues**
- Run `npm run dev` to rebuild Tailwind classes
- Check browser console for errors

**Performance Issues**
- Optimize images using Next.js Image component
- Enable caching in production

## 📝 Additional Customization

### Add Blog Section
1. Create `app/blog/page.tsx`
2. Add blog route to navigation
3. Create blog post pages

### Add Client Testimonials
1. Update homepage with testimonial data
2. Add client logos and quotes

### Integrate CMS
- Connect to Contentful, Sanity, or Strapi
- Fetch content dynamically

### Add Analytics
```tsx
// In app/layout.tsx
import Script from 'next/script'

<Script src="https://www.googletagmanager.com/gtag/js?id=GA_ID" />
```

## 🤝 Support

For questions or support:
- Email: info@nexatech.com
- Documentation: Check this README
- Issues: Create an issue in your repository

## 📄 License

This project is open source and available under the MIT License.

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS
