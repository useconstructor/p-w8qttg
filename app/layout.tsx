import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Business Platform - AI-Powered Solutions",
  description: "Transform your business with intelligent automation and insights",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground">
        <header className="fixed inset-x-0 top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur">
          <div className="relative mx-auto flex h-16 w-full max-w-[1440px] items-center px-4">
            <Link className="flex h-8 items-center" aria-label="Home" href="/">
              <div className="text-xl font-bold">BusinessAI</div>
            </Link>
            <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center lg:flex" aria-label="Main navigation">
              <ul className="flex list-none items-center justify-center gap-8">
                <li>
                  <Link className="inline-flex h-11 items-center text-sm font-medium transition-colors hover:text-primary" href="/">
                    Home
                  </Link>
                </li>
                <li>
                  <Link className="inline-flex h-11 items-center text-sm font-medium transition-colors hover:text-primary" href="/use-cases">
                    Use Cases
                  </Link>
                </li>
                <li>
                  <Link className="inline-flex h-11 items-center text-sm font-medium transition-colors hover:text-primary" href="/industries">
                    Industries
                  </Link>
                </li>
                <li>
                  <Link className="inline-flex h-11 items-center text-sm font-medium transition-colors hover:text-primary" href="/pricing">
                    Pricing
                  </Link>
                </li>
              </ul>
            </nav>
            <div className="ml-auto flex items-center gap-4">
              <Link href="mailto:contact@example.com" className="hidden md:inline-flex items-center justify-center rounded-md border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-accent">
                Contact Sales
              </Link>
              <Link href="#get-started" className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
                Get Started
              </Link>
            </div>
          </div>
        </header>
        <main className="pt-16">
          {children}
        </main>
        <footer className="border-t border-border mt-24">
          <div className="max-w-[1440px] mx-auto px-4 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <div className="text-xl font-bold mb-4">BusinessAI</div>
                <p className="text-sm text-muted-foreground">
                  Empowering businesses with intelligent solutions.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Product</h3>
                <ul className="space-y-2 text-sm">
                  <li><Link href="/use-cases" className="text-muted-foreground hover:text-foreground">Use Cases</Link></li>
                  <li><Link href="/industries" className="text-muted-foreground hover:text-foreground">Industries</Link></li>
                  <li><Link href="/pricing" className="text-muted-foreground hover:text-foreground">Pricing</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Company</h3>
                <ul className="space-y-2 text-sm">
                  <li><Link href="#about" className="text-muted-foreground hover:text-foreground">About</Link></li>
                  <li><Link href="#careers" className="text-muted-foreground hover:text-foreground">Careers</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Support</h3>
                <ul className="space-y-2 text-sm">
                  <li><Link href="#help" className="text-muted-foreground hover:text-foreground">Help Center</Link></li>
                  <li><Link href="#docs" className="text-muted-foreground hover:text-foreground">Documentation</Link></li>
                </ul>
              </div>
            </div>
            <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
              © {new Date().getFullYear()} BusinessAI. All rights reserved.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}