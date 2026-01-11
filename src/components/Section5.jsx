import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import './Section5.css'

const Section5 = ({ direction }) => {
  const sectionRef = useRef(null)
  const questionRef = useRef(null)
  const subtextRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline()

    // Section entrance
    tl.fromTo(sectionRef.current,
      { x: direction === 'right' ? '100%' : '-100%', opacity: 0 },
      { x: 0, opacity: 1, duration: 0.8, ease: 'power2.out' }
    )

    // Question pulse animation
    tl.fromTo(questionRef.current,
      { scale: 0.8, opacity: 0 },
      { 
        scale: 1, 
        opacity: 1, 
        duration: 1.2, 
        ease: 'elastic.out(1, 0.5)' 
      },
      '-=0.5'
    )

    // Subtext fade in
    tl.fromTo(subtextRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power2.out' },
      '-=0.3'
    )

    // Continuous pulse
    gsap.to(questionRef.current, {
      scale: 1.05,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut'
    })
  }, [direction])

  return (
    <div ref={sectionRef} className="section section-5">
      <div className="sunrise-bg">
        <img 
          src="https://images.unsplash.com/photo-1495567720989-cebdbdd97913?w=1200&h=800&fit=crop&q=80" 
          alt="Sunrise" 
        />
      </div>

      <div className="section-content">
        <h2 ref={questionRef} className="elegant-text question-text">
          Can we restart?
        </h2>

        <p ref={subtextRef} className="body-text subtext">
          Not to forget what hurt us,<br />
          but to fix what broke — together.
        </p>

        <div className="light-rays">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="light-ray"
              style={{ 
                animationDelay: `${i * 0.2}s`,
                left: `${20 + i * 15}%`
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Section5
