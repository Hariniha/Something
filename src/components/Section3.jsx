import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import './Section3.css'

const Section3 = ({ direction }) => {
  const sectionRef = useRef(null)
  const heartRef = useRef(null)
  const textRef = useRef(null)
  const wordsRef = useRef([])

  useEffect(() => {
    const tl = gsap.timeline()

    // Section fade in
    tl.fromTo(sectionRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.8, ease: 'power2.out' }
    )

    // Broken heart mending animation
    tl.fromTo(heartRef.current,
      { scale: 0.5, opacity: 0, rotation: -45 },
      { scale: 1, opacity: 1, rotation: 0, duration: 2, ease: 'elastic.out(1, 0.3)' },
      '-=0.3'
    )

    // Word by word reveal
    wordsRef.current.forEach((word, i) => {
      tl.fromTo(word,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' },
        `-=${i === 0 ? 0 : 0.2}`
      )
    })
  }, [direction])

  const text = "I hurt you more… and I also got hurt along the way. Not because we didn't care, but because we cared deeply and didn't know how to protect each other."
  const words = text.split(' ')

  return (
    <div ref={sectionRef} className="section section-3">
      <div className="hands-bg">
        <img 
          src="https://images.unsplash.com/photo-1495567720989-cebdbdd97913?w=1200&h=800&fit=crop&q=80" 
          alt="Background" 
        />
      </div>

      <div className="section-content">
        <div ref={heartRef} className="mending-heart">
          <svg width="80" height="80" viewBox="0 0 24 24" fill="none" className="heart-left">
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" stroke="#d63447" strokeWidth="2"/>
            <path d="M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08L12 13.5l2.96-3.46a2.17 2.17 0 0 0 0-3.08L12 5Z" stroke="#d63447" strokeWidth="2"/>
          </svg>
          <span className="heart-connecting">→</span>
          <svg width="80" height="80" viewBox="0 0 24 24" fill="#d63447" className="heart-right">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </div>

        <p ref={textRef} className="body-text truth-text">
          {words.map((word, i) => (
            <span
              key={i}
              ref={el => wordsRef.current[i] = el}
              className="word"
            >
              {word}{' '}
            </span>
          ))}
        </p>
      </div>
    </div>
  )
}

export default Section3
