# Project Structure Overview

## Complete Directory Structure

```
scrollytelling-presentation/
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── demo/
│   │   │   └── page.tsx             # Simple scrollytelling demo
│   │   ├── advanced/
│   │   │   └── page.tsx             # Advanced animations demo
│   │   ├── layout.tsx               # Root layout with fonts
│   │   ├── page.tsx                 # Landing page
│   │   └── globals.css              # Global styles + Tailwind
│   └── components/                   # Reusable components
│       ├── index.ts                 # Component exports
│       ├── ScrollytellingRoot.tsx   # Main wrapper (GSAP timeline)
│       ├── TextReveal.tsx           # Text reveal animation
│       ├── FadeInSection.tsx        # Fade-in animation
│       ├── PinSection.tsx           # Waypoint marker
│       └── StickyContent.tsx        # Sticky positioning helper
├── public/                           # Static assets
│   ├── robots.txt                   # SEO robots file
│   └── .gitkeep                     # Track empty directory
├── package.json                      # Dependencies
├── tsconfig.json                     # TypeScript config
├── next.config.ts                    # Next.js config
├── tailwind.config.ts                # Tailwind CSS config
├── postcss.config.mjs                # PostCSS config (Tailwind)
├── .eslintrc.json                    # ESLint config
├── .gitignore                        # Git ignore rules
├── .env.example                      # Environment variables template
├── README.md                         # Main documentation
├── SETUP.md                          # Setup guide
└── PROJECT_STRUCTURE.md              # This file
```

## File Descriptions

### Configuration Files

| File | Purpose |
|------|---------|
| `package.json` | Project dependencies and scripts |
| `tsconfig.json` | TypeScript compiler configuration |
| `next.config.ts` | Next.js framework configuration |
| `tailwind.config.ts` | Tailwind CSS customization |
| `postcss.config.mjs` | PostCSS plugins (Tailwind) |
| `.eslintrc.json` | Code linting rules |
| `.gitignore` | Files to exclude from Git |
| `.env.example` | Environment variables template |

### Source Files

#### App Directory (`src/app/`)

| File/Directory | Route | Description |
|----------------|-------|-------------|
| `page.tsx` | `/` | Landing page with navigation |
| `layout.tsx` | All routes | Root layout, fonts, metadata |
| `globals.css` | N/A | Global styles and Tailwind imports |
| `demo/page.tsx` | `/demo` | Simple scrollytelling narrative |
| `advanced/page.tsx` | `/advanced` | Complex animation showcase |

#### Components (`src/components/`)

| Component | Purpose | Key Props |
|-----------|---------|-----------|
| `ScrollytellingRoot` | Timeline setup | `start`, `end`, `scrub` |
| `TextReveal` | Text animation | `delay`, `className` |
| `FadeInSection` | Fade effect | `position`, `duration` |
| `PinSection` | Waypoint marker | `label`, `className` |
| `StickyContent` | Sticky wrapper | `className` |
| `index.ts` | Component exports | N/A |

## Technology Stack

### Core Dependencies

```json
{
  "@bsmnt/scrollytelling": "^3.8.2",  // Scrollytelling framework
  "gsap": "^3.12.5",                  // Animation engine
  "next": "15.1.4",                   // React framework
  "react": "^19.0.0",                 // UI library
  "react-dom": "^19.0.0"              // React DOM bindings
}
```

### Development Dependencies

```json
{
  "@types/node": "^22.10.5",          // Node.js types
  "@types/react": "^19.0.6",          // React types
  "@types/react-dom": "^19.0.2",      // React DOM types
  "autoprefixer": "^10.4.20",         // CSS vendor prefixes
  "eslint": "^9.18.0",                // Code linting
  "eslint-config-next": "15.1.4",     // Next.js ESLint config
  "postcss": "^8.4.49",               // CSS transformation
  "tailwindcss": "^3.4.17",           // Utility CSS framework
  "typescript": "^5.7.3"              // Type safety
}
```

## Key Features Implemented

### ✅ Scrollytelling Framework
- GSAP-based scroll animations
- Timeline coordination
- Scrubbed animations (scroll-position based)
- Waypoint system

### ✅ Component Library
- Reusable animation components
- TypeScript type safety
- Flexible prop system
- Documented with JSDoc comments

### ✅ Demo Pages
- Simple narrative example demonstrating AI concepts
- Advanced animation showcase with scroll-driven effects
- Responsive design
- Full accessibility support

### ✅ Development Setup
- Next.js 15 with App Router
- TypeScript strict mode
- ESLint configuration
- Tailwind CSS integration

### ✅ Documentation
- Comprehensive README
- Setup guide
- Component documentation
- Examples and patterns

## Architecture Decisions

### Why @bsmnt/scrollytelling?

1. **GSAP Integration**: Built on industry-standard GSAP
2. **React-First**: Designed specifically for React
3. **Component-Based**: Fits Next.js architecture
4. **Well-Maintained**: Active development and support
5. **Flexible**: Allows custom animations

### Why Next.js 15?

1. **App Router**: Modern routing system
2. **Server Components**: Performance optimization
3. **Built-in Optimization**: Image, font, script optimization
4. **TypeScript Support**: First-class TS integration
5. **Production Ready**: Battle-tested framework

### Why Tailwind CSS?

1. **Rapid Development**: Utility-first approach
2. **Consistency**: Design system built-in
3. **Responsive**: Mobile-first utilities
4. **Customizable**: Easy theming
5. **Small Bundle**: Purges unused styles

## Research & Inspiration

### Investigated Libraries

1. **Scrollama.js**
   - Lightweight IntersectionObserver-based
   - Good for simple scroll triggers
   - Not chosen: Less powerful than GSAP

2. **react-scrollama**
   - React wrapper for Scrollama
   - Simple API
   - Not chosen: SSR issues with Next.js, less animation control

3. **@bsmnt/scrollytelling** ✓ CHOSEN
   - GSAP-powered
   - React components
   - Timeline coordination
   - Production-ready

4. **GSAP ScrollTrigger**
   - Direct GSAP usage
   - Most powerful option
   - Not chosen: Lower-level, more complex setup

### Design Influences

This project adopts best practices from modern data journalism and interactive web storytelling, incorporating:
- Professional scrollytelling narrative techniques
- Data-driven visualization approaches
- Interactive long-form content patterns
- Accessible and responsive design principles

## Getting Started

### Quick Start Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Type checking
npm run type-check

# Lint code
npm run lint

# Build for production
npm run build

# Start production server
npm run start
```

### URLs

- Development: `http://localhost:3000`
- Home page: `/`
- Demo page: `/demo`
- Advanced page: `/advanced`

## Next Steps

### Suggested Enhancements

1. **Add More Components**
   - Parallax component
   - Image sequence canvas
   - Progress indicator

2. **Integrate Data Visualizations**
   - D3.js charts
   - Canvas animations
   - WebGL graphics

3. **Content Management**
   - Connect to CMS (Contentful, Sanity)
   - Markdown support
   - Dynamic content loading

4. **Performance**
   - Image optimization
   - Code splitting
   - Lazy loading

5. **Analytics**
   - Scroll depth tracking
   - Interaction events
   - Performance monitoring

## References

- [Next.js Documentation](https://nextjs.org/docs)
- [GSAP Documentation](https://greensock.com/docs/)
- [@bsmnt/scrollytelling](https://github.com/basementstudio/scrollytelling)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev/)

---

**Project Status**: ✅ Complete and ready for development

**Last Updated**: 2026-01-09
