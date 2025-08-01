// src/components/home/NewsletterSignup.jsx
import { Mail, ArrowRight } from 'lucide-react'
import Container from '../ui/Container'
import Section from '../ui/Section'
import Button from '../common/Button'

const NewsletterSignup = () => {
  return (
    <Section>
      <Container>
        <div className="bg-gradient-to-r from-primary-500 to-accent-500 rounded-2xl p-8 lg:p-12 text-white text-center">
          <div className="max-w-3xl mx-auto">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Mail className="w-8 h-8" />
            </div>
            
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              C-Suite Technology Intelligence Briefing
            </h2>
            
            <p className="text-lg text-primary-100 mb-8">
              Monthly insights on emerging technologies, cybersecurity threats, and digital transformation strategies from our senior consultants.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your executive email"
                className="flex-1 px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <Button variant="secondary" className="bg-white text-primary-500 hover:bg-gray-100">
                Subscribe
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
            
            <p className="text-sm text-primary-200 mt-4">
              Join 2,500+ technology leaders receiving strategic intelligence
            </p>
          </div>
        </div>
      </Container>
    </Section>
  )
}

export default NewsletterSignup
