import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function About() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-24">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold tracking-tight mb-6">About This Boilerplate</h1>
        <p className="text-lg text-muted-foreground mb-8">
          This is a comprehensive, production-ready Next.js boilerplate designed to accelerate your development process.
        </p>

        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-bold mb-4">What's Included</h2>
            <div className="grid gap-4">
              {aboutSections.map((section, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-lg">{section.title}</CardTitle>
                    <CardDescription>{section.subtitle}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{section.content}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <section className="border-t border-border pt-8">
            <h2 className="text-2xl font-bold mb-4">Getting Started</h2>
            <ol className="space-y-4 list-decimal list-inside">
              <li className="text-muted-foreground">Clone or download this repository</li>
              <li className="text-muted-foreground">
                Install dependencies with <code className="bg-muted px-2 py-1 rounded">npm install</code>
              </li>
              <li className="text-muted-foreground">
                Run <code className="bg-muted px-2 py-1 rounded">npm run dev</code> to start development server
              </li>
              <li className="text-muted-foreground">Begin customizing for your project</li>
            </ol>
          </section>
        </div>
      </div>
    </div>
  )
}

const aboutSections = [
  {
    title: "TypeScript Setup",
    subtitle: "Type-safe development",
    content:
      "Fully configured TypeScript with strict mode, absolute imports with @/ alias, and comprehensive type definitions.",
  },
  {
    title: "Tailwind CSS",
    subtitle: "Complete styling solution",
    content:
      "Tailwind CSS v4 with all plugins, dark mode support, responsive design utilities, and custom theme configuration.",
  },
  {
    title: "shadcn/ui Components",
    subtitle: "Ready-to-use components",
    content:
      "Pre-installed high-quality UI components including Button, Card, Input, Modal, Sheet, Dialog, and many more.",
  },
  {
    title: "Dark Mode",
    subtitle: "Theme switching",
    content: "next-themes integration for seamless dark/light mode toggling with system preference detection.",
  },
  {
    title: "Code Quality",
    subtitle: "ESLint & Prettier",
    content: "Pre-configured ESLint and Prettier for consistent code formatting and quality checks.",
  },
  {
    title: "SEO Optimized",
    subtitle: "Best practices",
    content: "Metadata configuration, Open Graph tags, viewport settings, and semantic HTML structure.",
  },
]
