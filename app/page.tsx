import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="border-b border-border">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="text-center">
            <Badge className="mb-4">Production-Ready Boilerplate</Badge>
            <h1 className="text-4xl font-bold tracking-tight text-balance md:text-5xl lg:text-6xl mb-6">
              Next.js with TypeScript & Tailwind CSS
            </h1>
            <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto mb-8">
              A complete, production-ready boilerplate featuring shadcn/ui components, dark mode support, and best
              practices for modern web applications.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Button asChild size="lg">
                <Link href="/components">View Components</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/about">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-b border-border">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <h2 className="text-3xl font-bold tracking-tight mb-12 text-center">Features</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className="text-2xl">{feature.icon}</span>
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="border-b border-border">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <h2 className="text-3xl font-bold tracking-tight mb-12 text-center">Built With</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {techStack.map((tech, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{tech.name}</CardTitle>
                  <CardDescription>{tech.version}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{tech.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

const features = [
  {
    icon: "⚡",
    title: "Next.js 16",
    description: "Latest Next.js with App Router, Server Components, and optimized performance.",
  },
  {
    icon: "📘",
    title: "TypeScript",
    description: "Full TypeScript support with strict mode enabled for type safety.",
  },
  {
    icon: "🎨",
    title: "Tailwind CSS",
    description: "Utility-first CSS framework with responsive design and dark mode.",
  },
  {
    icon: "🧩",
    title: "shadcn/ui",
    description: "Pre-built, accessible UI components built on Radix UI and Tailwind.",
  },
  {
    icon: "🌙",
    title: "Dark Mode",
    description: "Seamless dark and light theme switching with system preference detection.",
  },
  {
    icon: "✅",
    title: "Best Practices",
    description: "ESLint, Prettier, absolute imports, and clean folder structure included.",
  },
]

const techStack = [
  {
    name: "Next.js",
    version: "16+",
    description: "React framework for production",
  },
  {
    name: "TypeScript",
    version: "5+",
    description: "JavaScript with syntax for types",
  },
  {
    name: "Tailwind CSS",
    version: "4",
    description: "Utility-first CSS framework",
  },
  {
    name: "shadcn/ui",
    version: "Latest",
    description: "React component library",
  },
]
