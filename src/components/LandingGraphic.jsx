import React from 'react';

export default function LandingGraphic() {
  return (
    <div className="w-full h-[48rem] bg-gradient-to-br from-blue-100 via-blue-200 to-blue-400 flex items-center justify-center relative overflow-hidden">
      {/* Blue gradient emanating from logo center - full coverage */}
      <div className="absolute inset-0">
        {/* Base layer to completely override background */}
        <div className="absolute inset-0 bg-gradient-radial from-blue-400/70 via-blue-300/50 to-blue-200/30"></div>
        
        {/* Concentric gradient layers */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-96 h-96 bg-gradient-radial from-blue-500/80 via-blue-400/50 to-blue-300/30 rounded-full"></div>
          <div className="absolute w-[32rem] h-[32rem] bg-gradient-radial from-blue-600/60 via-blue-500/40 to-blue-400/25 rounded-full"></div>
          <div className="absolute w-[48rem] h-[48rem] bg-gradient-radial from-blue-700/50 via-blue-600/35 to-blue-500/20 rounded-full"></div>
          <div className="absolute w-[64rem] h-[64rem] bg-gradient-radial from-blue-800/40 via-blue-700/25 to-blue-600/15 rounded-full"></div>
        </div>
      </div>

      {/* 3D Logo - improved transformation */}
      <div className="relative z-10">
        <svg 
          width="240" 
          height="240" 
          viewBox="0 0 200 200" 
          className="drop-shadow-2xl"
          style={{
            filter: 'drop-shadow(0 25px 50px rgba(0,0,0,0.4))',
            transform: 'perspective(1200px) rotateX(8deg) rotateY(-5deg) rotateZ(2deg) translateZ(50px)',
            transition: 'transform 0.3s ease-out'
          }}
        >
          {/* Outer Circle with 3D effect */}
          <defs>
            <linearGradient id="circleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF8C00" />
              <stop offset="50%" stopColor="#FF6B00" />
              <stop offset="100%" stopColor="#FF4500" />
            </linearGradient>
            <linearGradient id="barGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#87CEEB" />
              <stop offset="100%" stopColor="#4682B4" />
            </linearGradient>
            <linearGradient id="barGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#5F9EA0" />
              <stop offset="100%" stopColor="#2F4F4F" />
            </linearGradient>
            <linearGradient id="barGradient3" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4169E1" />
              <stop offset="100%" stopColor="#000080" />
            </linearGradient>
            <linearGradient id="tGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1E90FF" />
              <stop offset="100%" stopColor="#0000CD" />
            </linearGradient>
          </defs>
          
          {/* Circle shadow for 3D effect */}
          <circle 
            cx="100" 
            cy="100" 
            r="85" 
            fill="none" 
            stroke="rgba(0,0,0,0.2)" 
            strokeWidth="12" 
            strokeDasharray="520 80"
            transform="translate(3, 3)"
          />
          
          {/* Main circle with 3D effect */}
          <circle 
            cx="100" 
            cy="100" 
            r="85" 
            fill="none" 
            stroke="url(#circleGradient)" 
            strokeWidth="12" 
            strokeDasharray="520 80"
            strokeLinecap="round"
            style={{ filter: 'drop-shadow(0 5px 10px rgba(0,0,0,0.3))' }}
          />
          
          {/* 3D bars with shadows */}
          {/* Bar 1 shadow */}
          <rect x="68" y="75" width="12" height="25" fill="rgba(0,0,0,0.3)" transform="translate(2, 2)" rx="2" />
          {/* Bar 1 */}
          <rect x="70" y="73" width="12" height="25" fill="url(#barGradient1)" rx="2" 
                style={{ filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.2))' }} />
          
          {/* Bar 2 shadow */}
          <rect x="83" y="65" width="12" height="33" fill="rgba(0,0,0,0.3)" transform="translate(2, 2)" rx="2" />
          {/* Bar 2 */}
          <rect x="85" y="63" width="12" height="33" fill="url(#barGradient2)" rx="2" 
                style={{ filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.2))' }} />
          
          {/* Bar 3 shadow */}
          <rect x="98" y="55" width="12" height="41" fill="rgba(0,0,0,0.3)" transform="translate(2, 2)" rx="2" />
          {/* Bar 3 */}
          <rect x="100" y="53" width="12" height="41" fill="url(#barGradient3)" rx="2" 
                style={{ filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.2))' }} />
          
          {/* Letter T shadow */}
          <g transform="translate(2, 2)">
            <rect x="125" y="60" width="40" height="8" fill="rgba(0,0,0,0.3)" rx="4" />
            <rect x="143" y="68" width="8" height="35" fill="rgba(0,0,0,0.3)" rx="4" />
          </g>
          
          {/* Letter T with 3D effect */}
          <rect x="123" y="58" width="40" height="8" fill="url(#tGradient)" rx="4" 
                style={{ filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.2))' }} />
          <rect x="141" y="66" width="8" height="35" fill="url(#tGradient)" rx="4" 
                style={{ filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.2))' }} />
        </svg>
      </div>

      {/* Final blending layer */}
      <div className="absolute inset-0 bg-gradient-radial from-blue-400/20 via-blue-300/10 to-blue-200/5 scale-150"></div>
    </div>
  );
}
