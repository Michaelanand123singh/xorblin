// src/components/ui/Card.jsx
const Card = ({ children, className = '', hover = false }) => {
  return (
    <div className={`bg-white rounded-xl border border-gray-100 ${hover ? 'hover:shadow-lg hover:-translate-y-1' : 'shadow-sm'} transition-all duration-300 ${className}`}>
      {children}
    </div>
  )
}

export default Card