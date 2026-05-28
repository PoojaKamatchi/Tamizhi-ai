import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, ArrowRight } from 'lucide-react'

const plans = [
  {
    name: 'Starter',
    price: { monthly: 2999, yearly: 29990 },
    description: 'Perfect for startups and small businesses getting started.',
    features: [
      'Up to 3 team members',
      'Basic web application',
      'Standard support (9-5)',
      '5 revision rounds',
      'Basic analytics dashboard',
      '30-day bug fixes',
    ],
    cta: 'Get Started',
    popular: false,
  },
  {
    name: 'Professional',
    price: { monthly: 7999, yearly: 79990 },
    description: 'Ideal for growing businesses with complex requirements.',
    features: [
      'Up to 10 team members',
      'Full-stack application',
      'Priority support (24/7)',
      'Unlimited revisions',
      'Advanced analytics & reporting',
      '90-day bug fixes',
      'API integrations',
      'Performance optimization',
    ],
    cta: 'Get Started',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: { monthly: 'Custom', yearly: 'Custom' },
    description: 'Tailored solutions for large-scale enterprise needs.',
    features: [
      'Unlimited team members',
      'Custom architecture',
      'Dedicated support team',
      'White-label options',
      'Custom integrations',
      '1-year warranty',
      'On-premise deployment',
      'SLA guarantees',
      'Security audits included',
    ],
    cta: 'Contact Sales',
    popular: false,
  },
]

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false)

  return (
    <div>
      {/* Hero */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
            Transparent Pricing
          </h1>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Choose the plan that fits your needs. All plans include our core features with varying levels of support and customization.
          </p>

          {/* Billing Toggle */}
          <div className="mt-10 flex items-center justify-center gap-4">
            <span className={`text-sm font-medium ${!isYearly ? 'text-foreground' : 'text-muted-foreground'}`}>
              Monthly
            </span>
            <button
              onClick={() => setIsYearly(!isYearly)}
              className={`relative h-6 w-11 rounded-full transition-colors ${
                isYearly ? 'bg-primary' : 'bg-muted'
              }`}
            >
              <span
                className={`absolute top-0.5 h-5 w-5 rounded-full bg-foreground transition-transform ${
                  isYearly ? 'translate-x-5' : 'translate-x-0.5'
                }`}
              />
            </button>
            <span className={`text-sm font-medium ${isYearly ? 'text-foreground' : 'text-muted-foreground'}`}>
              Yearly
              <span className="ml-1.5 inline-flex items-center rounded-md bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                Save 17%
              </span>
            </span>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="px-6 pb-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-xl border p-8 ${
                  plan.popular
                    ? 'border-primary bg-card shadow-lg shadow-primary/5'
                    : 'border-border bg-card'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center">
                  <h3 className="text-lg font-semibold text-foreground">{plan.name}</h3>
                  <div className="mt-4">
                    {typeof plan.price.monthly === 'number' ? (
                      <>
                        <span className="text-4xl font-bold text-foreground">
                          ${isYearly ? Math.round(plan.price.yearly / 12) : plan.price.monthly}
                        </span>
                        <span className="text-muted-foreground">/month</span>
                        {isYearly && (
                          <p className="mt-1 text-sm text-muted-foreground">
                            Billed annually (${plan.price.yearly.toLocaleString()}/year)
                          </p>
                        )}
                      </>
                    ) : (
                      <span className="text-4xl font-bold text-foreground">Custom</span>
                    )}
                  </div>
                  <p className="mt-4 text-sm text-muted-foreground">{plan.description}</p>
                </div>

                <ul className="mt-8 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/contact"
                  className={`mt-8 block w-full rounded-lg px-4 py-3 text-center text-sm font-semibold transition-colors ${
                    plan.popular
                      ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                      : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="border-t border-border bg-card/50 px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-foreground text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              {
                q: 'What payment methods do you accept?',
                a: 'We accept all major credit cards, bank transfers, and can work with purchase orders for enterprise clients.',
              },
              {
                q: 'Can I upgrade or downgrade my plan?',
                a: 'Yes, you can change your plan at any time. Changes will be prorated and reflected in your next billing cycle.',
              },
              {
                q: 'Do you offer refunds?',
                a: 'We offer a 30-day money-back guarantee for all new projects if you are not satisfied with our services.',
              },
              {
                q: 'What is included in support?',
                a: 'All plans include email support. Professional plans get priority 24/7 support, and Enterprise gets a dedicated support team.',
              },
            ].map((faq) => (
              <div key={faq.q} className="rounded-lg border border-border bg-card p-6">
                <h3 className="font-semibold text-foreground">{faq.q}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-foreground">Not Sure Which Plan is Right?</h2>
          <p className="mt-4 text-muted-foreground">
            {"Let's discuss your requirements and find the perfect solution for your business."}
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-base font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Schedule a Call
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
