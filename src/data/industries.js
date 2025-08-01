// src/data/industries.js
export const industries = [
  {
    id: 'healthcare',
    name: 'Healthcare & Life Sciences',
    description: 'HIPAA-compliant solutions, telemedicine platforms, patient data security',
    compliance: ['HIPAA', 'FDA', 'GDPR'],
    icon: 'Heart'
  },
  {
    id: 'financial',
    name: 'Financial Services', 
    description: 'PCI DSS compliance, fintech platforms, regulatory reporting systems',
    compliance: ['PCI DSS', 'SOX', 'BASEL III'],
    icon: 'Banknote'
  },
  {
    id: 'government',
    name: 'Government & Defense',
    description: 'Security-cleared personnel, classified systems, FISMA compliance',
    compliance: ['FISMA', 'FedRAMP', 'NIST'],
    icon: 'Shield'
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing & Supply Chain',
    description: 'IoT integration, predictive maintenance, ERP systems',
    compliance: ['ISO 27001', 'IEC 62443'],
    icon: 'Factory'
  }
]