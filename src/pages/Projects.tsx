import { Link } from 'react-router-dom'
import { ArrowRight, ExternalLink } from 'lucide-react'

const projects = [
  {
    title: 'FinanceFlow Platform',
    category: 'Financial Services',
    description: 'A comprehensive fintech platform enabling seamless transactions, investment tracking, and financial analytics for enterprise clients.',
    tech: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
    image: 'bg-gradient-to-br from-primary/30 via-primary/10 to-transparent',
  },
  {
    title: 'HealthTrack Pro',
    category: 'Healthcare',
    description: 'HIPAA-compliant patient management system with telemedicine capabilities and AI-powered diagnostics support.',
    tech: ['Vue.js', 'Python', 'TensorFlow', 'Azure'],
    image: 'bg-gradient-to-br from-chart-2/30 via-chart-2/10 to-transparent',
  },
  {
    title: 'LogiChain Suite',
    category: 'Logistics',
    description: 'End-to-end supply chain management solution with real-time tracking, predictive analytics, and automated inventory management.',
    tech: ['Angular', 'Go', 'MongoDB', 'GCP'],
    image: 'bg-gradient-to-br from-chart-4/30 via-chart-4/10 to-transparent',
  },
  {
    title: 'EduLearn Academy',
    category: 'Education',
    description: 'Interactive e-learning platform featuring live classes, progress tracking, and personalized learning paths powered by ML.',
    tech: ['Next.js', 'FastAPI', 'Redis', 'Vercel'],
    image: 'bg-gradient-to-br from-chart-5/30 via-chart-5/10 to-transparent',
  },
  {
    title: 'RetailMax POS',
    category: 'Retail',
    description: 'Modern point-of-sale system with inventory management, customer analytics, and multi-location synchronization.',
    tech: ['React Native', 'Express', 'MySQL', 'Docker'],
    image: 'bg-gradient-to-br from-primary/30 via-chart-3/10 to-transparent',
  },
  {
    title: 'SecureVault Enterprise',
    category: 'Cybersecurity',
    description: 'Enterprise-grade password management and access control system with zero-knowledge encryption architecture.',
    tech: ['Rust', 'React', 'PostgreSQL', 'Kubernetes'],
    image: 'bg-gradient-to-br from-chart-3/30 via-chart-3/10 to-transparent',
  },
]

export default function Projects() {
  return (
    <div>
      {/* Hero */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
            Our Projects
          </h1>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Explore our portfolio of successful projects across various industries. Each solution is crafted with precision to meet unique business challenges.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="px-6 pb-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <div
                key={project.title}
                className="group rounded-xl border border-border bg-card overflow-hidden hover:border-primary/50 transition-all duration-300"
              >
                <div className={`h-48 ${project.image} relative`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-4xl font-bold text-foreground/10">{project.title[0]}</span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="text-xs font-semibold text-primary uppercase tracking-wider">
                    {project.category}
                  </div>
                  <h3 className="mt-2 text-xl font-semibold text-foreground">{project.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center rounded-md bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <button className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-primary/80 transition-colors">
                    View Case Study
                    <ExternalLink className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border bg-card/50 px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {[
              { value: '50+', label: 'Enterprise Projects' },
              { value: '12', label: 'Industries Served' },
              { value: '98%', label: 'Client Satisfaction' },
              { value: '5M+', label: 'End Users Reached' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-primary sm:text-4xl">{stat.value}</div>
                <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-foreground">Have a Project in Mind?</h2>
          <p className="mt-4 text-muted-foreground">
            {"Let's bring your vision to life. Our team is ready to tackle your next big challenge."}
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-base font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Start a Project
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
