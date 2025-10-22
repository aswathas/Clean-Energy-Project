# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

This is an FT-IV Energy Systems Portfolio built with Next.js 16.0.0, showcasing three renewable energy activities: Tidal Power, Biomass Biogas, and Geothermal Power. The project uses the App Router architecture with React 19.2.0 and features a sidebar navigation layout with embedded SVG diagrams.

## Development Commands

### Core Development
- `npm run dev` - Start development server with webpack support
- `npm run build` - Build production application with webpack
- `npm start` - Start production server
- `npm run lint` - Run ESLint for code quality checks

### Development Server
The development server runs on http://localhost:3000 by default.

## Architecture & Structure

### App Router Structure
- **Root Layout** (`src/app/layout.tsx`): Implements a sidebar navigation with Geist fonts and global styling
- **Pages**: Each activity has its own route (`/activity1`, `/activity2`, `/activity3`) with dedicated page components
- **Styling**: Uses Tailwind CSS v4 with custom CSS variables and dark mode support

### Key Components
- **Sidebar Navigation**: Fixed 256px width sidebar with navigation links to all activities
- **Main Content Area**: Flexible layout with padding for content display
- **SVG Diagrams**: Inline SVG components in each activity page showing system architecture

### Technology Stack
- **Frontend**: Next.js 16.0.0 with App Router, React 19.2.0, TypeScript 5+
- **Styling**: Tailwind CSS v4 with PostCSS, custom CSS variables for theming
- **Build Tools**: Webpack integration, ESLint with Next.js config
- **Fonts**: Geist Sans and Geist Mono via next/font/google
- **Features**: React Compiler enabled, dark mode support

### File Structure Patterns
```
src/app/
├── layout.tsx          # Root layout with sidebar navigation
├── page.tsx           # Home page with activity overview
├── globals.css        # Global styles and Tailwind imports
├── favicon.ico        # App icon
└── activity[1-3]/     # Individual activity pages
    └── page.tsx       # Activity content with SVG diagrams
```

### Styling Architecture
- **CSS Variables**: Custom properties for background/foreground colors with dark mode variants
- **Tailwind Integration**: Uses `@import "tailwindcss"` with inline theme configuration
- **Font System**: Geist font family integration with CSS variables
- **Layout**: Flexbox-based layout with backdrop blur effects on sidebar

### Content Pattern
Each activity page follows a consistent structure:
1. Page title (h1)
2. SVG diagram in bordered container
3. Prose content with technical explanations covering:
   - Source of energy
   - Conversion process
   - Output/utilization
   - Real-world relevance

## Configuration Files

- **next.config.ts**: Enables React Compiler
- **tsconfig.json**: TypeScript configuration with path aliases (`@/*` → `./src/*`)
- **eslint.config.mjs**: Next.js ESLint configuration with TypeScript support
- **postcss.config.mjs**: Tailwind CSS PostCSS plugin configuration

## Development Notes

- Uses `--webpack` flag for both dev and build commands
- Path aliases configured: `@/*` maps to `src/*`
- Dark mode support implemented via CSS variables and Tailwind
- SVG components use inline definitions with arrow markers for diagrams
- All pages use server components (no client-side interactivity currently)
