import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import './Section7.css'

const Section7 = ({ direction }) => {
  const sectionRef = useRef(null)
  const textRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline()

    // Final section gentle fade
    tl.fromTo(sectionRef.current,
      { opacity: 0, scale: 0.95 },
      { opacity: 1, scale: 1, duration: 1.5, ease: 'power2.out' }
    )

    // Text reveal
    tl.fromTo(textRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.5, ease: 'power2.out' },
      '-=0.5'
    )

    // Background fade to soft white
    gsap.to(sectionRef.current, {
      background: '#ffffff',
      duration: 3,
      ease: 'power1.out'
    })
  }, [direction])

  return (
    <div ref={sectionRef} className="section section-7">
      <div className="section-content">
        <div ref={textRef} className="final-message">
          <h2 className="elegant-text anniversary-title">
            Happy Love Anniversary Mine
          </h2>
          <p className="body-text closing-text">
            I'm here… if you are.
          </p>
          <p className="body-text forever-text">
            Kiran and Harini 
          </p>
          <p className="body-text credit-text">
            Created by your gurl with full of love
          </p>
        </div>

        <div className="floating-hearts">
          {[...Array(15)].map((_, i) => (
            <svg
              key={i}
              className="floating-heart"
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="#ff6b7a"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${5 + Math.random() * 5}s`
              }}
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Section7
