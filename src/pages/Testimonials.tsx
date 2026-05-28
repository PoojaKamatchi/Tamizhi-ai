import { Link } from 'react-router-dom'
import { Quote, Star, ArrowRight } from 'lucide-react'

const testimonials = [
  {
    quote: "Tamizhi Ai transformed our entire digital infrastructure. Their team delivered a solution that exceeded our expectations and scaled perfectly with our growth.",
    author: 'Sarah Chen',
    role: 'CTO',
    company: 'TechCorp Industries',
    rating: 5,
  },
  {
    quote: "Working with Tamizhi Ai was a game-changer for our startup. They understood our vision and built a platform that helped us secure our Series A funding.",
    author: 'Michael Rodriguez',
    role: 'Founder & CEO',
    company: 'InnovateLab',
    rating: 5,
  },
  {
    quote: "The cybersecurity audit and implementation they provided gave us peace of mind. Their expertise in security is unmatched in the industry.",
    author: 'Emily Watson',
    role: 'VP of Engineering',
    company: 'SecureNet Financial',
    rating: 5,
  },
  {
    quote: "Their cloud migration strategy saved us 40% on infrastructure costs while improving our application performance by 3x. Incredible results.",
    author: 'David Park',
    role: 'Director of IT',
    company: 'CloudScale Solutions',
    rating: 5,
  },
  {
    quote: "The AI-powered analytics dashboard they built has revolutionized how we make business decisions. Data-driven insights at our fingertips.",
    author: 'Jennifer Liu',
    role: 'Chief Data Officer',
    company: 'DataFlow Analytics',
    rating: 5,
  },
  {
    quote: "From concept to deployment, Tamizhi Ai was a true partner. Their agile approach and constant communication made the entire process smooth.",
    author: 'Robert Thompson',
    role: 'Product Manager',
    company: 'Enterprise Solutions Inc',
    rating: 5,
  },
]

const stats = [
  { value: '4.9/5', label: 'Average Rating' },
  { value: '150+', label: 'Client Reviews' },
  { value: '98%', label: 'Would Recommend' },
  { value: '95%', label: 'Return Clients' },
]

export default function Testimonials() {
  return (
    <div>
      {/* Hero */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
            What Our Clients Say
          </h1>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            {"Don't just take our word for it. Here's what our clients have to say about working with Tamizhi Ai."}
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border bg-card/50 px-6 py-12 lg:px-8">
        <div className="mx-auto max-w-7xl">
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

      {/* Testimonials Grid */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="relative rounded-xl border border-border bg-card p-8 hover:border-primary/50 transition-all duration-300"
              >
                <Quote className="h-8 w-8 text-primary/20" />
                <div className="mt-4 flex gap-0.5">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  {`"${testimonial.quote}"`}
                </p>
                <div className="mt-6 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <span className="text-lg font-semibold text-primary">
                      {testimonial.author.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">{testimonial.author}</div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.role}, {testimonial.company}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Testimonial */}
      <section className="px-6 pb-24 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-8 sm:p-12">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
            <div className="relative">
              <Quote className="h-12 w-12 text-primary/30" />
              <p className="mt-6 text-xl text-foreground leading-relaxed sm:text-2xl">
                {"\"Tamizhi Ai isn't just a vendor—they're a strategic partner. Their team embedded themselves in our organization, understood our challenges, and delivered a solution that has fundamentally changed how we operate. The ROI has been phenomenal.\""}
              </p>
              <div className="mt-8 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary">
                  <span className="text-xl font-semibold text-primary-foreground">AK</span>
                </div>
                <div>
                  <div className="font-semibold text-foreground text-lg">Amanda Kim</div>
                  <div className="text-muted-foreground">CEO, GlobalTech Enterprises</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border bg-card/50 px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-foreground">Ready to Join Our Success Stories?</h2>
          <p className="mt-4 text-muted-foreground">
            {"Let's discuss how we can help transform your business with innovative IT solutions."}
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-base font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Start Your Journey
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
