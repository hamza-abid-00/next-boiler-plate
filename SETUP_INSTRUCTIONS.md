# Setup Instructions

## Quick Start

### 1. Using shadcn CLI (Recommended)

\`\`\`bash
# Install the shadcn CLI globally (optional)
npm install -g shadcn-ui@latest

# Or use directly with npx
npx shadcn@latest init
\`\`\`

Follow the prompts to set up the project structure.

### 2. Manual Setup

If you're setting this up from scratch:

1. Create a Next.js project:
   \`\`\`bash
   npx create-next-app@latest --typescript --tailwind
   \`\`\`

2. Install dependencies:
   \`\`\`bash
   npm install next-themes framer-motion lucide-react
   \`\`\`

3. Copy configuration files from this boilerplate

4. Add shadcn/ui components as needed:
   \`\`\`bash
   npx shadcn@latest add button card input badge alert
   \`\`\`

## Adding New Components

To add a new shadcn/ui component:

\`\`\`bash
npx shadcn@latest add <component-name>
\`\`\`

Example:
\`\`\`bash
npx shadcn@latest add dropdown-menu
npx shadcn@latest add tabs
npx shadcn@latest add modal
\`\`\`

## Environment Setup

1. Copy `.env.example` to `.env.local`:
   \`\`\`bash
   cp .env.example .env.local
   \`\`\`

2. Update environment variables as needed

3. Restart development server

## Type Checking

Run type checking before deploying:

\`\`\`bash
npm run type-check
\`\`\`

## Code Formatting

Format all code with Prettier:

\`\`\`bash
npm run format
\`\`\`

## Linting

Check code quality with ESLint:

\`\`\`bash
npm run lint
\`\`\`

## Building for Production

\`\`\`bash
npm run build
npm start
\`\`\`

## Troubleshooting

### "Module not found" errors

Clear Next.js cache:
\`\`\`bash
rm -rf .next
npm run build
\`\`\`

### Tailwind styles missing

Verify `app/globals.css` is imported in `app/layout.tsx`

### Theme not switching

Ensure `suppressHydrationWarning` is on `<html>` tag in layout

### Port already in use

Run on different port:
\`\`\`bash
npm run dev -- -p 3001
