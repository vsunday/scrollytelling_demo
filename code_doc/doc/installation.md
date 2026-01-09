# Installation Instructions

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 18.x or later ([Download](https://nodejs.org/))
- **npm** 9.x or later (comes with Node.js)
- **Git** (optional, for version control)

Check your versions:

```bash
node --version  # Should be v18.0.0 or higher
npm --version   # Should be v9.0.0 or higher
```

## Step-by-Step Installation

### 1. Navigate to Project Directory

```bash
cd /app/web_app_test
```

### 2. Install Dependencies

Install all required packages:

```bash
npm install
```

This will install:
- **Next.js 15** - React framework
- **React 19** - UI library
- **TypeScript 5.7** - Type safety
- **@bsmnt/scrollytelling 3.8** - Scrollytelling framework
- **GSAP 3.12** - Animation engine
- **Tailwind CSS 3.4** - Styling framework
- And all their dependencies...

Installation should take 1-2 minutes depending on your internet connection.

### 3. Verify Installation

Check that everything was installed correctly:

```bash
npm list --depth=0
```

You should see all the packages listed in [package.json](./package.json).

### 4. Start Development Server

```bash
npm run dev
```

You should see output like:

```
▲ Next.js 15.1.4
- Local:        http://localhost:3000
- Network:      http://192.168.x.x:3000

✓ Ready in 2.5s
```

### 5. Open in Browser

Visit [http://localhost:3000](http://localhost:3000)

You should see the landing page with two buttons:
- "View Demo" - Simple scrollytelling example
- "Advanced Example" - Complex animations

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server (with hot reload) |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint to check code quality |
| `npm run type-check` | Check TypeScript types without building |

## Alternative Package Managers

### Using Yarn

```bash
# Install Yarn
npm install -g yarn

# Install dependencies
yarn install

# Run development server
yarn dev
```

### Using pnpm

```bash
# Install pnpm
npm install -g pnpm

# Install dependencies
pnpm install

# Run development server
pnpm dev
```

## Troubleshooting

### Issue: "Cannot find module 'next'"

**Solution**: Dependencies weren't installed. Run:

```bash
npm install
```

### Issue: Port 3000 already in use

**Solution**: Either stop the other process using port 3000, or specify a different port:

```bash
PORT=3001 npm run dev
```

### Issue: "Module not found: Can't resolve '@bsmnt/scrollytelling'"

**Solution**: The scrollytelling package wasn't installed. Run:

```bash
npm install @bsmnt/scrollytelling gsap
```

### Issue: TypeScript errors about missing types

**Solution**: Install type definitions:

```bash
npm install --save-dev @types/node @types/react @types/react-dom
```

### Issue: Tailwind CSS not working

**Solution**: Make sure Tailwind is properly configured:

1. Check that [tailwind.config.ts](./tailwind.config.ts) exists
2. Check that [postcss.config.mjs](./postcss.config.mjs) exists
3. Restart the development server

```bash
# Stop the server (Ctrl+C)
# Then restart
npm run dev
```

### Issue: Hot reload not working

**Solution**: Try clearing the Next.js cache:

```bash
rm -rf .next
npm run dev
```

## Environment Setup (Optional)

If you need environment variables:

1. Copy the example file:

```bash
cp .env.example .env.local
```

2. Edit `.env.local` with your values:

```bash
# Add your environment variables here
NEXT_PUBLIC_API_URL=https://your-api.com
```

3. Restart the development server

## Verifying the Setup

### Check 1: Home Page

Visit `http://localhost:3000` - You should see:
- Page title "Scrollytelling Presentation"
- Description text
- Two navigation buttons

### Check 2: Demo Page

Click "View Demo" or visit `http://localhost:3000/demo` - You should see:
- A hero section with "Generative AI" title
- Smooth scroll animations as you scroll down
- Multiple sections with fade-in effects
- Responsive design on mobile

### Check 3: Advanced Page

Click "Advanced Example" or visit `http://localhost:3000/advanced` - You should see:
- A sticky animated circle
- The circle scales and rotates as you scroll
- Text sections that appear as you scroll
- Dark theme

## Next Steps

Once installation is complete:

1. **Read the Documentation**
   - [README.md](./README.md) - Complete project documentation
   - [SETUP.md](./SETUP.md) - Development guide
   - [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) - Architecture overview

2. **Explore the Code**
   - Check out [src/app/demo/page.tsx](./src/app/demo/page.tsx) for a simple example
   - Look at [src/components/](./src/components/) for reusable components

3. **Customize**
   - Modify the demo pages
   - Create your own scrollytelling narrative
   - Add your own components

4. **Learn More**
   - [Next.js Documentation](https://nextjs.org/docs)
   - [GSAP ScrollTrigger](https://greensock.com/scrolltrigger/)
   - [@bsmnt/scrollytelling](https://github.com/basementstudio/scrollytelling)

## Getting Help

If you encounter issues:

1. Check this troubleshooting section
2. Review the [README.md](./README.md)
3. Check the [SETUP.md](./SETUP.md) guide
4. Consult the official documentation for each library

## System Requirements

### Minimum

- Node.js 18.x
- 2 GB RAM
- Modern browser (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)

### Recommended

- Node.js 20.x or later
- 4 GB RAM
- Latest version of Chrome, Firefox, or Edge

## Browser Compatibility

This project works in all modern browsers that support:
- ES2020 JavaScript
- CSS Grid and Flexbox
- IntersectionObserver API
- Scroll events

Tested on:
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## Ready to Build!

Your scrollytelling presentation framework is now installed and ready to use. Start the development server and begin creating your own scroll-driven narratives!

```bash
npm run dev
```

Happy coding! 🚀
