# VMOTA Museum Website Redesign

A modern, responsive website for the Visions Museum of Textile Art (VMOTA) built with Next.js, TypeScript, and Tailwind CSS.

## 🎨 Features

- **Modern Design**: Clean, museum-quality aesthetic that lets the artwork shine
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **Performance Focused**: Fast loading times with image optimization and lazy loading
- **Accessibility**: WCAG compliant with keyboard navigation and screen reader support
- **Interactive Elements**: Smooth animations and transitions using Framer Motion
- **SEO Optimized**: Meta tags, structured data, and semantic HTML

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
cd vmota-redesign
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
vmota-redesign/
├── src/
│   ├── app/                    # Next.js app router pages
│   │   ├── page.tsx            # Homepage
│   │   ├── exhibitions/        # Exhibition pages
│   │   ├── visit/              # Visit information
│   │   ├── membership/         # Membership page
│   │   └── layout.tsx          # Root layout
│   ├── components/             # React components
│   │   ├── ui/                 # Reusable UI components
│   │   ├── layout/             # Layout components
│   │   ├── home/               # Homepage sections
│   │   └── exhibition/         # Exhibition components
│   ├── lib/                    # Utilities and constants
│   │   ├── constants.ts        # Site configuration
│   │   ├── types.ts           # TypeScript types
│   │   └── placeholder-image.tsx
│   └── styles/                 # Global styles
│       └── globals.css         # Tailwind CSS and custom styles
├── public/                     # Static assets
│   └── images/                 # Image assets
├── next.config.js              # Next.js configuration
├── tailwind.config.js          # Tailwind CSS configuration
├── tsconfig.json              # TypeScript configuration
└── package.json               # Project dependencies
```

## 🎯 Key Pages

### Homepage (`/`)
- Hero section with current exhibition
- Visit information module
- Current exhibitions grid
- Featured programs and events
- Newsletter signup

### Exhibitions (`/exhibitions`)
- Filterable exhibition archive
- Category tabs (Current, Upcoming, Past)
- Search functionality
- Individual exhibition detail pages

### Visit (`/visit`)
- Hours and admission
- Directions and parking
- Accessibility information
- Museum amenities

### Membership (`/membership`)
- Membership levels and benefits
- Online signup form
- Gift membership options

## 🛠️ Technology Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **UI Components**: Custom component library

## 🎨 Design System

### Colors
- Primary Blue: `#0066CC`
- Secondary Orange: `#FF6B35`
- Gray Scale: Multiple shades for hierarchy
- Background: `#FAFAFA`

### Typography
- Headings: Crimson Text (serif)
- Body: Montserrat (sans-serif)
- Sizes: Responsive scale from mobile to desktop

### Components
- **Button**: Primary, secondary, donate, and ghost variants
- **Card**: Exhibition, event, news, and artist variants
- **Hero**: Full, large, medium, and small heights
- **Navigation**: Responsive with dropdown menus
- **Footer**: Multi-column with newsletter signup

## 📱 Responsive Design

- **Mobile First**: Optimized for mobile devices
- **Breakpoints**:
  - Mobile: < 768px
  - Tablet: 768px - 1024px
  - Desktop: > 1024px
- **Touch Friendly**: Large tap targets and swipe gestures
- **Performance**: Lazy loading and image optimization

## ♿ Accessibility

- **WCAG 2.1 AA Compliant**
- **Keyboard Navigation**: Full site navigable via keyboard
- **Screen Readers**: Proper ARIA labels and semantic HTML
- **Color Contrast**: Meets minimum contrast ratios
- **Focus Indicators**: Clear focus states for all interactive elements

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Import project to Vercel
3. Configure environment variables
4. Deploy

### Deploy to Other Platforms

The built files in `.next/` can be deployed to any Node.js hosting platform.

### Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_SITE_URL=https://vmota.org
NEXT_PUBLIC_GA_ID=your-google-analytics-id
```

## 🔧 Configuration

### Next.js Configuration
Edit `next.config.js` for:
- Image optimization settings
- Redirects and rewrites
- Environment variables

### Tailwind Configuration
Edit `tailwind.config.js` for:
- Custom colors
- Font families
- Animation settings
- Responsive breakpoints

## 📈 Performance Optimization

- **Image Optimization**: Automatic WebP/AVIF conversion
- **Code Splitting**: Automatic route-based splitting
- **Lazy Loading**: Images and components load on demand
- **Caching**: Static assets cached for optimal performance
- **Minification**: CSS and JS automatically minified

## 🧪 Testing

```bash
# Type checking
npm run type-check

# Linting
npm run lint

# Build test
npm run build
```

## 📝 Content Management

Currently using static content. Ready for integration with:
- Headless CMS (Strapi, Contentful)
- API endpoints
- Database connection

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

© 2024 Visions Museum of Textile Art. All rights reserved.

## 📞 Support

For questions or support:
- Email: info@vmota.org
- Phone: (619) 546-4872

---

Built with ❤️ for VMOTA in San Diego