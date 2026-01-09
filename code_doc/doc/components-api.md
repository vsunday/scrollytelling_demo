# Components API Reference

This document provides a complete reference for all scrollytelling components built with Framer Motion.

## Core Components

### TextReveal

Provides a text reveal animation on scroll with upward motion and fade-in effect.

**Import:**
```typescript
import { TextReveal } from "@/components/TextReveal";
```

**Props:**
- `children: ReactNode` - Content to animate
- `className?: string` - Optional CSS classes (default: `""`)
- `delay?: number` - Animation delay in seconds (default: `0`)

**Example:**
```tsx
<TextReveal className="text-center" delay={0.2}>
  <h1>Welcome to Scrollytelling</h1>
  <p>Scroll down to explore</p>
</TextReveal>
```

**Animation Details:**
- Initial state: `opacity: 0, y: 50`
- Animated state: `opacity: 1, y: 0`
- Duration: 0.8s
- Easing: `easeOut`
- Viewport trigger: 30% visible, repeats on scroll

---

### FadeInSection

Simple fade-in animation triggered when the element enters the viewport.

**Import:**
```typescript
import { FadeInSection } from "@/components/FadeInSection";
```

**Props:**
- `children: ReactNode` - Content to animate
- `className?: string` - Optional CSS classes (default: `""`)
- `delay?: number` - Animation delay in seconds (default: `0`)

**Example:**
```tsx
<FadeInSection delay={0.1}>
  <div className="content">Content here</div>
</FadeInSection>
```

**Animation Details:**
- Initial state: `opacity: 0`
- Animated state: `opacity: 1`
- Duration: 0.6s
- Easing: `easeInOut`
- Viewport trigger: 30% visible, repeats on scroll

---

### PinSection

Creates a semantic section in the scroll narrative. Does not provide animations itself, but acts as a container.

**Import:**
```typescript
import { PinSection } from "@/components/PinSection";
```

**Props:**
- `children: ReactNode` - Content within the section
- `className?: string` - Optional CSS classes (default: `""`)
- `id?: string` - Optional section ID for navigation

**Example:**
```tsx
<PinSection id="intro" className="min-h-screen bg-blue-50">
  <h2>Introduction</h2>
  <p>Section content</p>
</PinSection>
```

**Notes:**
- Always includes `scroll-section` class
- Use for organizing content into logical scroll sections
- Can be used with anchor navigation

---

### StickyContent

Creates a container that sticks to the viewport while content scrolls.

**Import:**
```typescript
import { StickyContent } from "@/components/StickyContent";
```

**Props:**
- `children: ReactNode` - Content to make sticky
- `className?: string` - Optional CSS classes (default: `""`)

**Example:**
```tsx
<StickyContent>
  <div className="visualization">
    Sticky visualization content
  </div>
</StickyContent>
```

**CSS Classes Applied:**
- `sticky top-0 min-h-screen flex items-center justify-center`

**Notes:**
- Perfect for visualizations that should remain visible
- Content is centered by default
- Combine with animated children for scroll-driven effects

---

### ScrollProgressBar

Displays a fixed progress bar at the top of the page that fills as the user scrolls.

**Import:**
```typescript
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
```

**Props:**
None

**Example:**
```tsx
<ScrollProgressBar />
```

**Features:**
- Fixed position at top of page
- Gradient from blue to purple
- Spring physics for smooth animation
- Z-index of 50 (appears above most content)

**Customization:**
To customize, modify the component directly or create your own variant:
```tsx
<motion.div
  className="fixed top-0 left-0 right-0 h-1 bg-red-500 origin-left z-50"
  style={{ scaleX: useSpring(useScroll().scrollYProgress) }}
/>
```

---

## Advanced Patterns

### Using useScroll for Custom Animations

For more control, use Framer Motion's `useScroll` hook directly:

```tsx
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

function CustomScrollAnimation() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.2, 0.8]);

  return (
    <div ref={ref} className="h-screen">
      <motion.div style={{ opacity, scale }}>
        Scroll-driven animation
      </motion.div>
    </div>
  );
}
```

### Combining Multiple Animations

Stack animations for complex effects:

```tsx
<TextReveal>
  <FadeInSection delay={0.2}>
    <h1>Multiple Animations</h1>
  </FadeInSection>
</TextReveal>
```

### Viewport Configuration

All animated components support viewport configuration via Framer Motion:

```tsx
<motion.div
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  viewport={{
    once: true,      // Animate only once
    amount: 0.5,     // Trigger when 50% visible
    margin: "100px"  // Offset trigger point
  }}
/>
```

---

## Migration from @bsmnt/scrollytelling

If migrating from the old library:

### Old API (Removed)
```tsx
// ❌ Old @bsmnt/scrollytelling API
<ScrollytellingRoot start="top top" end="bottom bottom">
  <TextReveal start={0} end={10}>Content</TextReveal>
  <Scrollytelling.Animation
    tween={{
      target: ref,
      start: 0,
      end: 3,
      fromTo: [{ scale: 1 }, { scale: 2 }]
    }}
  />
</ScrollytellingRoot>
```

### New API (Current)
```tsx
// ✅ New Framer Motion API
<TextReveal delay={0}>Content</TextReveal>

const { scrollYProgress } = useScroll({ target: ref });
const scale = useTransform(scrollYProgress, [0, 0.3], [1, 2]);
<motion.div style={{ scale }} />
```

**Key Differences:**
- No `ScrollytellingRoot` wrapper needed
- Use `delay` instead of `start`/`end` timeline values
- Use `useScroll` + `useTransform` for scroll-driven values
- Better SSR support (no build errors)
- Simpler, more intuitive API

---

## Performance Tips

### 1. Use Hardware Acceleration
Framer Motion automatically uses GPU acceleration for:
- `transform` properties (scale, rotate, translate)
- `opacity`

Avoid animating:
- `width`, `height` (use `scale` instead)
- `top`, `left` (use `x`, `y` instead)

### 2. Optimize Viewport Triggers
```tsx
// Good: Animate once
<motion.div whileInView={{...}} viewport={{ once: true }} />

// Good: Higher threshold for better performance
<motion.div whileInView={{...}} viewport={{ amount: 0.8 }} />
```

### 3. Use LazyMotion for Code Splitting
```tsx
import { LazyMotion, domAnimation } from "framer-motion";

<LazyMotion features={domAnimation}>
  {/* Your components */}
</LazyMotion>
```

---

## TypeScript Support

All components are fully typed. Import types as needed:

```typescript
import type { ReactNode } from "react";
import type { Variants } from "framer-motion";

interface CustomProps {
  children: ReactNode;
  variants?: Variants;
}
```

---

## Browser Support

Framer Motion supports all modern browsers:
- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- iOS Safari (latest 2 versions)

Fallbacks:
- Animations gracefully degrade in older browsers
- Content remains accessible without JavaScript
