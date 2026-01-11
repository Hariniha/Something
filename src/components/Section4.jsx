import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import './Section4.css'

const Section4 = ({ direction }) => {
  const sectionRef = useRef(null)
  const polaroidsRef = useRef([])
  const textRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline()

    // Section entrance
    tl.fromTo(sectionRef.current,
      { x: direction === 'right' ? '100%' : '-100%', opacity: 0 },
      { x: 0, opacity: 1, duration: 0.8, ease: 'power2.out' }
    )

    // Staggered polaroid animations
    polaroidsRef.current.forEach((polaroid, i) => {
      tl.fromTo(polaroid,
        { 
          y: 100, 
          opacity: 0, 
          rotation: i % 2 === 0 ? -20 : 20 
        },
        { 
          y: 0, 
          opacity: 1, 
          rotation: i % 2 === 0 ? -5 : 5,
          duration: 0.8, 
          ease: 'back.out(1.7)' 
        },
        `-=${i === 0 ? 0 : 0.4}`
      )
    })

    // Text fade in
    tl.fromTo(textRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power2.out' },
      '-=0.3'
    )
  }, [direction])

  const polaroidImages = [
    '/images/photo1.jpg',
    '/images/photo2.jpg',
    '/images/photo3.jpg',
    '/images/photo4.jpg'
  ]

  return (
    <div ref={sectionRef} className="section section-4">
      <div className="bokeh-bg">
        <img 
          src="https://images.unsplash.com/photo-1518568814500-bf0f8d125f46?w=1200&h=800&fit=crop&q=80" 
          alt="Bokeh background" 
        />
      </div>

      <div className="section-content">
        <div className="polaroid-grid">
          {polaroidImages.map((img, i) => (
            <div
              key={i}
              ref={el => polaroidsRef.current[i] = el}
              className="polaroid"
            >
              <div className="polaroid-image">
                <img src={img} alt={`Memory ${i + 1}`} />
              </div>
              <div className="polaroid-caption">
                {['The laughs', 'The comfort', 'Feeling safe', 'Just us'][i]}
              </div>
            </div>
          ))}
        </div>

        <p ref={textRef} className="body-text memory-text">
          "Sometimes when I think about us,<br />
          I don't miss the fights or the pain.<br />
          I miss <span className="highlight">us</span> — the laughs, the comfort,<br />
          the way we felt safe."
        </p>
      </div>
    </div>
  )
}

export default Section4
