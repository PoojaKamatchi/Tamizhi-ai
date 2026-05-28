import { Link } from 'react-router-dom'
import { 
  Code, 
  Cloud, 
  Shield, 
  Smartphone, 
  Database, 
  Brain, 
  ArrowRight,
  CheckCircle2
} from 'lucide-react'

const services = [
  {
    icon: Code,
    title: 'Custom Software Development',
    description: 'Bespoke software solutions designed to address your unique business challenges and drive growth.',
    features: ['Web Applications', 'Enterprise Software', 'API Development', 'System Integration'],
  },
  {
    icon: Cloud,
    title: 'Cloud Infrastructure',
    description: 'Scalable, secure, and cost-effective cloud solutions that power your digital transformation.',
    features: ['AWS / Azure / GCP', 'Cloud Migration', 'DevOps & CI/CD', 'Serverless Architecture'],
  },
  {
    icon: Shield,
    title: 'Cybersecurity Services',
    description: 'Comprehensive security solutions to protect your business from evolving cyber threats.',
    features: ['Security Audits', 'Penetration Testing', 'Compliance', 'Incident Response'],
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    description: 'Native and cross-platform mobile applications that deliver exceptional user experiences.',
    features: ['iOS Development', 'Android Development', 'React Native', 'Flutter Apps'],
  },
  {
    icon: Database,
    title: 'Data Engineering',
    description: 'Transform raw data into actionable insights with our data engineering expertise.',
    features: ['Data Pipelines', 'Data Warehousing', 'ETL Solutions', 'Real-time Analytics'],
  },
  {
    icon: Brain,
    title: 'AI & Machine Learning',
    description: 'Leverage artificial intelligence to automate processes and make smarter decisions.',
    features: ['Predictive Analytics', 'NLP Solutions', 'Computer Vision', 'ML Operations'],
  },
]

export default function Services() {
  return (
    <div>
      {/* Hero */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
            Services That Drive Results
          </h1>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            From concept to deployment, we provide end-to-end IT solutions that help businesses innovate, scale, and succeed in the digital landscape.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="px-6 pb-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
                className="group relative rounded-xl border border-border bg-card p-8 hover:border-primary/50 transition-all duration-300"
              >
                <div className="inline-flex items-center justify-center rounded-lg bg-primary/10 p-3">
                  <service.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-foreground">{service.title}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{service.description}</p>
                <ul className="mt-6 space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="border-y border-border bg-card/50 px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-sm font-semibold text-primary uppercase tracking-wider">Our Process</h2>
            <p className="mt-2 text-3xl font-bold text-foreground">How We Deliver Excellence</p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
            {[
              { step: '01', title: 'Discovery', desc: 'We analyze your requirements and define project scope.' },
              { step: '02', title: 'Design', desc: 'Creating detailed blueprints and technical architecture.' },
              { step: '03', title: 'Develop', desc: 'Agile development with regular updates and feedback.' },
              { step: '04', title: 'Deploy', desc: 'Seamless deployment with ongoing support and maintenance.' },
            ].map((item, index) => (
              <div key={item.step} className="relative">
                {index < 3 && (
                  <div className="hidden md:block absolute top-8 left-1/2 w-full h-px bg-border" />
                )}
                <div className="relative bg-card rounded-xl border border-border p-6 text-center">
                  <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 text-primary font-bold text-xl">
                    {item.step}
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-foreground">Need a Custom Solution?</h2>
          <p className="mt-4 text-muted-foreground">
            {"Our team is ready to discuss your specific requirements and create a tailored solution for your business."}
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-base font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Schedule a Consultation
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
