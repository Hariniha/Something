import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import './AnimatedGiftBox.css'

const AnimatedGiftBox = ({ isOpen, onClick, isHovering }) => {
  const boxRef = useRef(null)
  const lidRef = useRef(null)
  const ribbonRef = useRef(null)
  const bowRef = useRef(null)

  useEffect(() => {
    if (!isOpen && isHovering) {
      gsap.to(boxRef.current, {
        y: -10,
        duration: 0.3,
        ease: 'power2.out'
      })
    } else if (!isOpen) {
      gsap.to(boxRef.current, {
        y: 0,
        duration: 0.3,
        ease: 'power2.out'
      })
    }
  }, [isHovering, isOpen])

  useEffect(() => {
    if (isOpen) {
      // Ribbon disappears
      gsap.to([ribbonRef.current, bowRef.current], {
        opacity: 0,
        scale: 0,
        rotation: 360,
        duration: 0.8,
        ease: 'power2.in'
      })

      // Lid opens
      gsap.to(lidRef.current, {
        y: -80,
        rotation: -15,
        x: -20,
        duration: 1.5,
        delay: 0.5,
        ease: 'power2.out'
      })

      // Box shakes
      gsap.to(boxRef.current, {
        rotation: 3,
        yoyo: true,
        repeat: 5,
        duration: 0.1,
        delay: 0.3
      })
    }
  }, [isOpen])

  return (
    <svg
      ref={boxRef}
      width="300"
      height="300"
      viewBox="0 0 300 300"
      className="animated-gift-box"
      onClick={onClick}
      style={{ cursor: isOpen ? 'default' : 'pointer' }}
    >
      {/* Gift Box Base */}
      <g className="gift-box-base">
        <rect
          x="75"
          y="140"
          width="150"
          height="130"
          fill="#d63447"
          stroke="#a82a37"
          strokeWidth="3"
          rx="5"
        />
        <rect
          x="75"
          y="140"
          width="150"
          height="130"
          fill="url(#boxPattern)"
          opacity="0.2"
          rx="5"
        />
      </g>

      {/* Gift Lid */}
      <g ref={lidRef} className="gift-lid">
        <rect
          x="65"
          y="110"
          width="170"
          height="40"
          fill="#ff6b7a"
          stroke="#d63447"
          strokeWidth="3"
          rx="5"
        />
        <rect
          x="65"
          y="110"
          width="170"
          height="40"
          fill="url(#lidPattern)"
          opacity="0.3"
          rx="5"
        />
      </g>

      {/* Vertical Ribbon */}
      <g ref={ribbonRef} className="ribbon-vertical">
        <rect
          x="135"
          y="110"
          width="30"
          height="160"
          fill="#ffd700"
          stroke="#ffb700"
          strokeWidth="2"
        />
        <rect
          x="137"
          y="110"
          width="13"
          height="160"
          fill="#fff"
          opacity="0.3"
        />
      </g>

      {/* Horizontal Ribbon on Lid */}
      <g ref={ribbonRef} className="ribbon-horizontal">
        <rect
          x="65"
          y="120"
          width="170"
          height="20"
          fill="#ffd700"
          stroke="#ffb700"
          strokeWidth="2"
        />
        <rect
          x="65"
          y="122"
          width="170"
          height="8"
          fill="#fff"
          opacity="0.3"
        />
      </g>

      {/* Bow */}
      <g ref={bowRef} className="bow" transform="translate(150, 120)">
        {/* Left bow loop */}
        <ellipse
          cx="-25"
          cy="0"
          rx="20"
          ry="15"
          fill="#ffd700"
          stroke="#ffb700"
          strokeWidth="2"
        />
        {/* Right bow loop */}
        <ellipse
          cx="25"
          cy="0"
          rx="20"
          ry="15"
          fill="#ffd700"
          stroke="#ffb700"
          strokeWidth="2"
        />
        {/* Bow center */}
        <circle
          cx="0"
          cy="0"
          r="8"
          fill="#ff9500"
          stroke="#ffb700"
          strokeWidth="2"
        />
        {/* Bow ribbons */}
        <path
          d="M -8 8 L -15 25 L -10 26 L -5 10 Z"
          fill="#ffd700"
          stroke="#ffb700"
          strokeWidth="1"
        />
        <path
          d="M 8 8 L 15 25 L 10 26 L 5 10 Z"
          fill="#ffd700"
          stroke="#ffb700"
          strokeWidth="1"
        />
      </g>

      {/* Patterns */}
      <defs>
        <pattern id="boxPattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="10" cy="10" r="2" fill="#fff" />
        </pattern>
        <pattern id="lidPattern" x="0" y="0" width="15" height="15" patternUnits="userSpaceOnUse">
          <circle cx="7.5" cy="7.5" r="1.5" fill="#fff" />
        </pattern>
      </defs>

      {/* Sparkles */}
      {!isOpen && (
        <>
          <circle cx="50" cy="100" r="2" fill="#ffd700" opacity="0.6" className="sparkle sparkle-1" />
          <circle cx="250" cy="120" r="2" fill="#ffd700" opacity="0.6" className="sparkle sparkle-2" />
          <circle cx="70" cy="200" r="2" fill="#ffd700" opacity="0.6" className="sparkle sparkle-3" />
          <circle cx="230" cy="180" r="2" fill="#ffd700" opacity="0.6" className="sparkle sparkle-4" />
        </>
      )}
    </svg>
  )
}

export default AnimatedGiftBox
