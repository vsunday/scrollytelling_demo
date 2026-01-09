# Scrollytelling Presentation

An interactive scrolling presentation framework for creating engaging narrative experiences, built with Next.js, TypeScript, and Framer Motion.

## Features

- 🎨 **Smooth Scroll Animations** - Powered by Framer Motion
- 🎭 **Reusable Components** - Pre-built components for common scrollytelling patterns
- 📱 **Responsive Design** - Works beautifully on all device sizes
- ⚡ **Performance Optimized** - Hardware-accelerated animations, 75% smaller bundle
- 🎯 **TypeScript** - Full type safety throughout the project
- 🎪 **Multiple Examples** - Simple and advanced demo pages included
- ✅ **SSR Compatible** - Full Next.js App Router support

## Quick Start

### Prerequisites

- Node.js 18+
- npm, yarn, or pnpm

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack

- **[Next.js 15](https://nextjs.org/)** - React framework with App Router
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe JavaScript
- **[Framer Motion](https://www.framer.com/motion/)** - Production-ready animation library
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run type-check` | Check TypeScript types |

## Project Structure

```
scrollytelling-presentation/
├── src/
│   ├── app/              # Next.js pages
│   ├── components/       # Reusable scrollytelling components
│   └── lib/              # Utilities (env manager, etc.)
├── code_doc/             # Documentation
│   ├── doc/             # Technical documentation
│   └── change_log/      # Session change logs
├── log/                  # Application logs
├── public/               # Static assets
└── Configuration files...
```

## Quick Example

```tsx
"use client";

import { TextReveal, FadeInSection, ScrollProgressBar } from "@/components";

export default function YourPage() {
  return (
    <div>
      <ScrollProgressBar />

      <TextReveal delay={0}>
        <h1>Your Story Begins</h1>
      </TextReveal>

      <FadeInSection delay={0.2}>
        <p>Scroll to explore...</p>
      </FadeInSection>
    </div>
  );
}
```

## Documentation

For detailed documentation, see the [`code_doc/doc/`](./code_doc/doc/) directory:

- **[Project Overview](./code_doc/doc/project-overview.md)** - High-level project description
- **[Installation Guide](./code_doc/doc/installation.md)** - Detailed setup instructions
- **[Development Guide](./code_doc/doc/development-guide.md)** - Development tips and best practices
- **[Architecture](./code_doc/doc/architecture.md)** - Technical details and structure
- **[Components API](./code_doc/doc/components-api.md)** - Complete component reference
- **[Framer Motion Investigation](./code_doc/doc/framer-motion-investigation.md)** - Why we chose Framer Motion

## Demo Pages

- **Home** (`/`) - Landing page with navigation
- **Simple Demo** (`/demo`) - Multi-section narrative about AI/transformers
- **Advanced Demo** (`/advanced`) - Complex scroll-driven animations

## Key Components

- **TextReveal** - Animate text with opacity and upward motion
- **FadeInSection** - Simple fade-in effect on scroll
- **PinSection** - Semantic section markers
- **StickyContent** - Sticky positioning helper
- **ScrollProgressBar** - Visual scroll progress indicator

See [Components API documentation](./code_doc/doc/components-api.md) for detailed usage.

## Advanced Usage

### Custom Scroll Animations

```tsx
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

function CustomAnimation() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref });

  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1.2]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);

  return (
    <div ref={ref}>
      <motion.div style={{ scale, opacity }}>
        Scroll-driven content
      </motion.div>
    </div>
  );
}
```

### Viewport Triggers

```tsx
<motion.div
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.5 }}
  transition={{ duration: 0.8 }}
>
  Content
</motion.div>
```

## Deployment

Deploy to any platform that supports Next.js:

- **Vercel** (recommended) - One-click deployment
- **Netlify** - Supports Next.js
- **AWS Amplify** - Full AWS integration
- **Docker** - Containerized deployment

```bash
npm run build
npm run start
```

## Performance

- **Bundle Size:** ~50KB for animation library (75% smaller than previous solution)
- **SSR Support:** Full server-side rendering
- **Hardware Acceleration:** GPU-accelerated animations
- **Tree Shaking:** Automatic code splitting with Framer Motion

## Migration Notes

This project was migrated from @bsmnt/scrollytelling to Framer Motion in January 2026. See [migration changelog](./code_doc/change_log/2026-01-09-framer-motion-migration.md) for details.

**Benefits:**
- ✅ Fixed SSR/build issues
- ✅ 75% smaller bundle size
- ✅ Better performance
- ✅ Simpler API
- ✅ Active maintenance

## Learn More

- [Framer Motion Documentation](https://www.framer.com/motion/)
- [Motion Documentation](https://motion.dev/) - Newer, optimized API
- [Next.js Documentation](https://nextjs.org/docs)
- [Scroll Animations Guide](https://motion.dev/docs/react-scroll-animations)

## Design Philosophy

This framework is designed for creating engaging, scroll-driven narrative experiences similar to modern data journalism and interactive storytelling found across the web.

## Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- iOS Safari (latest 2 versions)

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
