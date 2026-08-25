import Link from "next/link";

export default function UseCases() {
  const useCases = [
    {
      id: "01",
      title: "Data Analytics",
      description: "Transform raw data into actionable insights for better decision making.",
      link: "#data-analytics"
    },
    {
      id: "02",
      title: "Process Automation",
      description: "Streamline repetitive tasks and improve operational efficiency.",
      link: "#automation"
    },
    {
      id: "03",
      title: "Team Management",
      description: "Coordinate teams and projects with built-in collaboration tools.",
      link: "#team-management"
    },
    {
      id: "04",
      title: "Customer Relations",
      description: "Manage customer interactions and improve satisfaction rates.",
      link: "#customer-relations"
    },
    {
      id: "05",
      title: "Financial Operations",
      description: "Track expenses, revenue, and financial metrics in real-time.",
      link: "#financial-ops"
    },
    {
      id: "06",
      title: "Resource Planning",
      description: "Optimize resource allocation and capacity planning.",
      link: "#resource-planning"
    },
    {
      id: "07",
      title: "Quality Control",
      description: "Monitor quality metrics and maintain high standards.",
      link: "#quality-control"
    },
    {
      id: "08",
      title: "Compliance Management",
      description: "Ensure regulatory compliance and audit readiness.",
      link: "#compliance"
    },
    {
      id: "09",
      title: "Reporting & Insights",
      description: "Generate comprehensive reports for stakeholders.",
      link: "#reporting"
    },
    {
      id: "10",
      title: "Security Operations",
      description: "Monitor and manage security across your organization.",
      link: "#security"
    },
    {
      id: "11",
      title: "Project Delivery",
      description: "Track project progress and ensure timely delivery.",
      link: "#project-delivery"
    },
    {
      id: "12",
      title: "Knowledge Management",
      description: "Centralize and organize institutional knowledge.",
      link: "#knowledge"
    }
  ];

  return (
    <div className="min-h-screen py-24">
      <div className="max-w-[1440px] mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">Use Cases</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Discover how our platform adapts to various business needs and workflows
          </p>
        </div>

        {/* Use Cases Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {useCases.map((useCase) => (
            <Link
              key={useCase.id}
              href={useCase.link}
              className="group block p-6 bg-background rounded-lg border border-border hover:border-primary/50 transition-all hover:shadow-lg"
            >
              <div className="flex items-start gap-4">
                <span className="text-2xl font-bold text-primary/20">{useCase.id}</span>
                <div>
                  <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                    {useCase.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {useCase.description}
                  </p>
                  <span className="inline-block mt-4 text-sm font-medium text-primary">
                    Learn More →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-24 text-center bg-muted/50 rounded-lg p-12">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of businesses already transforming their operations with our platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="#demo" className="inline-flex items-center justify-center rounded-md border border-primary px-6 py-3 text-base font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
              Schedule Demo
            </Link>
            <Link href="#get-started" className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-colors hover:bg-primary/90">
              Start Free Trial
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}