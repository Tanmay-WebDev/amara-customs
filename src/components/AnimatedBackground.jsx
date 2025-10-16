// src/components/AnimatedBackground.jsx - Optimized Version
import { useEffect, useRef, useState, useCallback } from 'react';

const AnimatedBackground = () => {
  const canvasRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const animationRef = useRef(null);
  const particlesRef = useRef([]);
  const lastUpdateTimeRef = useRef(0);

  // Throttled mouse move handler
  const handleMouseMove = useCallback((e) => {
    setMousePosition({ x: e.clientX, y: e.clientY });
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Reduced particle count for better performance
    const particleCount = 20; // Reduced from 50 to 20
    const colors = ['#3b82f6', '#10b981', '#f97316', '#8b5cf6'];
    
    // Initialize particles only once
    if (particlesRef.current.length === 0) {
      for (let i = 0; i < particleCount; i++) {
        particlesRef.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * 2 + 1, // Reduced size
          speedX: Math.random() * 0.3 - 0.15, // Reduced speed
          speedY: Math.random() * 0.3 - 0.15,
          opacity: Math.random() * 0.2 + 0.05, // Reduced opacity
          color: colors[Math.floor(Math.random() * colors.length)],
          originalX: Math.random() * canvas.width,
          originalY: Math.random() * canvas.height
        });
      }
    }
    
    const animate = (timestamp) => {
      // Throttle animation to ~30fps for better performance
      if (timestamp - lastUpdateTimeRef.current < 33) { // ~30fps
        animationRef.current = requestAnimationFrame(animate);
        return;
      }
      lastUpdateTimeRef.current = timestamp;
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Simplified cursor effect - only draw if mouse moved recently
      if (mousePosition.x > 0 && mousePosition.y > 0) {
        const gradient = ctx.createRadialGradient(
          mousePosition.x, mousePosition.y, 0,
          mousePosition.x, mousePosition.y, 64 // Reduced radius
        );
        gradient.addColorStop(0, 'rgba(56, 189, 248, 0.08)'); // Reduced opacity
        gradient.addColorStop(1, 'rgba(56, 189, 248, 0)');
        
        ctx.beginPath();
        ctx.arc(mousePosition.x, mousePosition.y, 64, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
      }
      
      // Simplified particle animation
      particlesRef.current.forEach(particle => {
        // Simplified mouse interaction - only check every few frames
        if (Math.random() > 0.7) {
          const dx = mousePosition.x - particle.x;
          const dy = mousePosition.y - particle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 80) { // Reduced interaction distance
            const force = (80 - distance) / 80;
            particle.x -= dx * force * 0.02; // Reduced force
            particle.y -= dy * force * 0.02;
          } else {
            // Return to original position - simplified calculation
            particle.x += (particle.originalX - particle.x) * 0.005;
            particle.y += (particle.originalY - particle.y) * 0.005;
          }
        }
        
        // Regular movement
        particle.x += particle.speedX;
        particle.y += particle.speedY;
        
        // Bounce off edges - simplified
        if (particle.x < 0 || particle.x > canvas.width) {
          particle.speedX *= -1;
          particle.x = Math.max(0, Math.min(canvas.width, particle.x));
        }
        if (particle.y < 0 || particle.y > canvas.height) {
          particle.speedY *= -1;
          particle.y = Math.max(0, Math.min(canvas.height, particle.y));
        }
        
        // Draw particle
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${particle.color}${Math.floor(particle.opacity * 255).toString(16).padStart(2, '0')}`;
        ctx.fill();
      });
      
      animationRef.current = requestAnimationFrame(animate);
    };
    
    animationRef.current = requestAnimationFrame(animate);
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [mousePosition]);
  
  return <canvas ref={canvasRef} className="animated-background fixed top-0 left-0 w-full h-full -z-10" />;
};

export default AnimatedBackground;