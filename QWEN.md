# Project Context: SolowayReact

## Project Overview

This is a **React + TypeScript + Vite** project for building a landing page called **"Гитарный Кабинет"** (Guitar Cabinet) - a guitar lesson studio in Ulyanovsk, Russia. The site offers information about individual guitar lessons for adults and children.

### Tech Stack

| Category | Technology |
|----------|------------|
| **Framework** | React 19.2 |
| **Language** | TypeScript 5.9 |
| **Build Tool** | Vite 7.3 |
| **Styling** | CSS with custom properties (CSS variables) |
| **Linting** | ESLint 9 + typescript-eslint |
| **Plugin** | @vitejs/plugin-react-swc (SWC for Fast Refresh) |

### Architecture

```
src/
├── main.tsx              # Application entry point
├── App.tsx               # Main App component
├── App.css               # Global styles & CSS variables
├── index.css             # Base reset styles
├── components/
│   ├── landing/          # Landing page section components
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Programs.tsx
│   │   ├── Teacher.tsx
│   │   ├── Pricing.tsx
│   │   ├── Reviews.tsx
│   │   ├── Contacts.tsx
│   │   ├── Footer.tsx
│   │   └── index.ts      # Barrel exports
│   └── Stopwatch.tsx     # Utility component
└── assets/               # Static assets (images, etc.)
```

### Design System

The project uses a warm, natural color palette defined in CSS variables:

- **Wood tones**: `--color-wood-dark`, `--color-wood-medium`, `--color-wood-light`
- **Neutrals**: `--color-beige`, `--color-cream`, `--color-graphite`
- **Accent**: `--color-accent` (terracotta `#c15c3a`), `--color-accent-gold`
- **Typography**: Serif for headings (Georgia), Sans-serif for body (Segoe UI)

## Building and Running

### Prerequisites

- Node.js (version compatible with the project dependencies)
- npm or yarn

### Commands

```bash
# Install dependencies
npm install

# Start development server (with HMR)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

### Development Server

The Vite dev server runs on `http://localhost:5173` by default with Hot Module Replacement (HMR) enabled.

## Development Conventions

### TypeScript Configuration

- **Strict mode** enabled (`strict: true`)
- **No unused** locals or parameters allowed
- **No fallthrough** in switch cases
- **Module resolution**: bundler mode with `allowImportingTsExtensions`
- **JSX**: `react-jsx` (automatic runtime)
- **Target**: ES2022

### ESLint Configuration

The project uses a flat config with:

- `@eslint/js` - Recommended JS rules
- `typescript-eslint` - TypeScript-specific rules
- `eslint-plugin-react-hooks` - React Hooks linting
- `eslint-plugin-react-refresh` - Vite React Refresh validation
- Ignores `dist/` directory

### Component Structure

Components follow a consistent pattern:

```tsx
import './ComponentName.css';

export function ComponentName() {
  return (
    <section className="component-name">
      {/* content */}
    </section>
  );
}
```

### CSS Conventions

- **BEM-like naming**: `.block`, `.block__element`, `.block--modifier`
- **CSS Variables**: All colors and fonts defined in `:root`
- **Responsive**: Uses `clamp()` for fluid typography
- **Mobile-first**: Responsive design with smooth scrolling
- **Reduced motion**: Respects `prefers-reduced-motion`

### File Organization

- Each component has its own `.tsx` and `.css` file
- Landing page sections are grouped in `src/components/landing/`
- Barrel export via `index.ts` for clean imports

## Key Files Reference

| File | Purpose |
|------|---------|
| `vite.config.ts` | Vite configuration with React SWC plugin |
| `tsconfig.json` | TypeScript project references |
| `tsconfig.app.json` | App-specific TS config (strict settings) |
| `eslint.config.js` | ESLint flat config |
| `index.html` | HTML entry point with root div |
| `src/App.tsx` | Main component composing all landing sections |

## Notes

- The project includes a PDF specification file: `ТЗ дизайн лендинга Гитарный Кабинет.pdf` (design requirements in Russian)
- Production builds are output to `dist/`
- The project is marked as private (`"private": true` in package.json)
