import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-background">
        <div className="max-w-[1440px] mx-auto px-4 py-24 sm:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-primary mb-4">
                TRANSFORM YOUR BUSINESS
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
                Intelligent Business Solutions for Modern Teams
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Streamline operations, enhance productivity, and gain insights with our AI-powered platform designed for growing businesses.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="#demo" className="inline-flex items-center justify-center rounded-md border border-primary px-6 py-3 text-base font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
                  Schedule Demo
                </Link>
                <Link href="#get-started" className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-colors hover:bg-primary/90">
                  Get Started
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-video rounded-lg bg-gradient-to-br from-primary/20 to-primary/10 border border-border flex items-center justify-center">
                <span className="text-muted-foreground">Product Demo Placeholder</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-muted/50">
        <div className="max-w-[1440px] mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Analytics Dashboard",
                description: "Get real-time insights and analytics about your business operations."
              },
              {
                title: "Process Automation",
                description: "Automate repetitive tasks and streamline your workflows."
              },
              {
                title: "Team Collaboration",
                description: "Keep your team aligned with built-in collaboration tools."
              },
              {
                title: "Custom Workflows",
                description: "Build custom solutions tailored to your specific needs."
              }
            ].map((feature, i) => (
              <div key={i} className="bg-background rounded-lg border border-border p-6">
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "500+", label: "Active Users" },
              { value: "98%", label: "Satisfaction Rate" },
              { value: "24/7", label: "Support Available" },
              { value: "50+", label: "Integrations" }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-muted/50">
        <div className="max-w-[1440px] mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary mb-4">
              SIMPLE SETUP
            </p>
            <h2 className="text-3xl font-bold">How It Works</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Connect Your Tools",
                description: "Integrate with your existing business tools and workflows."
              },
              {
                step: "02",
                title: "Configure Settings",
                description: "Customize the platform to match your business needs."
              },
              {
                step: "03",
                title: "Start Growing",
                description: "Launch and watch your business operations improve."
              }
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="text-5xl font-bold text-primary/20 mb-4">{item.step}</div>
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Preview */}
      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Built for Every Industry</h2>
            <p className="text-muted-foreground">Solutions tailored to your specific sector needs</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              "Technology", "Healthcare", "Retail",
              "Finance", "Manufacturing", "Education"
            ].map((industry, i) => (
              <Link key={i} href="/industries" className="group relative overflow-hidden rounded-lg border border-border bg-background p-8 transition-all hover:shadow-lg">
                <div className="aspect-video rounded bg-gradient-to-br from-primary/10 to-primary/5 mb-4"></div>
                <h3 className="font-semibold text-lg">{industry}</h3>
                <p className="text-sm text-muted-foreground mt-2">Specialized solutions for {industry.toLowerCase()} businesses</p>
                <span className="text-primary text-sm font-medium mt-4 inline-block group-hover:underline">
                  Learn More →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}