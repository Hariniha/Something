import { useEffect, useRef } from 'react'
import './RosePetals.css'

const RosePetals = () => {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    const petalCount = 30

    const createPetal = () => {
      const petal = document.createElement('div')
      petal.classList.add('rose-petal')
      
      // Random horizontal position
      petal.style.left = Math.random() * 100 + '%'
      
      // Random animation duration (8-15 seconds)
      const duration = 8 + Math.random() * 7
      petal.style.animationDuration = duration + 's'
      
      // Random delay
      petal.style.animationDelay = Math.random() * 5 + 's'
      
      // Random size
      const size = 10 + Math.random() * 15
      petal.style.width = size + 'px'
      petal.style.height = size + 'px'
      
      // Random rotation
      petal.style.transform = `rotate(${Math.random() * 360}deg)`
      
      container.appendChild(petal)
      
      // Remove after animation
      setTimeout(() => {
        if (petal.parentNode) {
          petal.remove()
        }
      }, (duration + 5) * 1000)
    }

    // Create initial petals
    for (let i = 0; i < petalCount; i++) {
      setTimeout(() => createPetal(), i * 200)
    }

    // Continuously create new petals
    const interval = setInterval(() => {
      createPetal()
    }, 800)

    return () => {
      clearInterval(interval)
    }
  }, [])

  return <div ref={containerRef} className="rose-petals-container" />
}

export default RosePetals
