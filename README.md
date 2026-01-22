# Hasio Web - Al-Ahsa Oasis Travel Guide

A stunning React + Vite landing page for Hasio, the AI-powered travel guide for Al-Ahsa Oasis (UNESCO World Heritage Site). Features a beautiful, culturally-inspired design with Arabic/English bilingual support and Convex backend integration.

## Features

- 🎨 **Refined Maximalist Design** - Inspired by Saudi Arabian architecture and culture
- 🌍 **Bilingual Support** - Full Arabic (RTL) and English translations
- 🚀 **Framer Motion Animations** - Smooth, luxurious animations throughout
- 📱 **Fully Responsive** - Optimized for all device sizes
- ⚡ **Real-time Data** - Powered by Convex backend (shared with React Native app)
- 🎭 **Dark Mode Ready** - Theme switcher support
- 🔐 **Privacy Policy** - Hosted and accessible at /privacy-policy

## Tech Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Backend**: Convex (shared with mobile app)
- **Auth**: Clerk (optional)
- **Routing**: React Router

## Getting Started

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

### Environment Variables

Create `.env.local`:

```bash
VITE_CONVEX_URL=https://accurate-herring-114.convex.cloud
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_key_here
```

## Project Structure

```
src/
├── components/          # Reusable UI components
├── pages/              # Route pages
├── lib/                # Utilities and context
└── types/              # TypeScript types
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Design Philosophy

**"Desert Oasis Luxury"** - Refined maximalism inspired by Saudi Arabian culture, featuring warm sands, deep teals, golden accents, and elegant typography.

## Deployment

Deploy to Vercel, Netlify, or any static hosting provider. Build output is in `dist/`.

**Important**: Privacy policy must be accessible at `https://hasio.xyz/privacy-policy.html` for Play Store compliance.

## License

© 2026 Hasio. All rights reserved.
