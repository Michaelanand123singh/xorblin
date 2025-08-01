// src/components/home/HeroSection.jsx
import { ArrowRight, Shield, Zap, Globe, CheckCircle, Award, Users } from 'lucide-react'
import Button from '../common/Button'
import Badge from '../ui/Badge'
import Container from '../ui/Container'
import Section from '../ui/Section'

const HeroSection = () => {
  return (
    <Section className="pt-20 bg-gradient-to-br from-gray-50 to-white">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-xl">
            <div className="flex items-center mb-6">
              <Badge variant="primary" className="mr-4">Fresh Innovation</Badge>
              <div className="flex items-center text-sm text-gray-500">
                <Award className="w-4 h-4 mr-1" />
                <span>Industry Veterans</span>
              </div>
            </div>
            
            <h1 className="text-4xl lg:text-5xl font-bold text-secondary-600 mb-6 leading-tight">
              Transform Your Business.
              <span className="text-primary-500 block">Grow Your Revenue.</span>
              <span className="text-secondary-600 block text-3xl lg:text-4xl font-semibold mt-2">
                Leave Technology to Us.
              </span>
            </h1>
            
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Xorblin helps businesses like yours increase efficiency, reduce costs, and serve customers better through smart digital solutions. No tech headaches, just results.
            </p>

            <div className="bg-gray-50 rounded-lg p-4 mb-8">
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-success-500 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-gray-700">
                  <span className="font-semibold">Why Choose Us:</span> Our team includes former executives from major companies who understand both technology and business. We speak your language, not tech jargon.
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button variant="primary" size="lg" className="group">
                Let's Talk About Your Business
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="secondary" size="lg">
                See How We Help Businesses
              </Button>
            </div>

            <div className="text-xs text-gray-500 mb-6">
              Helping businesses in Retail, Healthcare, Professional Services, and Manufacturing
            </div>
            
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 pt-6 border-t border-gray-200">
              <div className="flex items-center">
                <Shield className="w-5 h-5 text-success-500 mr-2 flex-shrink-0" />
                <div>
                  <div className="text-sm font-semibold text-gray-800">Safe & Secure</div>
                  <div className="text-xs text-gray-600">Your data protected</div>
                </div>
              </div>
              <div className="flex items-center">
                <Zap className="w-5 h-5 text-success-500 mr-2 flex-shrink-0" />
                <div>
                  <div className="text-sm font-semibold text-gray-800">Quick Results</div>
                  <div className="text-xs text-gray-600">See improvements fast</div>
                </div>
              </div>
              <div className="flex items-center">
                <Users className="w-5 h-5 text-success-500 mr-2 flex-shrink-0" />
                <div>
                  <div className="text-sm font-semibold text-gray-800">Personal Service</div>
                  <div className="text-xs text-gray-600">Always here to help</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            {/* Main Stats Card */}
            <div className="bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl p-8 text-white shadow-2xl">
              <div className="space-y-6">
                <div className="text-center mb-6">
                  <div className="text-sm font-medium text-primary-100 uppercase tracking-wide">
                    What You Can Expect
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6">
                  <div className="flex items-center justify-between p-4 bg-white/10 rounded-lg backdrop-blur-sm">
                    <div>
                      <div className="text-3xl font-bold">More Sales</div>
                      <div className="text-primary-100">Better Customer Experience</div>
                      <div className="text-xs text-primary-200 mt-1">Happy customers buy more</div>
                    </div>
                    <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                      <Zap className="w-6 h-6" />
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 bg-white/10 rounded-lg backdrop-blur-sm">
                    <div>
                      <div className="text-3xl font-bold">Save Time</div>
                      <div className="text-primary-100">Automate Repetitive Tasks</div>
                      <div className="text-xs text-primary-200 mt-1">Focus on what matters most</div>
                    </div>
                    <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                      <Shield className="w-6 h-6" />
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 bg-white/10 rounded-lg backdrop-blur-sm">
                    <div>
                      <div className="text-3xl font-bold">Cut Costs</div>
                      <div className="text-primary-100">Reduce Manual Work</div>
                      <div className="text-xs text-primary-200 mt-1">More profit, less hassle</div>
                    </div>
                    <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                      <Globe className="w-6 h-6" />
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/20 text-center">
                  <div className="text-xs text-primary-200">
                    Simple solutions that actually work
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Success Badge */}
            <div className="absolute -top-4 -right-4 bg-white rounded-full p-3 shadow-lg border border-gray-200">
              <div className="text-center">
                <CheckCircle className="w-6 h-6 text-primary-500 mx-auto mb-1" />
                <div className="text-xs font-semibold text-gray-800">Proven</div>
                <div className="text-xs text-gray-600">Results</div>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 pt-8 border-t border-gray-200">
          <div className="text-center">
            <div className="text-sm font-medium text-gray-500 mb-4">
              What Makes Us Different
            </div>
            <div className="flex flex-wrap justify-center items-center gap-6 text-xs text-gray-600">
              <span className="flex items-center">
                <Shield className="w-4 h-4 mr-1" />
                No Long Contracts
              </span>
              <span className="flex items-center">
                <Shield className="w-4 h-4 mr-1" />
                Plain English Updates
              </span>
              <span className="flex items-center">
                <Shield className="w-4 h-4 mr-1" />
                Fixed Price Projects
              </span>
              <span className="flex items-center">
                <Shield className="w-4 h-4 mr-1" />
                Money-Back Guarantee
              </span>
              <span className="flex items-center">
                <Shield className="w-4 h-4 mr-1" />
                Local Support Team
              </span>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}

export default HeroSection