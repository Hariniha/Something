import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import './Section2.css'

const Section2 = ({ direction }) => {
  const sectionRef = useRef(null)
  const heartRef = useRef(null)
  const textRef = useRef(null)
  const particlesRef = useRef([])

  useEffect(() => {
    const tl = gsap.timeline()

    // Section entrance
    tl.fromTo(sectionRef.current,
      { x: direction === 'right' ? '100%' : '-100%', opacity: 0 },
      { x: 0, opacity: 1, duration: 0.8, ease: 'power2.out' }
    )

    // Heart glow animation
    tl.fromTo(heartRef.current,
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1, ease: 'elastic.out(1, 0.5)' },
      '-=0.3'
    )

    // Text fade in
    tl.fromTo(textRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power2.out' },
      '-=0.5'
    )

    // Floating particles animation
    particlesRef.current.forEach((particle, i) => {
      gsap.to(particle, {
        y: -50,
        x: (i % 2 === 0 ? 30 : -30),
        opacity: 0,
        duration: 3 + Math.random() * 2,
        repeat: -1,
        delay: i * 0.3,
        ease: 'power1.out'
      })
    })

    // Continuous heart glow
    gsap.to(heartRef.current, {
      scale: 1.2,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut'
    })
  }, [direction])

  return (
    <div ref={sectionRef} className="section section-2">
      <div className="love-letter-bg">
        <img 
          src="https://images.unsplash.com/photo-1495567720989-cebdbdd97913?w=1200&h=800&fit=crop&q=80" 
          alt="Love background" 
        />
      </div>

      <div className="section-content">
        <div ref={heartRef} className="glowing-heart">
          <svg width="120" height="120" viewBox="0 0 24 24" fill="#d63447">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </div>

        <p ref={textRef} className="body-text love-message">
          "No matter what we went through,<br />
          loving you was never a mistake."
        </p>

        {/* Floating heart particles */}
        <div className="heart-particles">
          {[...Array(8)].map((_, i) => (
            <svg
              key={i}
              ref={el => particlesRef.current[i] = el}
              className="heart-particle"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="#ff6b7a"
              style={{
                left: `${20 + i * 10}%`,
                bottom: '10%'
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

export default Section2
