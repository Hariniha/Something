import './Navigation.css'

const Navigation = ({ currentSection, totalSections, onNext, onPrev, onDotClick, sections }) => {
  return (
    <div className="navigation">
      {/* Left Arrow */}
      <button
        className={`nav-arrow nav-arrow-left ${currentSection === 1 ? 'disabled' : ''}`}
        onClick={onPrev}
        disabled={currentSection === 1}
        aria-label="Previous section"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      {/* Progress Indicators */}
      <div className="progress-indicators">
        {sections.map((section) => {
          const IconComponent = section.icon
          return (
            <button
              key={section.id}
              className={`progress-dot ${currentSection === section.id ? 'active' : ''}`}
              onClick={() => onDotClick(section.id)}
              aria-label={`Go to section ${section.id}`}
              title={`Section ${section.id}`}
            >
              <IconComponent 
                size={24} 
                color={currentSection === section.id ? '#ffffff' : '#d63447'}
                filled={section.id === 7 && currentSection === section.id}
                className="dot-icon"
              />
            </button>
          )
        })}
      </div>

      {/* Right Arrow */}
      <button
        className={`nav-arrow nav-arrow-right ${currentSection === totalSections ? 'disabled' : ''}`}
        onClick={onNext}
        disabled={currentSection === totalSections}
        aria-label="Next section"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
    </div>
  )
}

export default Navigation
