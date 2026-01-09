# Setup Guide

## Quick Start

Follow these steps to get the scrollytelling presentation up and running:

### 1. Install Dependencies

```bash
npm install
```

This will install:
- Next.js 15 (React framework)
- TypeScript (type safety)
- @bsmnt/scrollytelling (scrollytelling library)
- GSAP (animation library)
- Tailwind CSS (styling)

### 2. Run Development Server

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

### 3. Explore the Examples

- **Home Page** (`/`) - Landing page with navigation
- **Demo Page** (`/demo`) - Simple scrollytelling example demonstrating AI concepts
- **Advanced Page** (`/advanced`) - Complex scroll-driven animations

## Project Overview

### What's Included

✅ **Complete Next.js 15 Setup**
- App Router architecture
- TypeScript configuration
- ESLint setup

✅ **Scrollytelling Components**
- `ScrollytellingRoot` - Main wrapper
- `TextReveal` - Text animations
- `FadeInSection` - Fade effects
- `PinSection` - Waypoint markers
- `StickyContent` - Sticky positioning

✅ **Two Demo Pages**
- Simple scrollytelling narrative
- Advanced animation showcase

✅ **Styling Setup**
- Tailwind CSS configured
- Custom scrollytelling styles
- Responsive design

### Technology Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 15.1.4 | React framework |
| React | 19.0.0 | UI library |
| TypeScript | 5.7.3 | Type safety |
| @bsmnt/scrollytelling | 3.8.2 | Scrollytelling framework |
| GSAP | 3.12.5 | Animation engine |
| Tailwind CSS | 3.4.17 | Styling |

## Understanding the Architecture

### Component Structure

```
src/components/
├── ScrollytellingRoot.tsx    # Main timeline setup
├── TextReveal.tsx            # Animated text component
├── FadeInSection.tsx         # Fade animations
├── PinSection.tsx            # Waypoint markers
└── StickyContent.tsx         # Sticky positioning helper
```

### How It Works

1. **ScrollytellingRoot** wraps your entire scrollytelling experience
2. It creates a GSAP timeline linked to scroll position
3. Child **Animation** components add tweens to the timeline
4. **Waypoints** mark specific points in the scroll journey
5. Animations are "scrubbed" - tied directly to scroll position

### Key Concepts

**Scrubbing**: Animations are controlled by scroll position rather than time
**Timeline**: All animations are coordinated on a single GSAP timeline
**ScrollTrigger**: GSAP plugin that detects scroll position
**Waypoints**: Named markers in your scroll narrative

## Development Tips

### Creating New Pages

1. Create a new directory in `src/app/your-page/`
2. Add a `page.tsx` file
3. Mark it as `"use client"` for animations
4. Import and use scrollytelling components

### Adding Custom Animations

```tsx
import { Animation } from "@bsmnt/scrollytelling";
import { useRef } from "react";

const myRef = useRef<HTMLDivElement>(null);

<Animation
  tween={{
    target: myRef,
    fromTo: [
      { opacity: 0, x: -100 },
      { opacity: 1, x: 0, duration: 1 }
    ],
    position: 0
  }}
/>
<div ref={myRef}>Your content</div>
```

### Styling with Tailwind

All components support Tailwind classes via the `className` prop:

```tsx
<TextReveal className="text-4xl font-bold text-blue-600">
  Styled heading
</TextReveal>
```

## Common Issues & Solutions

### Issue: Animations not working

**Solution**: Make sure your page component is marked with `"use client"` at the top of the file.

```tsx
"use client";

export default function YourPage() {
  // ...
}
```

### Issue: TypeScript errors

**Solution**: Run type checking:

```bash
npm run type-check
```

### Issue: Hydration errors

**Solution**: The scrollytelling library is client-only. Ensure you're using `"use client"` directive.

### Issue: Animations too fast/slow

**Solution**: Adjust the `scrub` parameter in `ScrollytellingRoot`:

```tsx
<ScrollytellingRoot scrub={2}> {/* Higher = slower */}
```

## Performance Optimization

### Best Practices

1. **Optimize Images**: Use Next.js Image component
2. **Lazy Load**: Only render visible sections
3. **Reduce Animations on Mobile**: Use `useMediaQuery` to simplify on small screens
4. **Test on Devices**: Different devices have different scroll performance

### Monitoring Performance

```bash
npm run build
npm run start
```

Then use Chrome DevTools Lighthouse for performance audits.

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Deploy with one click

### Build for Production

```bash
npm run build
```

This creates an optimized production build in `.next/`.

### Environment Variables

Create `.env.local` for environment variables:

```env
NEXT_PUBLIC_API_URL=your-api-url
```

## Next Steps

### Enhance Your Project

1. **Add Data Visualizations**: Use D3.js or Chart.js
2. **Integrate with CMS**: Connect to Contentful, Sanity, etc.
3. **Add Interactions**: Click events, hover states, etc.
4. **Create Reusable Templates**: Build your own component library
5. **Add Analytics**: Track scroll depth and engagement

### Learning Resources

- [Framer Motion Documentation](https://www.framer.com/motion/)
- [Motion Documentation](https://motion.dev/)
- [Scroll Animations Guide](https://motion.dev/docs/react-scroll-animations)
- [Next.js Learn](https://nextjs.org/learn)

## Support

For issues or questions:
- Check the [README.md](./README.md) for detailed documentation
- Review the demo pages for examples
- Consult [GSAP documentation](https://greensock.com/docs/)
- Check [@bsmnt/scrollytelling GitHub](https://github.com/basementstudio/scrollytelling)

## License

MIT - Feel free to use this in your own projects!
