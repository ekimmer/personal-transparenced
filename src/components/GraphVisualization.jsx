import { useEffect, useRef } from 'react';

const GraphVisualization = ({ className = "" }) => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const dimensionsRef = useRef({ width: 0, height: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationId;

    // Graph data structure
    const nodes = [
      { id: 0, x: 0.2, y: 0.3, label: 'Data', type: 'data' },
      { id: 1, x: 0.4, y: 0.2, label: 'Analysis', type: 'process' },
      { id: 2, x: 0.6, y: 0.3, label: 'Insights', type: 'output' },
      { id: 3, x: 0.3, y: 0.6, label: 'Tutors', type: 'user' },
      { id: 4, x: 0.5, y: 0.6, label: 'Students', type: 'user' },
      { id: 5, x: 0.7, y: 0.6, label: 'Parents', type: 'user' },
      { id: 6, x: 0.8, y: 0.4, label: 'Reports', type: 'output' },
      { id: 7, x: 0.1, y: 0.5, label: 'Sessions', type: 'data' },
      { id: 8, x: 0.9, y: 0.2, label: 'Dashboard', type: 'output' }
    ];

    const edges = [
      { from: 0, to: 1, weight: 0.8 },
      { from: 1, to: 2, weight: 0.9 },
      { from: 2, to: 6, weight: 0.7 },
      { from: 2, to: 8, weight: 0.8 },
      { from: 3, to: 1, weight: 0.6 },
      { from: 4, to: 1, weight: 0.7 },
      { from: 5, to: 1, weight: 0.5 },
      { from: 7, to: 0, weight: 0.9 },
      { from: 1, to: 3, weight: 0.4 },
      { from: 1, to: 4, weight: 0.5 },
      { from: 1, to: 5, weight: 0.3 }
    ];

    // Animation state
    let time = 0;
    const nodeRadius = 8;
    const pulseRadius = 12;

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = rect.width + 'px';
      canvas.style.height = rect.height + 'px';
      ctx.scale(dpr, dpr);
      dimensionsRef.current = { width: rect.width, height: rect.height };
    };

    const drawNode = (node, isActive = false) => {
      const x = node.x * dimensionsRef.current.width;
      const y = node.y * dimensionsRef.current.height;
      
      // Node colors based on type
      const colors = {
        data: { fill: '#0ea5e9', stroke: '#0284c7' },
        process: { fill: '#7c3aed', stroke: '#6b21a8' },
        output: { fill: '#10b981', stroke: '#059669' },
        user: { fill: '#f97316', stroke: '#ea580c' }
      };

      const color = colors[node.type] || colors.data;

      // Pulse effect for active nodes
      if (isActive) {
        ctx.beginPath();
        ctx.arc(x, y, pulseRadius + Math.sin(time * 0.01) * 4, 0, Math.PI * 2);
        ctx.fillStyle = color.fill + '20';
        ctx.fill();
      }

      // Node circle
      ctx.beginPath();
      ctx.arc(x, y, nodeRadius, 0, Math.PI * 2);
      ctx.fillStyle = color.fill;
      ctx.fill();
      ctx.strokeStyle = color.stroke;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Node label
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(node.label, x, y);
    };

    const drawEdge = (edge, isActive = false) => {
      const fromNode = nodes[edge.from];
      const toNode = nodes[edge.to];
      
      const x1 = fromNode.x * dimensionsRef.current.width;
      const y1 = fromNode.y * dimensionsRef.current.height;
      const x2 = toNode.x * dimensionsRef.current.width;
      const y2 = toNode.y * dimensionsRef.current.height;

      // Edge color and opacity based on weight and activity
      const opacity = isActive ? 0.8 : 0.3 + edge.weight * 0.4;
      const width = isActive ? 3 : 1 + edge.weight;

      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = `rgba(14, 165, 233, ${opacity})`;
      ctx.lineWidth = width;
      ctx.stroke();

      // Animated pulse along edge
      if (isActive) {
        const progress = (Math.sin(time * 0.005) + 1) / 2;
        const pulseX = x1 + (x2 - x1) * progress;
        const pulseY = y1 + (y2 - y1) * progress;
        
        ctx.beginPath();
        ctx.arc(pulseX, pulseY, 3, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
      }
    };

    const animate = () => {
      if (!dimensionsRef.current.width || !dimensionsRef.current.height) return;

      ctx.clearRect(0, 0, dimensionsRef.current.width, dimensionsRef.current.height);

      // Draw edges
      edges.forEach((edge, index) => {
        const isActive = Math.sin(time * 0.003 + index) > 0.7;
        drawEdge(edge, isActive);
      });

      // Draw nodes
      nodes.forEach((node, index) => {
        const isActive = Math.sin(time * 0.002 + index * 0.5) > 0.5;
        drawNode(node, isActive);
      });

      time += 1;
      animationId = requestAnimationFrame(animate);
    };

    const startAnimation = () => {
      if (animationId) cancelAnimationFrame(animationId);
      animate();
    };

    // Initialize
    resizeCanvas();
    startAnimation();

    // Event listeners
    window.addEventListener('resize', resizeCanvas);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationId) cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full ${className}`}
      style={{ 
        background: 'transparent',
        pointerEvents: 'none'
      }}
    />
  );
};

export default GraphVisualization;

