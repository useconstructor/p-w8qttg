import Link from "next/link";

export default function Industries() {
  const industries = [
    {
      id: "01",
      title: "Technology",
      description: "Solutions for software companies, SaaS businesses, and tech startups.",
      image: "tech-placeholder"
    },
    {
      id: "02",
      title: "Healthcare",
      description: "Streamline patient care, staff coordination, and medical operations.",
      image: "healthcare-placeholder"
    },
    {
      id: "03",
      title: "Retail",
      description: "Optimize inventory, sales, and customer experience management.",
      image: "retail-placeholder"
    },
    {
      id: "04",
      title: "Finance",
      description: "Enhance financial operations, compliance, and risk management.",
      image: "finance-placeholder"
    },
    {
      id: "05",
      title: "E-commerce",
      description: "Manage online stores, orders, and customer relationships.",
      image: "ecommerce-placeholder"
    },
    {
      id: "06",
      title: "Hospitality",
      description: "Coordinate bookings, guest services, and facility management.",
      image: "hospitality-placeholder"
    },
    {
      id: "07",
      title: "Manufacturing",
      description: "Optimize production, supply chain, and quality control.",
      image: "manufacturing-placeholder"
    },
    {
      id: "08",
      title: "Education",
      description: "Manage courses, students, and educational resources.",
      image: "education-placeholder"
    },
    {
      id: "09",
      title: "Professional Services",
      description: "Streamline client work, projects, and service delivery.",
      image: "services-placeholder"
    },
    {
      id: "10",
      title: "Non-Profit",
      description: "Manage volunteers, donations, and program delivery.",
      image: "nonprofit-placeholder"
    },
    {
      id: "11",
      title: "Real Estate",
      description: "Handle properties, listings, and client relationships.",
      image: "realestate-placeholder"
    },
    {
      id: "12",
      title: "Transportation",
      description: "Optimize routes, fleet management, and logistics.",
      image: "transport-placeholder"
    }
  ];

  return (
    <div className="min-h-screen py-24">
      <div className="max-w-[1440px] mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary mb-4">
            Industries
          </p>
          <h1 className="text-4xl font-bold mb-4">
            Solutions for Every Industry
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Industry-specific solutions designed to address your unique challenges and opportunities.
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry) => (
            <Link
              key={industry.id}
              href={`/for/${industry.title.toLowerCase().replace(/\s+/g, '-')}`}
              className="group relative overflow-hidden rounded-lg border border-border bg-background transition-all hover:shadow-xl"
            >
              <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                <span className="text-muted-foreground text-sm">{industry.image}</span>
              </div>
              <div className="p-6">
                <div className="flex items-start gap-4">
                  <span className="text-2xl font-bold text-primary/20">{industry.id}</span>
                  <div>
                    <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                      {industry.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {industry.description}
                    </p>
                    <span className="inline-block mt-4 text-sm font-medium text-primary">
                      Learn More →
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-24 bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Don't See Your Industry?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Our platform is flexible and can be customized for any business type. Contact us to discuss your specific needs.
          </p>
          <Link href="mailto:contact@example.com" className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-colors hover:bg-primary/90">
            Contact Our Team
          </Link>
        </div>
      </div>
    </div>
  );
}