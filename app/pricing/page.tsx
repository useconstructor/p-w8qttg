import Link from "next/link";

export default function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "$0",
      period: "",
      description: "Perfect for individuals and small teams getting started",
      features: [
        "Up to 3 users",
        "Basic features",
        "Community support",
        "1GB storage",
        "Basic analytics"
      ],
      cta: "Get Started",
      ctaLink: "#signup",
      featured: false
    },
    {
      name: "Professional",
      price: "$49",
      period: "/month",
      description: "For growing teams that need more power and flexibility",
      features: [
        "Up to 20 users",
        "All starter features",
        "Priority support",
        "50GB storage",
        "Advanced analytics",
        "API access",
        "Custom integrations"
      ],
      cta: "Start Free Trial",
      ctaLink: "#trial",
      featured: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      description: "For large organizations with advanced needs",
      features: [
        "Unlimited users",
        "All professional features",
        "Dedicated support",
        "Unlimited storage",
        "Custom features",
        "SLA guarantee",
        "On-premise option"
      ],
      cta: "Contact Sales",
      ctaLink: "mailto:sales@example.com",
      featured: false
    }
  ];

  return (
    <div className="min-h-screen py-24">
      <div className="max-w-[1440px] mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary mb-4">
            Pricing
          </p>
          <h1 className="text-4xl font-bold mb-4">
            Simple, Transparent Pricing
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Choose the plan that best fits your business needs. Scale up or down anytime.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-lg border ${
                plan.featured
                  ? "border-primary shadow-xl scale-105"
                  : "border-border"
              } bg-background p-8`}
            >
              {plan.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-primary text-primary-foreground text-sm font-medium px-3 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}
              <div className="text-center mb-8">
                <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
                <p className="text-sm text-muted-foreground">{plan.description}</p>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start">
                    <svg
                      className="h-5 w-5 text-primary mt-0.5 mr-2 flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={plan.ctaLink}
                className={`block w-full text-center rounded-md px-4 py-3 text-sm font-medium transition-colors ${
                  plan.featured
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "border border-border hover:bg-accent"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            <div className="border-b border-border pb-6">
              <h3 className="font-semibold mb-2">Can I change plans anytime?</h3>
              <p className="text-muted-foreground">
                Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.
              </p>
            </div>
            <div className="border-b border-border pb-6">
              <h3 className="font-semibold mb-2">Is there a free trial?</h3>
              <p className="text-muted-foreground">
                Yes, we offer a 14-day free trial for our Professional plan. No credit card required.
              </p>
            </div>
            <div className="border-b border-border pb-6">
              <h3 className="font-semibold mb-2">What payment methods do you accept?</h3>
              <p className="text-muted-foreground">
                We accept all major credit cards, PayPal, and wire transfers for Enterprise plans.
              </p>
            </div>
            <div className="border-b border-border pb-6">
              <h3 className="font-semibold mb-2">Do you offer discounts?</h3>
              <p className="text-muted-foreground">
                Yes, we offer discounts for annual billing and special rates for non-profit organizations.
              </p>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="mt-24 text-center bg-muted/50 rounded-lg p-12">
          <h2 className="text-3xl font-bold mb-4">Need a Custom Solution?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Our team can help create a custom package that fits your specific requirements.
          </p>
          <Link href="mailto:sales@example.com" className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-colors hover:bg-primary/90">
            Contact Sales Team
          </Link>
        </div>
      </div>
    </div>
  );
}