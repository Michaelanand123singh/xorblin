// src/components/common/Footer.jsx
import { Mail, Phone, MapPin, Linkedin, Twitter } from 'lucide-react'
import Container from '../ui/Container'

const Footer = () => {
  return (
    <footer className="bg-secondary-600 text-white">
      <Container>
        <div className="py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="md:col-span-2">
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-white font-bold text-lg">X</span>
                </div>
                <span className="text-xl font-bold">Xorblin</span>
              </div>
              <p className="text-gray-300 mb-4 max-w-md">
                Architecting the Digital Infrastructure of Tomorrow's Global Economy through secure, scalable technology solutions.
              </p>
              <div className="flex space-x-4">
                <Linkedin className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
                <Twitter className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              </div>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="font-semibold mb-4">Contact</h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <Phone className="w-4 h-4 mr-2 text-gray-400" />
                  <span className="text-sm text-gray-300">+91 7564854212</span>
                </div>
                <div className="flex items-center">
                  <Mail className="w-4 h-4 mr-2 text-gray-400" />
                  <span className="text-sm text-gray-300">hello@xorblin.com</span>
                </div>
                <div className="flex items-start">
                  <MapPin className="w-4 h-4 mr-2 text-gray-400 mt-0.5" />
                  <span className="text-sm text-gray-300">Bettiah, Bihar, India</span>
                </div>
              </div>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-semibold mb-4">Services</h3>
              <div className="space-y-2">
                <a href="#" className="block text-sm text-gray-300 hover:text-white transition-colors">Enterprise Software</a>
                <a href="#" className="block text-sm text-gray-300 hover:text-white transition-colors">Cybersecurity</a>
                <a href="#" className="block text-sm text-gray-300 hover:text-white transition-colors">Digital Transformation</a>
                <a href="#" className="block text-sm text-gray-300 hover:text-white transition-colors">Technology Consulting</a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-600 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-400">
              © 2025 Xorblin Pvt. Ltd. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  )
}

export default Footer