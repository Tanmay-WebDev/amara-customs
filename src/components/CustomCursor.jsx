// src/components/CustomCursor.jsx
import { useEffect, useRef, useState } from 'react';

const CustomCursor = () => {
  const canvasRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check if it's a mobile device
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth <= 768 || /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent));
    };

    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);

    // If it's mobile, don't initialize the cursor effect
    if (isMobile) {
      return () => {
        window.removeEventListener('resize', checkIsMobile);
      };
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Configuration
    const config = {
      debug: true,
      friction: 0.5,
      trails: 20,
      size: 50,
      dampening: 0.25,
      tension: 0.98,
    };

    let animationFrameId;
    let running = true;
    let frame = 1;
    const pos = { x: 0, y: 0 };
    const lines = [];
    
    // Node class for line points
    class Node {
      constructor() {
        this.x = 0;
        this.y = 0;
        this.vy = 0;
        this.vx = 0;
      }
    }

    // Oscillator class for color animation
    class Oscillator {
      constructor(options = {}) {
        this.phase = options.phase || 0;
        this.offset = options.offset || 0;
        this.frequency = options.frequency || 0.001;
        this.amplitude = options.amplitude || 1;
      }

      update() {
        this.phase += this.frequency;
        return this.offset + Math.sin(this.phase) * this.amplitude;
      }

      value() {
        return this.offset + Math.sin(this.phase) * this.amplitude;
      }
    }

    // Line class for cursor trail
    class Line {
      constructor(options = {}) {
        this.spring = options.spring + 0.1 * Math.random() - 0.02;
        this.friction = config.friction + 0.01 * Math.random() - 0.002;
        this.nodes = [];
        
        for (let i = 0; i < config.size; i++) {
          const node = new Node();
          node.x = pos.x;
          node.y = pos.y;
          this.nodes.push(node);
        }
      }

      update() {
        let spring = this.spring;
        const head = this.nodes[0];
        
        head.vx += (pos.x - head.x) * spring;
        head.vy += (pos.y - head.y) * spring;
        
        for (let i = 0, len = this.nodes.length; i < len; i++) {
          const node = this.nodes[i];
          
          if (i > 0) {
            const prevNode = this.nodes[i - 1];
            node.vx += (prevNode.x - node.x) * spring;
            node.vy += (prevNode.y - node.y) * spring;
            node.vx += prevNode.vx * config.dampening;
            node.vy += prevNode.vy * config.dampening;
          }
          
          node.vx *= this.friction;
          node.vy *= this.friction;
          node.x += node.vx;
          node.y += node.vy;
          
          spring *= config.tension;
        }
      }

      draw() {
        let x = this.nodes[0].x;
        let y = this.nodes[0].y;
        
        ctx.beginPath();
        ctx.moveTo(x, y);
        
        for (let i = 1, len = this.nodes.length - 2; i < len; i++) {
          const node = this.nodes[i];
          const nextNode = this.nodes[i + 1];
          const cpx = 0.5 * (node.x + nextNode.x);
          const cpy = 0.5 * (node.y + nextNode.y);
          ctx.quadraticCurveTo(node.x, node.y, cpx, cpy);
        }
        
        const lastNode = this.nodes[this.nodes.length - 2];
        const tailNode = this.nodes[this.nodes.length - 1];
        ctx.quadraticCurveTo(lastNode.x, lastNode.y, tailNode.x, tailNode.y);
        ctx.stroke();
        ctx.closePath();
      }
    }

    // Initialize lines
    const initLines = () => {
      lines.length = 0;
      for (let i = 0; i < config.trails; i++) {
        lines.push(new Line({ spring: 0.4 + (i / config.trails) * 0.025 }));
      }
    };

    // Handle mouse movement
    const handleMouseMove = (e) => {
      if (e.touches) {
        pos.x = e.touches[0].pageX;
        pos.y = e.touches[0].pageY;
      } else {
        pos.x = e.clientX;
        pos.y = e.clientY;
      }
      e.preventDefault();
    };

    // Handle touch movement
    const handleTouchMove = (e) => {
      if (e.touches.length === 1) {
        pos.x = e.touches[0].pageX;
        pos.y = e.touches[0].pageY;
      }
    };

    // Resize canvas
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    // Render loop
    const render = () => {
      if (!running) return;
      
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = 'lighter';
      
      const hue = Math.round(oscillator.update());
      ctx.strokeStyle = `hsla(${hue}, 50%, 50%, 0.2)`;
      ctx.lineWidth = 1;
      
      for (let i = 0; i < config.trails; i++) {
        const line = lines[i];
        line.update();
        line.draw();
      }
      
      frame++;
      animationFrameId = window.requestAnimationFrame(render);
    };

    // Initialize oscillator for color animation
    const oscillator = new Oscillator({
      phase: Math.random() * 2 * Math.PI,
      amplitude: 85,
      frequency: 0.0015,
      offset: 285,
    });

    // Setup event listeners
    const setupEventListeners = () => {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('touchstart', handleMouseMove);
      document.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('resize', resizeCanvas);
      
      // Handle visibility change
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          running = false;
        } else {
          running = true;
          render();
        }
      });
    };

    // Cleanup function
    const cleanup = () => {
      running = false;
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('touchstart', handleMouseMove);
      document.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('resize', resizeCanvas);
      
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };

    // Initialize
    initLines();
    setupEventListeners();
    resizeCanvas();
    render();

    // Return cleanup function
    return cleanup;
  }, [isMobile]);

  // Don't render anything on mobile
  if (isMobile) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      id="canvas"
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-50"
      style={{ background: 'transparent' }}
    />
  );
};

export default CustomCursor;