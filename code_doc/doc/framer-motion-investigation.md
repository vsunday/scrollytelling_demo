# Framer Motion Investigation for Scrollytelling

**Date:** 2026-01-09
**Purpose:** Evaluate Framer Motion as an alternative to @bsmnt/scrollytelling for scroll-driven narrative animations

## Executive Summary

**Recommendation:** ✅ **YES - Framer Motion is highly suitable** for scrollytelling purposes and would be an excellent replacement for @bsmnt/scrollytelling.

### Key Advantages:
- ✅ **Full SSR/Next.js support** - Officially supports Next.js with App Router
- ✅ **Better maintained** - Production-ready library backed by Framer
- ✅ **More flexible** - Lower-level hooks for custom scroll animations
- ✅ **Better performance** - Hardware-accelerated animations
- ✅ **Simpler API** - More intuitive scroll animation hooks
- ✅ **Rich documentation** - Extensive examples and community support

---

## Library Overview

### Framer Motion
- **Library ID:** `/grx7/framer-motion`
- **Description:** Production-ready animation library for React with declarative API
- **Code Snippets Available:** 327
- **Source Reputation:** Medium
- **Benchmark Score:** 52.1
- **Latest on npm:** framer-motion@^11.x

### Motion (by Framer Motion creators)
- **Library ID:** `/websites/motion-dev-docs`
- **Description:** Smaller, faster animation library by the creators of Framer Motion
- **Code Snippets Available:** 1,486
- **Source Reputation:** High
- **Benchmark Score:** 85.5
- **Note:** "Motion" is the newer, optimized version

---

## Scrollytelling Capabilities

### 1. Scroll Progress Tracking
Framer Motion provides `useScroll()` hook for tracking scroll position:

```typescript
import { useScroll } from "framer-motion"

function Component() {
  const { scrollYProgress } = useScroll() // Returns 0-1 value

  return (
    <motion.div style={{ scaleX: scrollYProgress }} />
  )
}
```

### 2. Scroll-Triggered Animations
Use `whileInView` for viewport-based triggers:

```typescript
<motion.div
  initial={{ opacity: 0, y: 100 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.5 }}
/>
```

### 3. Smooth Scroll Animations
Apply spring physics for smooth transitions:

```typescript
const { scrollYProgress } = useScroll()
const scaleX = useSpring(scrollYProgress, {
  stiffness: 100,
  damping: 30,
  restDelta: 0.001
})

return <motion.div style={{ scaleX }} />
```

### 4. Transform Scroll Values
Map scroll progress to custom values:

```typescript
const backgroundColor = useTransform(
  scrollYProgress,
  [0, 0.5, 1],
  ["#f00", "#0f0", "#00f"]
)

return <motion.div style={{ backgroundColor }} />
```

### 5. Custom Scroll Containers
Support for scrollable containers (not just window):

```typescript
function Component() {
  const scrollRef = useRef(null)

  return (
    <div ref={scrollRef} style={{ overflow: "scroll" }}>
      <motion.div
        whileInView={{ opacity: 1 }}
        viewport={{ root: scrollRef }}
      />
    </div>
  )
}
```

### 6. Scroll Direction Detection

```typescript
const { scrollY } = useScroll()
const [scrollDirection, setScrollDirection] = useState("down")

useMotionValueEvent(scrollY, "change", (current) => {
  const diff = current - scrollY.getPrevious()
  setScrollDirection(diff > 0 ? "down" : "up")
})
```

---

## Next.js & SSR Compatibility

### ✅ Full Next.js Support

**Official Statement from Motion Documentation:**
> "Motion is designed to work seamlessly with the Next.js framework, supporting both the Page and App Routers."

**SSR Compatibility:**
> "Motion components are fully compatible with server-side rendering (SSR), ensuring that the initial state of the component is accurately reflected in the server-generated output."

### Integration Options

#### Option 1: Client Component (Recommended)
```typescript
"use client"

import { motion } from "framer-motion"

export function ScrollAnimation() {
  return <motion.div>...</motion.div>
}
```

#### Option 2: Reduced Bundle Size
```typescript
// Use motion/react-client to reduce client-side JS
import { motion } from "motion/react-client"
```

#### Option 3: LazyMotion for Code Splitting
```typescript
import { LazyMotion, domAnimation } from "framer-motion"

function App() {
  return (
    <LazyMotion features={domAnimation}>
      {/* Motion components */}
    </LazyMotion>
  )
}
```

### Async Feature Loading
For faster hydration:
```typescript
import { LazyMotion } from "framer-motion"

const loadFeatures = () =>
  import("./features.js").then(res => res.default)

function App() {
  return (
    <LazyMotion features={loadFeatures}>
      {/* Motion components */}
    </LazyMotion>
  )
}
```

---

## Comparison: @bsmnt/scrollytelling vs Framer Motion

| Feature | @bsmnt/scrollytelling | Framer Motion |
|---------|----------------------|---------------|
| **SSR/Next.js Support** | ❌ Fails during build | ✅ Full support |
| **Documentation** | ⚠️ Limited | ✅ Extensive |
| **Maintenance** | ⚠️ v0.3.3 (outdated) | ✅ Active (v11.x) |
| **Bundle Size** | Medium | Medium (with LazyMotion: Small) |
| **Scroll Progress** | ✅ Built-in | ✅ `useScroll()` |
| **Viewport Triggers** | ✅ Waypoints | ✅ `whileInView` |
| **Custom Containers** | ✅ Supported | ✅ `viewport.root` |
| **Spring Physics** | ✅ GSAP-based | ✅ Native springs |
| **API Complexity** | Medium | Low (more intuitive) |
| **TypeScript** | ✅ Supported | ✅ First-class |
| **Community** | Small | Large |
| **Performance** | Good (GSAP) | Excellent (hardware-accelerated) |

---

## Migration Path

### Current Issues with @bsmnt/scrollytelling
1. **Build Failures:** "React.Children.only expected to receive a single React element child"
2. **SSR Incompatibility:** Components fail during pre-rendering
3. **Limited Maintenance:** v0.3.3 (last updated 2023)
4. **Workarounds Required:** Need dynamic imports with `ssr: false`

### Benefits of Migration to Framer Motion
1. **No Build Issues:** Works out-of-the-box with Next.js 15
2. **Better Performance:** Hardware-accelerated animations
3. **More Control:** Lower-level hooks for custom behaviors
4. **Future-Proof:** Actively maintained by Framer team
5. **Better DX:** More intuitive API, better TypeScript support

---

## Implementation Plan

### Phase 1: Setup (Est. 15 minutes)
1. Install Framer Motion: `npm install framer-motion`
2. Remove @bsmnt/scrollytelling and gsap dependencies
3. Update package.json

### Phase 2: Component Migration (Est. 30-45 minutes)

#### 2.1 ScrollytellingRoot → Custom Provider (Optional)
```typescript
// New: src/components/ScrollProvider.tsx
"use client"

import { ReactNode } from "react"

interface ScrollProviderProps {
  children: ReactNode
}

export function ScrollProvider({ children }: ScrollProviderProps) {
  return <>{children}</>
}
```

#### 2.2 TextReveal Component
```typescript
"use client"

import { motion } from "framer-motion"
import { ReactNode } from "react"

interface TextRevealProps {
  children: ReactNode
  className?: string
  delay?: number
}

export function TextReveal({ children, className = "", delay = 0 }: TextRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
```

#### 2.3 FadeInSection Component
```typescript
"use client"

import { motion } from "framer-motion"
import { ReactNode } from "react"

interface FadeInSectionProps {
  children: ReactNode
  className?: string
  delay?: number
}

export function FadeInSection({
  children,
  className = "",
  delay = 0
}: FadeInSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ duration: 0.6, delay, ease: "easeInOut" }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
```

#### 2.4 StickyContent Component
```typescript
"use client"

import { ReactNode } from "react"

interface StickyContentProps {
  children: ReactNode
  className?: string
}

export function StickyContent({ children, className = "" }: StickyContentProps) {
  return (
    <div className={`sticky top-0 min-h-screen flex items-center justify-center ${className}`}>
      {children}
    </div>
  )
}
```

#### 2.5 PinSection Component (Optional)
```typescript
"use client"

import { ReactNode } from "react"

interface PinSectionProps {
  children: ReactNode
  className?: string
  id?: string
}

export function PinSection({ children, className = "", id }: PinSectionProps) {
  return (
    <section id={id} className={`scroll-section ${className}`}>
      {children}
    </section>
  )
}
```

### Phase 3: Advanced Features (Est. 30 minutes)

#### 3.1 Scroll Progress Bar
```typescript
"use client"

import { motion, useScroll, useSpring } from "framer-motion"

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-blue-600 origin-left z-50"
      style={{ scaleX }}
    />
  )
}
```

#### 3.2 Advanced Page with Refs (for /advanced route)
```typescript
"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

export default function AdvancedPage() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 2, 0.5])
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360])
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1, 0.3])

  return (
    <div ref={containerRef} className="relative">
      <div className="sticky top-0 h-screen flex items-center justify-center">
        <motion.div
          style={{ scale, rotate, opacity }}
          className="w-64 h-64 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full"
        />
      </div>
      <div className="h-[300vh]" />
    </div>
  )
}
```

### Phase 4: Page Updates (Est. 30 minutes)
1. Update `/demo` page to use new components
2. Update `/advanced` page with new animation approach
3. Remove all `export const dynamic = 'force-dynamic'` exports
4. Remove dynamic imports
5. Test SSR/build process

### Phase 5: Testing & Optimization (Est. 20 minutes)
1. Run `npm run build` to verify SSR works
2. Test all pages in production mode
3. Optimize bundle size with LazyMotion if needed
4. Performance testing with Chrome DevTools

---

## Code Size Comparison

### Current (with @bsmnt/scrollytelling)
```json
{
  "@bsmnt/scrollytelling": "^0.3.3",  // ~50KB
  "gsap": "^3.12.5"                    // ~150KB
}
// Total: ~200KB
```

### Proposed (with Framer Motion)
```json
{
  "framer-motion": "^11.x"             // ~50KB (with tree-shaking)
}
// Total: ~50KB (75% reduction)
```

---

## Risk Assessment

### Low Risk Migration
- ✅ Similar API concepts (viewport triggers, scroll progress)
- ✅ Better documentation and community support
- ✅ Proven production use (powers Framer.com and many sites)
- ✅ Gradual migration possible (can coexist temporarily)
- ✅ TypeScript support eliminates many runtime errors

### Potential Challenges
- ⚠️ Different animation timing/easing might require tweaking
- ⚠️ Need to manually recreate timeline-based animations (start/end values)
- ⚠️ GSAP's timeline features not directly available

### Mitigation
- Use `useTransform` to recreate timeline-based animations
- Map old `start`/`end` values (0-100) to scroll progress (0-1)
- Test thoroughly in development mode first

---

## Recommended Next Steps

1. **Immediate:** Install framer-motion and test basic scroll animation
2. **Phase 1:** Migrate TextReveal and FadeInSection components
3. **Phase 2:** Update demo page with new components
4. **Phase 3:** Migrate advanced page with useScroll hooks
5. **Phase 4:** Remove @bsmnt/scrollytelling dependencies
6. **Phase 5:** Production testing and optimization

---

## Additional Resources

### Documentation
- [Framer Motion Docs](https://www.framer.com/motion/)
- [Motion Docs (new)](https://motion.dev/)
- [Scroll Animations Guide](https://motion.dev/docs/react-scroll-animations)
- [Next.js Integration](https://motion.dev/docs/react-installation)

### Examples
- [Framer Motion Cheatsheet](https://github.com/richawo/framer-motion-cheatsheet)
- [Motion Primitives](https://motion-primitives.com/)

---

## Conclusion

Framer Motion is **highly recommended** as a replacement for @bsmnt/scrollytelling. It offers:

1. ✅ Full Next.js/SSR support (solves current build issues)
2. ✅ Better performance and smaller bundle size
3. ✅ More intuitive API with better documentation
4. ✅ Active maintenance and large community
5. ✅ All necessary features for scrollytelling

The migration should take approximately **2-3 hours** total and will result in a more maintainable, performant, and future-proof codebase.
