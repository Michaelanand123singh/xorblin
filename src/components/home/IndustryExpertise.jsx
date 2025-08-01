// src/components/home/IndustryExpertise.jsx
import { Building2, Heart, Banknote, Shield, Factory, Truck } from 'lucide-react'
import Container from '../ui/Container'
import Section from '../ui/Section'
import Button from '../common/Button'

const IndustryExpertise = () => {
  const industries = [
    { icon: Heart, name: 'Healthcare & Life Sciences', compliance: 'HIPAA' },
    { icon: Banknote, name: 'Financial Services', compliance: 'PCI DSS' },
    { icon: Shield, name: 'Government & Defense', compliance: 'FISMA' },
    { icon: Factory, name: 'Manufacturing', compliance: 'IoT' },
    { icon: Truck, name: 'Transportation', compliance: 'Logistics' },
    { icon: Building2, name: 'Enterprise', compliance: 'SOX' }
  ]

  return (
    <Section id="industries" background="gray">
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-secondary-600 mb-4">
            Sector-Specific Excellence
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Mission-critical solutions across regulated industries with full compliance expertise
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {industries.map((industry, index) => (
            <div key={index} className="text-center group cursor-pointer">
              <div className="w-20 h-20 bg-white rounded-2xl shadow-sm group-hover:shadow-md flex items-center justify-center mx-auto mb-4 transition-all duration-300 group-hover:-translate-y-1">
                <industry.icon className="w-8 h-8 text-primary-500" />
              </div>
              <h3 className="font-medium text-secondary-600 text-sm mb-1">
                {industry.name}
              </h3>
              <span className="text-xs text-success-600 bg-success-50 px-2 py-1 rounded">
                {industry.compliance}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-6">
            Trusted by industry leaders worldwide for mission-critical implementations
          </p>
          <Button variant="secondary">
            View Industry Case Studies
          </Button>
        </div>
      </Container>
    </Section>
  )
}

export default IndustryExpertise