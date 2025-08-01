// src/components/home/ServicesOverview.jsx
import { Database, Smartphone, Cloud, Brain } from 'lucide-react'
import Container from '../ui/Container'
import Section from '../ui/Section'
import Card from '../ui/Card'

const ServicesOverview = () => {
  const services = [
    {
      icon: Database,
      title: 'Custom Enterprise Applications',
      description: 'Scalable cloud architecture designed for high-performance business operations',
      technologies: ['React', 'Node.js', 'AWS', 'Microservices']
    },
    {
      icon: Smartphone,
      title: 'Progressive Web Applications',
      description: 'Native mobile experience with offline capabilities and enhanced performance',
      technologies: ['PWA', 'Flutter', 'React Native', 'iOS/Android']
    },
    {
      icon: Cloud,
      title: 'Cloud Infrastructure',
      description: 'Multi-cloud strategy with automated scaling and enterprise security',
      technologies: ['AWS', 'Azure', 'GCP', 'Kubernetes']
    },
    {
      icon: Brain,
      title: 'AI/ML Integration',
      description: 'Predictive analytics and intelligent decision-making systems',
      technologies: ['TensorFlow', 'PyTorch', 'ML Pipeline', 'Analytics']
    }
  ]

  return (
    <Section>
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-secondary-600 mb-4">
            Technology Excellence Framework
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Enterprise-grade solutions built with cutting-edge technologies and proven methodologies
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card key={index} hover className="p-6 text-center">
              <div className="w-16 h-16 bg-accent-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <service.icon className="w-8 h-8 text-accent-600" />
              </div>
              <h3 className="text-lg font-semibold text-secondary-600 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                {service.description}
              </p>
              <div className="flex flex-wrap gap-1 justify-center">
                {service.technologies.map((tech, techIndex) => (
                  <span 
                    key={techIndex}
                    className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  )
}

export default ServicesOverview