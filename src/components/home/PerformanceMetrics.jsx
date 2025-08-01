// src/components/home/PerformanceMetrics.jsx
import { TrendingUp, Clock, Shield, Users } from 'lucide-react'
import Container from '../ui/Container'
import Section from '../ui/Section'

const PerformanceMetrics = () => {
  const metrics = [
    {
      icon: TrendingUp,
      value: '99.9%',
      label: 'System Uptime',
      description: 'Across all deployed solutions'
    },
    {
      icon: Clock,
      value: '45 Days',
      label: 'Delivery Acceleration',
      description: 'Average project timeline reduction'
    },
    {
      icon: Shield,
      value: 'Zero',
      label: 'Security Breaches',
      description: 'In systems under our management'
    },
    {
      icon: Users,
      value: '200+',
      label: 'Enterprise Projects',
      description: 'Successfully delivered worldwide'
    }
  ]

  return (
    <Section className="bg-secondary-600 text-gray">
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Quantifiable Results. Proven Excellence.
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Our track record speaks for itself with consistent delivery of measurable business outcomes
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {metrics.map((metric, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-primary-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <metric.icon className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl font-bold mb-2">{metric.value}</div>
              <div className="text-xl font-semibold text-gray-200 mb-2">{metric.label}</div>
              <div className="text-sm text-gray-400">{metric.description}</div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  )
}

export default PerformanceMetrics