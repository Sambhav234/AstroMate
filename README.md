# ITZFIZZ — Scroll-Driven Hero Animation

A scroll-driven hero section built with **Next.js 14**, **Framer Motion**, and **Tailwind CSS**.  
Space/astronaut theme. No external images — everything is SVG or CSS.

---

## Tech Stack

| Tool             | Version  | Purpose                              |
|------------------|----------|--------------------------------------|
| Next.js          | 14       | React framework + file-based routing |
| React            | 18       | UI rendering                         |
| Framer Motion    | 11       | Animations & scroll-driven motion    |
| Tailwind CSS     | 3        | Utility-first styling                |
| TypeScript       | 5        | Type safety                          |

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev

# 3. Open in browser
# http://localhost:3000
```

---

## Project Structure

```
itzfizz/
├── app/
│   ├── layout.tsx        ← Root layout: fonts, metadata
│   ├── page.tsx          ← Main page: composes all sections
│   └── globals.css       ← Tailwind base + global resets
│
├── components/
│   ├── Navbar.tsx        ← Fixed nav, fades in on load
│   ├── HeroSection.tsx   ← Main hero: all scroll + intro animations
│   ├── AstronautSVG.tsx  ← Inline SVG astronaut (no external images)
│   ├── StarField.tsx     ← 130 randomised twinkling CSS stars
│   └── BelowFoldSection.tsx ← Reusable scroll-reveal section
│
├── tailwind.config.js    ← Custom colors, fonts, keyframes
├── next.config.js
└── package.json
```

---

## How the Animations Work

### 1. Load Animations (Framer Motion variants)

The headline letters use **staggered variants** — each letter is its own
`motion.span` that animates from `{ opacity: 0, y: 32 }` to `{ opacity: 1, y: 0 }`.
The parent container controls the stagger timing.

```tsx
// Parent container staggers children 55ms apart
const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.055 } },
};

// Each letter's animation state
const letterVariants = {
  hidden: { opacity: 0, y: 32 },
  show:   { opacity: 1, y: 0  },
};
```

### 2. Scroll-Driven Animations (useScroll + useTransform)

The astronaut moves based on how far the user has scrolled through the hero.

```tsx
// Track scroll progress through the hero section (0 → 1)
const { scrollYProgress } = useScroll({
  target: heroRef,
  offset: ["start start", "end start"],
});

// Map scroll progress to transform values
const rawX = useTransform(scrollYProgress, [0, 1], [0, 230]);

// Wrap in a spring for smooth, natural feel
const x = useSpring(rawX, { stiffness: 80, damping: 20 });

// Apply to element
<motion.div style={{ x, y, rotate, scale }}>
```

### 3. Scroll-Reveal Sections (whileInView)

Below-fold sections use `whileInView` — they animate in the first time
they enter the viewport.

```tsx
<motion.section
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.3 }}
>
```

---

## Deploying to GitHub Pages

Since this is a Next.js app, the easiest free hosting options are:

**Vercel (recommended — free tier):**
```bash
npm install -g vercel
vercel
```

**Netlify:**
```bash
npm run build
# Upload the .next folder (or use Netlify CLI)
```

**GitHub Pages** (requires static export):
Add to `next.config.js`:
```js
module.exports = { output: "export" };
```
Then push and enable Pages in repo Settings → Pages.

---

## Customisation Tips

- **Change theme colours** → `tailwind.config.js` → `colors`
- **Change headline text** → `HeroSection.tsx` → `WELCOME_LETTERS` / `ITZFIZZ_LETTERS`
- **Change stats** → `HeroSection.tsx` → `STATS` array
- **Change astronaut** → `AstronautSVG.tsx` → swap SVG paths with any other SVG
- **Adjust scroll feel** → `HeroSection.tsx` → `springConfig` stiffness/damping
