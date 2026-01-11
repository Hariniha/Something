const SproutIcon = ({ size = 24, color = "currentColor", className = "" }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path 
      d="M7 20h10" 
      stroke={color} 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    />
    <path 
      d="M10 20c0-4.4 3.6-8 8-8s8-3.6 8-8" 
      stroke={color} 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      transform="translate(-6, 0)"
    />
    <path 
      d="M14 20c0-4.4-3.6-8-8-8S-2 8.4-2 4" 
      stroke={color} 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      transform="translate(6, 0)"
    />
  </svg>
)

export default SproutIcon
