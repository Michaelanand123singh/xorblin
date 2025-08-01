// src/components/ui/Section.jsx
const Section = ({ children, className = '', id, background = 'white' }) => {
  const backgrounds = {
    white: 'bg-white',
    gray: 'bg-gray-50',
    dark: 'bg-secondary-600 text-white'
  }

  return (
    <section id={id} className={`py-16 lg:py-24 ${backgrounds[background]} ${className}`}>
      {children}
    </section>
  )
}

export default Section