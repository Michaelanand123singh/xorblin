// src/components/home/ValueProposition.jsx
import { Code, Shield, Cpu, Users } from 'lucide-react'
import Container from '../ui/Container'
import Section from '../ui/Section'
import Card from '../ui/Card'

const ValueProposition = () => {
  const propositions = [
    {
      icon: Code,
      title: 'Enterprise Software Engineering',
      description: 'Full-stack enterprise application development with scalable cloud architecture',
      impact: 'Reduce operational costs by 40% while improving system performance by 300%'
    },
    {
      icon: Shield,
      title: 'Advanced Cybersecurity Operations',
      description: 'Comprehensive security assessment, penetration testing, and risk mitigation strategies',
      impact: 'Prevent potential financial losses averaging $4.35M per data breach incident'
    },
    {
      icon: Cpu,
      title: 'Strategic Technology Consulting',
      description: 'C-suite advisory for digital transformation initiatives and technology roadmap development',
      impact: 'Accelerate time-to-market by 60% through strategic technology adoption'
    },
    {
      icon: Users,
      title: 'Dedicated Team Excellence',
      description: 'Project-based delivery and hybrid engagement structures for maximum flexibility',
      impact: 'Achieve 98% client satisfaction through dedicated team collaboration'
    }
  ]

  return (
    <Section id="services" background="gray">
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-secondary-600 mb-4">
            Why Global Enterprises Choose Xorblin
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Our proven methodology has enabled 200+ organizations to achieve sustainable digital transformation while maintaining the highest security standards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {propositions.map((prop, index) => (
            <Card key={index} hover className="p-8">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                    <prop.icon className="w-6 h-6 text-primary-600" />
                  </div>
                </div>
                <div className="ml-6">
                  <h3 className="text-xl font-semibold text-secondary-600 mb-3">
                    {prop.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {prop.description}
                  </p>
                  <div className="text-sm font-medium text-success-600 bg-success-50 px-3 py-1 rounded-md inline-block">
                    {prop.impact}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  )
}

export default ValueProposition