import { useState, useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import AnimatedGiftBox from './icons/AnimatedGiftBox'
import './Section1.css'

const Section1 = ({ direction, onComplete }) => {
  const [isOpened, setIsOpened] = useState(false)
  const [isHovering, setIsHovering] = useState(false)
  const sectionRef = useRef(null)
  const textRef = useRef(null)
  const instructionRef = useRef(null)

  useEffect(() => {
    // Initial entrance animation
    gsap.fromTo(sectionRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1, ease: 'power2.out' }
    )

    // Instruction pulse
    gsap.to(instructionRef.current, {
      scale: 1.05,
      duration: 1.5,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut'
    })
  }, [])

  const handleGiftClick = () => {
    if (isOpened) return

    setIsOpened(true)

    // Hide instruction
    gsap.to(instructionRef.current, {
      opacity: 0,
      y: -20,
      duration: 0.5,
      ease: 'power2.in'
    })

    // Reveal text
    gsap.fromTo(textRef.current,
      { 
        opacity: 0, 
        scale: 0.5,
        y: 50 
      },
      { 
        opacity: 1, 
        scale: 1,
        y: 0,
        duration: 1.5,
        delay: 2,
        ease: 'elastic.out(1, 0.5)',
        onComplete: () => {
          // Notify parent to show navigation
          setTimeout(() => onComplete(), 500)
        }
      }
    )
  }

  return (
    <div ref={sectionRef} className="section section-1">
      <div className="section-content">
        {!isOpened && (
          <div ref={instructionRef} className="click-instruction">
            Click to Open
            
          </div>
        )}

        <div 
          className="gift-container"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          <AnimatedGiftBox 
            isOpen={isOpened} 
            onClick={handleGiftClick}
            isHovering={isHovering}
          />
        </div>

        {/* Anniversary Message */}
        <div ref={textRef} className="anniversary-message">
          <h1 className="elegant-text">Happy Love Anniversary</h1>
          <div className="heart-decoration">
            <svg width="60" height="60" viewBox="0 0 24 24" fill="#d63447" className="heart-icon">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="scattered-petals">
        {[...Array(12)].map((_, i) => (
          <svg 
            key={i}
            width="30" 
            height="30" 
            viewBox="0 0 24 24" 
            fill="#ffb6c1"
            className="decorative-petal"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`
            }}
          >
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
            <circle cx="12" cy="12" r="4"/>
          </svg>
        ))}
      </div>
    </div>
  )
}

export default Section1
