import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import './Section6.css'

const Section6 = ({ direction }) => {
  const sectionRef = useRef(null)
  const textRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline()

    // Section entrance with upward movement
    tl.fromTo(sectionRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power2.out' }
    )

    // Text fade in
    tl.fromTo(textRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power2.out' },
      '-=0.5'
    )
  }, [direction])

  return (
    <div ref={sectionRef} className="section section-6">
      <div className="flowers-bg">
        <img 
          src="https://images.unsplash.com/photo-1518568814500-bf0f8d125f46?w=1200&h=800&fit=crop&q=80" 
          alt="Background" 
        />
      </div>

      <div className="section-content">
        <p ref={textRef} className="body-text hope-text">
          "I don't want perfection.<br />
          I just want <span className="highlight">effort</span>, <span className="highlight">honesty</span>, and <span className="highlight">you</span>.<br />
          <br />
          I really want our old us —<br />
          but stronger, wiser, kinder."
        </p>

        <div className="sparkles">
          {[...Array(10)].map((_, i) => (
            <svg
              key={i}
              className="sparkle"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="#ffd700"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`
              }}
            >
              <path d="M12 2l1.5 5.5L19 9l-5.5 1.5L12 16l-1.5-5.5L5 9l5.5-1.5L12 2z"/>
              <circle cx="12" cy="12" r="1.5"/>
            </svg>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Section6
