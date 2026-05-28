import { Link } from 'react-router-dom'
import { ArrowRight, Code, Cloud, Shield, Zap, Users, BarChart3 } from 'lucide-react'

const features = [
  {
    icon: Code,
    title: 'Custom Development',
    description: 'Tailored software solutions built to match your exact business requirements.',
  },
  {
    icon: Cloud,
    title: 'Cloud Solutions',
    description: 'Scalable cloud infrastructure that grows with your business needs.',
  },
  {
    icon: Shield,
    title: 'Cybersecurity',
    description: 'Enterprise-grade security to protect your digital assets.',
  },
  {
    icon: Zap,
    title: 'AI & Automation',
    description: 'Intelligent automation to streamline your operations.',
  },
]

const stats = [
  { value: '500+', label: 'Projects Delivered' },
  { value: '150+', label: 'Happy Clients' },
  { value: '99.9%', label: 'Uptime Guarantee' },
  { value: '24/7', label: 'Support Available' },
]

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden px-6 py-24 sm:py-32 lg:px-8">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background" />
        </div>
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-1.5">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm text-muted-foreground">Now offering AI-powered solutions</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl text-balance">
            Building the Future of{' '}
            <span className="text-primary">Digital Innovation</span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground max-w-2xl mx-auto">
            We transform complex challenges into elegant solutions. From custom software development to cloud infrastructure, we empower businesses to thrive in the digital age.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-base font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Start Your Project
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/services"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-secondary/50 px-6 py-3 text-base font-semibold text-foreground hover:bg-secondary transition-colors"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-border bg-card/50">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-primary sm:text-4xl">{stat.value}</div>
                <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h2 className="text-sm font-semibold text-primary uppercase tracking-wider">Our Expertise</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              Comprehensive IT Solutions for Modern Businesses
            </p>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              We deliver end-to-end technology services that drive growth and efficiency.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group relative rounded-xl border border-border bg-card p-6 hover:border-primary/50 transition-all duration-300"
              >
                <div className="inline-flex items-center justify-center rounded-lg bg-primary/10 p-3">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-foreground">{feature.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="relative overflow-hidden rounded-2xl bg-card border border-border p-8 sm:p-12">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
            <div className="relative flex flex-col lg:flex-row items-center justify-between gap-8">
              <div>
                <h2 className="text-2xl font-bold text-foreground sm:text-3xl">Ready to transform your business?</h2>
                <p className="mt-2 text-muted-foreground">
                  {"Let's discuss how we can help you achieve your digital goals."}
                </p>
              </div>
              <Link
                to="/contact"
                className="shrink-0 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-base font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                Get a Free Consultation
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section className="border-t border-border px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-center text-sm text-muted-foreground mb-8">Trusted by innovative companies worldwide</p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {['TechCorp', 'InnovateLab', 'DataFlow', 'CloudScale', 'SecureNet'].map((company) => (
              <div key={company} className="flex items-center gap-2 text-muted-foreground/60">
                <div className="h-8 w-8 rounded-md bg-muted flex items-center justify-center">
                  <span className="text-xs font-bold">{company[0]}</span>
                </div>
                <span className="font-medium">{company}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
