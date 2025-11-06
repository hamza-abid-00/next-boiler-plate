# Next.js Boilerplate

A production-ready Next.js boilerplate with TypeScript, Tailwind CSS, shadcn/ui components, and dark mode support.

## 🚀 Features

- **Next.js 16+** - Latest framework with App Router and Server Components
- **TypeScript** - Full type safety with strict mode enabled
- **Tailwind CSS v4** - Utility-first CSS framework with dark mode
- **shadcn/ui** - Pre-built, accessible UI components
- **Dark Mode** - Seamless theme switching with system preference detection
- **ESLint & Prettier** - Code quality and formatting
- **Responsive Design** - Mobile-first, fully responsive layouts
- **SEO Optimized** - Metadata configuration and Open Graph tags
- **Absolute Imports** - Clean imports with @/ alias
- **Framer Motion** - Animation library included

## 📦 What's Included

\`\`\`
boilerplate/
├── app/
│   ├── layout.tsx          # Root layout with theme provider
│   ├── page.tsx            # Home page with hero and features
│   ├── globals.css         # Global styles and Tailwind config
│   ├── about/
│   │   └── page.tsx        # About page
│   └── components/
│       └── page.tsx        # Components showcase
├── components/
│   ├── navbar.tsx          # Navigation with theme toggle
│   ├── footer.tsx          # Footer component
│   ├── theme-toggle.tsx    # Dark mode toggle button
│   └── ui/                 # shadcn/ui components
├── lib/
│   └── utils.ts            # Utility functions
├── hooks/
│   ├── use-mobile.tsx      # Mobile detection hook
│   └── use-toast.ts        # Toast notification hook
├── public/                 # Static assets
├── styles/                 # Additional styles
├── types/                  # TypeScript type definitions
├── next.config.mjs         # Next.js configuration
├── tailwind.config.ts      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
├── postcss.config.js       # PostCSS configuration
├── .eslintrc.json          # ESLint configuration
├── .prettierrc              # Prettier configuration
└── package.json            # Project dependencies
\`\`\`

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn package manager

### Installation

1. **Clone or download the repository**
   \`\`\`bash
   git clone <repository-url>
   cd nextjs-boilerplate
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   # or
   yarn install
   \`\`\`

3. **Run development server**
   \`\`\`bash
   npm run dev
   # or
   yarn dev
   \`\`\`

4. **Open in browser**
   - Visit [http://localhost:3000](http://localhost:3000)

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Create production build
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier
- `npm run type-check` - Check TypeScript types

## 🎨 Customization

### Adding shadcn/ui Components

The `shadcn-ui` CLI is built-in via the shadcn/ui package. To add new components:

\`\`\`bash
npx shadcn@latest add <component-name>
\`\`\`

Common components:
- Button
- Card
- Input
- Modal
- Sheet
- Dialog
- Dropdown Menu
- Tabs
- Alert
- Badge
- Separator

### Theme Customization

Edit `app/globals.css` to customize theme colors:

\`\`\`css
:root {
  --primary: oklch(0.205 0 0);
  --secondary: oklch(0.97 0 0);
  /* ... other colors ... */
}
\`\`\`

### Dark Mode Configuration

The theme provider in `app/layout.tsx` uses `next-themes`:

\`\`\`tsx
<ThemeProvider attribute="class" defaultTheme="system" enableSystem>
  {children}
</ThemeProvider>
\`\`\`

Options:
- `attribute`: HTML attribute for theme ("class", "data-theme", etc.)
- `defaultTheme`: Initial theme ("light", "dark", "system")
- `enableSystem`: Enable system preference detection

## 📚 Documentation

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [shadcn/ui Documentation](https://ui.shadcn.com)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)

## 🔧 Configuration Files

### next.config.mjs
Main Next.js configuration file. Modify for custom webpack config, env variables, etc.

### tailwind.config.ts
Tailwind CSS theme customization and plugin configuration.

### tsconfig.json
TypeScript compiler options. Currently set to strict mode.

### postcss.config.js
PostCSS configuration for processing CSS with Tailwind and Autoprefixer.

## 🌙 Dark Mode

Dark mode is fully integrated using `next-themes`. The theme toggle is located in the navbar.

- Respects system preferences by default
- Manually switchable between light/dark
- Persistent across sessions
- No flash on page load

## 📱 Responsive Design

All components are mobile-first and responsive using Tailwind's responsive prefixes:

- `sm:` - Small screens (640px)
- `md:` - Medium screens (768px)
- `lg:` - Large screens (1024px)
- `xl:` - Extra large screens (1280px)

## 🚢 Deployment

### Deploy to Vercel

1. Push to GitHub
2. Import project in [Vercel Dashboard](https://vercel.com)
3. Deploy automatically

### Build for Production

\`\`\`bash
npm run build
npm start
\`\`\`

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues and enhancement requests.

## 💡 Tips

- Use Server Components by default, only add "use client" when needed
- Leverage Tailwind's utility classes for consistent styling
- Utilize shadcn/ui components as building blocks
- Keep components small and focused
- Use TypeScript for better development experience

## 🆘 Troubleshooting

### Port 3000 already in use
\`\`\`bash
npm run dev -- -p 3001
\`\`\`

### Tailwind styles not applying
Ensure `app/globals.css` is imported in your layout

### Theme not persisting
Check that ThemeProvider is wrapping your application

---

Built with ❤️ using Next.js, TypeScript, Tailwind CSS, and shadcn/ui
