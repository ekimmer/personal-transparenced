export default function BackgroundGraph({ year5value = 933130 }) {
  // 7 containers means 6 dividing lines + 2 edge borders = 8 vertical lines total
  // But we'll draw 6 internal dividers since edges are handled by container borders
  const containerCount = 7;
  
  // Generate 8 data points (year 0-7) with accelerating growth rate
  // Use year5value as seed for deterministic randomness
  const generateDataPoints = () => {
    const points = [];
    
    // Use year5value as seed for deterministic randomness
    const seed = year5value || 1000000;
    
    // Simple seeded random function for deterministic values
    const seededRandom = (index) => {
      // Create a pseudo-random value based on seed and index
      const x = Math.sin(seed + index) * 10000;
      return x - Math.floor(x);
    };
    
    for (let i = 0; i <= 7; i++) {
      // Accelerating growth: use quadratic/exponential growth
      // Year 0 starts low, accelerates to year 7
      const normalizedYear = i / 7; // 0 to 1
      
      // Exponential/quadratic growth curve
      // Using i^2 for accelerating growth
      const growthFactor = Math.pow(normalizedYear, 2.5); // 1.8 gives accelerating curve
      
      // Base range: start at ~20%, end at ~90%
      const baseValue = 20 + (growthFactor * 70);
      
      // Add deterministic randomness based on seed
      const randomVariation = (seededRandom(i) - 0.5) * 4; // ±2 variation
      
      const value = baseValue + randomVariation;
      // Clamp between 15 and 95
      points.push(Math.max(15, Math.min(95, value)));
    }
    
    return points;
  };
  
  const dataPoints = generateDataPoints();
  
  // X positions: left edge, then evenly spaced at container dividers, then right edge
  const getXPosition = (index) => {
    if (index === 0) return 0; // Year 0 at left edge
    if (index === 7) return 100; // Year 7 at right edge
    return (index / containerCount) * 100; // Years 1-6 at dividers
  };
  
  // Create path string for the line
  const createPath = () => {
    const pathParts = dataPoints.map((y, index) => {
      const x = getXPosition(index);
      // Invert Y (SVG has Y=0 at top, we want higher values at bottom)
      const svgY = 100 - y;
      return `${index === 0 ? 'M' : 'L'} ${x} ${svgY}`;
    });
    return pathParts.join(' ');
  };
  
  // Create path for filled area (line + bottom corners + close)
  const createAreaPath = () => {
    const linePath = createPath();
    const lastX = getXPosition(7);
    const firstX = getXPosition(0);
    // Add bottom-right corner, bottom edge, bottom-left corner, close path
    return `${linePath} L ${lastX} 100 L ${firstX} 100 Z`;
  };
  
  // Calculate year 5 position for the circle marker (outside SVG to maintain circular shape)
  const year5Index = 5;
  const year5XPercent = getXPosition(year5Index);
  const year5YPercent = 100 - dataPoints[year5Index];
  
  // Format the 5-year ROI value
  const formatROI = (value) => {
    return `$${Math.round(value).toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
  };
  
  return (
    <div className="absolute inset-0 z-0" style={{ backgroundColor: '#F5FBFF' }}>
      <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {/* Vertical grid lines */}
        {[...Array(containerCount - 1)].map((_, i) => {
          const position = ((i + 1) / containerCount) * 100;
          return (
            <line
              key={`grid-v-${i}`}
              x1={position}
              y1="0"
              x2={position}
              y2="100"
              stroke="#CEE9FB"
              strokeWidth=".1"
            />
          );
        })}
        
        {/* Filled area under the graph (integral-like background) */}
        <path
          d={createAreaPath()}
          fill="#E1EFF8"
        />
        
        {/* Graph line */}
        <path
          d={createPath()}
          stroke="#567E8E"
          strokeWidth=".4"
          fill="none"
        />
      </svg>
      
      {/* Vertical line from year 5 marker */}
      <div
        style={{
          position: 'absolute',
          left: `${year5XPercent}%`,
          top: 0,
          bottom: `${100 - year5YPercent}%`,
          width: '1px',
          backgroundColor: '#CEE9FB',
          pointerEvents: 'none',
        }}
      />
      
      {/* Year 5 marker - rendered outside SVG to maintain perfect circle */}
      <div
        style={{
          position: 'absolute',
          left: `${year5XPercent}%`,
          top: `${year5YPercent}%`,
          transform: 'translate(-50%, -50%)',
          width: '30px',
          height: '30px',
          borderRadius: '50%',
          backgroundColor: '#E1EFF8',
          border: '5px solid #1A4151',
          pointerEvents: 'none',
          zIndex: 2,
        }}
      />
      
      {/* Year 5 ROI Label */}
      <div
        style={{
          position: 'absolute',
          left: `${year5XPercent + 1}%`,
          top: `${Math.max(5, year5YPercent - 14)}%`,
          backgroundColor: '#ffffff',
          border: '1px solid #CEE9FB',
          borderRadius: '8px 8px 8px 0px',
          padding: '12px 16px',
          pointerEvents: 'none',
          zIndex: 3,
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
        }}
      >
        <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#1A4151', lineHeight: '1.2' }}>
          {formatROI(year5value)}
        </div>
        <div style={{ fontSize: '20px', color: '#64748b', marginTop: '4px' }}>
          ROI in 5 years
        </div>
      </div>
    </div>
  );
}
