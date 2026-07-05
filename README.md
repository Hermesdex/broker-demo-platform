# Broker Demo Platform

A high-contrast broker demo platform built with Next.js 14+, TypeScript, and Tailwind CSS.

## Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Theme**: Dark mode (background `#0a0a0a`, white foreground)

## Getting Started

\`\`\`bash
npm install
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

\`\`\`
broker-demo-platform/
├── app/                  # Next.js App Router
│   ├── (dashboard)/      # Dashboard route group
│   ├── (auth)/           # Auth route group
│   ├── api/              # API routes
│   ├── layout.tsx
│   ├── globals.css
│   ├── loading.tsx
│   ├── error.tsx
│   └── not-found.tsx
├── components/
│   └── ui/                # Reusable UI components
├── features/              # Feature-specific logic
├── hooks/                 # Custom React hooks
├── store/                 # State management
├── services/              # API & external services
├── lib/                   # Helper utilities
├── types/                 # TypeScript type definitions
├── locales/               # i18n translations
├── middleware.ts          # Next.js middleware
├── tailwind.config.ts
├── tsconfig.json
└── package.json
\`\`\`

## Theming

- Background: `#0a0a0a` (near-black)
- Primary text/numbers: `#ffffff` (white)
- Accents: cyan, purple, blue, green, red, amber
