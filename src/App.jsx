import { useState, useEffect } from 'react'
import './App.css'
import Navigation from './components/Navigation'
import RosePetals from './components/RosePetals'
import Section1 from './components/Section1'
import Section2 from './components/Section2'
import Section3 from './components/Section3'
import Section4 from './components/Section4'
import Section5 from './components/Section5'
import Section6 from './components/Section6'
import Section7 from './components/Section7'
import GiftIcon from './components/icons/GiftIcon'
import MailIcon from './components/icons/MailIcon'
import HeartBrokenIcon from './components/icons/HeartBrokenIcon'
import ImageIcon from './components/icons/ImageIcon'
import HelpCircleIcon from './components/icons/HelpCircleIcon'
import SproutIcon from './components/icons/SproutIcon'
import HeartIcon from './components/icons/HeartIcon'

const sections = [
  { id: 1, icon: GiftIcon, component: Section1 },
  { id: 2, icon: MailIcon, component: Section2 },
  { id: 3, icon: HeartBrokenIcon, component: Section3 },
  { id: 4, icon: ImageIcon, component: Section4 },
  { id: 5, icon: HelpCircleIcon, component: Section5 },
  { id: 6, icon: SproutIcon, component: Section6 },
  { id: 7, icon: HeartIcon, component: Section7 }
]

function App() {
  const [currentSection, setCurrentSection] = useState(1)
  const [showNavigation, setShowNavigation] = useState(false)
  const [direction, setDirection] = useState('right')

  const goToSection = (sectionNumber) => {
    if (sectionNumber < 1 || sectionNumber > sections.length) return
    setDirection(sectionNumber > currentSection ? 'right' : 'left')
    setCurrentSection(sectionNumber)
  }

  const nextSection = () => {
    if (currentSection < sections.length) {
      goToSection(currentSection + 1)
    }
  }

  const prevSection = () => {
    if (currentSection > 1) {
      goToSection(currentSection - 1)
    }
  }

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') nextSection()
      if (e.key === 'ArrowLeft') prevSection()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [currentSection])

  const CurrentComponent = sections[currentSection - 1].component

  return (
    <div className="app">
      <RosePetals />
      
      <div className="sections-container">
        <CurrentComponent 
          direction={direction}
          onComplete={() => setShowNavigation(true)}
        />
      </div>

      {showNavigation && (
        <Navigation
          currentSection={currentSection}
          totalSections={sections.length}
          onNext={nextSection}
          onPrev={prevSection}
          onDotClick={goToSection}
          sections={sections}
        />
      )}
    </div>
  )
}

export default App
