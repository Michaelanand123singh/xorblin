// src/components/home/ClientShowcase.jsx
import { Quote } from 'lucide-react'
import Container from '../ui/Container'
import Section from '../ui/Section'
import Card from '../ui/Card'
import Button from '../common/Button'

const ClientShowcase = () => {
  const testimonials = [
    {
      quote: "Xorblin transformed our digital infrastructure, reducing operational costs by 65% while achieving zero security incidents over 24 months.",
      author: "Chief Technology Officer",
      company: "Fortune 500 Healthcare Organization",
      metrics: "65% cost reduction, 99.99% uptime"
    },
    {
      quote: "Their advanced cybersecurity operations prevented $15M in potential losses through proactive threat detection and response.",
      author: "Chief Information Security Officer", 
      company: "Global Investment Banking Institution",
      metrics: "$15M loss prevention, 99.8% threat reduction"
    },
    {
      quote: "The predictive maintenance platform delivered $8.5M in annual savings and 35% reduction in unplanned downtime.",
      author: "Director of Operations",
      company: "Global Manufacturing Conglomerate", 
      metrics: "$8.5M savings, 35% downtime reduction"
    }
  ]

  return (
    <Section background="gray">
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-secondary-600 mb-4">
            Trusted by Industry Leaders Worldwide
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Fortune 500 companies rely on our expertise for mission-critical digital transformation
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-8 relative">
              <Quote className="w-8 h-8 text-primary-500 mb-4" />
              <p className="text-gray-600 mb-6 leading-relaxed">
                "{testimonial.quote}"
              </p>
              <div className="border-t border-gray-100 pt-4">
                <div className="font-semibold text-secondary-600 mb-1">
                  {testimonial.author}
                </div>
                <div className="text-sm text-gray-500 mb-2">
                  {testimonial.company}
                </div>
                <div className="text-sm font-medium text-success-600 bg-success-50 px-3 py-1 rounded-md inline-block">
                  {testimonial.metrics}
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-6">
            98% client retention rate • 340% average project ROI • 99.2% on-time delivery
          </p>
          <Button variant="primary">
            View Enterprise Portfolio
          </Button>
        </div>
      </Container>
    </Section>
  )
}

export default ClientShowcase