// src/pages/Home.jsx
import HeroSection from '../components/home/HeroSection'
import ValueProposition from '../components/home/ValueProposition'
import ServicesOverview from '../components/home/ServicesOverview'
import IndustryExpertise from '../components/home/IndustryExpertise'
import PerformanceMetrics from '../components/home/PerformanceMetrics'
import ClientShowcase from '../components/home/ClientShowcase'
import NewsletterSignup from '../components/home/NewsletterSignup'

const Home = () => {
  return (
    <div className="overflow-hidden">
      <HeroSection />
      <ValueProposition />
      <ServicesOverview />
      <IndustryExpertise />
      <PerformanceMetrics />
      <ClientShowcase />
      <NewsletterSignup />
    </div>
  )
}

export default Home