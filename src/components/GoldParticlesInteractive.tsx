/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from "react";

interface Particle {
  x: number;
  y: number;
  z: number; // For 3D depth perspective
  size: number;
  speedX: number;
  speedY: number;
  speedZ: number;
  alpha: number;
  color: string;
}

export default function GoldParticlesInteractive() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0, isOver: false });
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Handle Resize using ResizeObserver as requested
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        const dpr = window.devicePixelRatio || 1;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.scale(dpr, dpr);
        setDimensions({ width, height });
      }
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    // Set initial size
    const bounds = containerRef.current?.getBoundingClientRect();
    if (bounds) {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = bounds.width * dpr;
      canvas.height = bounds.height * dpr;
      ctx.scale(dpr, dpr);
      setDimensions({ width: bounds.width, height: bounds.height });
    }

    // Generate Gold Particles with depth
    const particleCount = 120;
    const particles: Particle[] = [];
    const goldTones = [
      "rgba(212, 175, 55, ", // Luxury Gold
      "rgba(243, 229, 171, ", // Light Gold
      "rgba(170, 132, 16, ",  // Dark Gold
      "rgba(255, 215, 0, ",   // Pure Gold
    ];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * (bounds?.width || 800),
        y: Math.random() * (bounds?.height || 600),
        z: Math.random() * 200 + 10, // For 3D scaling
        size: Math.random() * 3.5 + 0.5,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: (Math.random() - 0.5) * 0.4 - 0.15, // Upward trend
        speedZ: (Math.random() - 0.5) * 0.1,
        alpha: Math.random() * 0.5 + 0.3,
        color: goldTones[Math.floor(Math.random() * goldTones.length)]
      });
    }

    // Capture pointer events
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      // Mouse coordinate from center of viewport as origin
      mouseRef.current.targetX = e.clientX - rect.left - rect.width / 2;
      mouseRef.current.targetY = e.clientY - rect.top - rect.height / 2;
      mouseRef.current.isOver = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.isOver = false;
      // Drift back to center slowly
      mouseRef.current.targetX = 0;
      mouseRef.current.targetY = 0;
    };

    const handleMouseEnter = () => {
      mouseRef.current.isOver = true;
    };

    window.addEventListener("mousemove", handleMouseMove);
    containerRef.current?.addEventListener("mouseleave", handleMouseLeave);
    containerRef.current?.addEventListener("mouseenter", handleMouseEnter);

    let animationId: number;
    let time = 0;

    // Render loop
    const render = () => {
      time += 0.005;

      // Subtle black trail to leave glow blur
      ctx.fillStyle = "rgba(10, 10, 10, 0.12)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Interpolate mouse coordinates for fluid spring inertia
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      const centerX = canvas.width / (2 * (window.devicePixelRatio || 1));
      const centerY = canvas.height / (2 * (window.devicePixelRatio || 1));

      // Draw Interactive 3D Real Camera in the background with subtle breathing and parallax tilt
      const lensCenterX = centerX + mouseRef.current.x * 0.35;
      const lensCenterY = centerY + mouseRef.current.y * 0.35;

      // Draw subtle orbital marking cues in a highly premium low-opacity technical layout overlay
      ctx.save();
      ctx.translate(lensCenterX, lensCenterY);
      
      // Shimmer gold outer ring
      ctx.strokeStyle = "rgba(212, 175, 55, 0.08)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, 0, 220, 0, Math.PI * 2);
      ctx.stroke();

      // Rotating inner camera specs markings
      ctx.rotate(-time * 0.3);
      ctx.strokeStyle = "rgba(189, 189, 189, 0.06)";
      ctx.lineWidth = 3;
      ctx.setLineDash([2, 35]);
      ctx.beginPath();
      ctx.arc(0, 0, 180, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Core Glass Glare which reflects mouse position directly
      const glareX = lensCenterX - mouseRef.current.x * 0.12;
      const glareY = lensCenterY - mouseRef.current.y * 0.12;

      // Golden outer glow
      const goldGlow = ctx.createRadialGradient(
        glareX, glareY, 5,
        lensCenterX, lensCenterY, 200
      );
      goldGlow.addColorStop(0, "rgba(212, 175, 55, 0.15)");
      goldGlow.addColorStop(0.4, "rgba(212, 175, 55, 0.03)");
      goldGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = goldGlow;
      ctx.beginPath();
      ctx.arc(lensCenterX, lensCenterY, 200, 0, Math.PI * 2);
      ctx.fill();

      // Violet premium anti-reflective coating lens shine
      const lensShine = ctx.createRadialGradient(
        glareX - 20, glareY - 20, 0,
        glareX, glareY, 120
      );
      lensShine.addColorStop(0, "rgba(138, 43, 226, 0.22)"); // Violet
      lensShine.addColorStop(0.5, "rgba(30, 144, 255, 0.06)"); // Royal Blue
      lensShine.addColorStop(1, "rgba(10, 10, 10, 0)");
      ctx.fillStyle = lensShine;
      ctx.beginPath();
      ctx.arc(lensCenterX, lensCenterY, 120, 0, Math.PI * 2);
      ctx.fill();

      // Pure optical center dot
      ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
      ctx.beginPath();
      ctx.arc(glareX, glareY, 1.5, 0, Math.PI * 2);
      ctx.fill();

      // Draw and animate gold dust particles
      const boundsWidth = canvas.width / (window.devicePixelRatio || 1);
      const boundsHeight = canvas.height / (window.devicePixelRatio || 1);

      particles.forEach((p) => {
        // Drift movement
        p.x += p.speedX;
        p.y += p.speedY;
        p.z += p.speedZ;

        // Keep z depth within bounds
        if (p.z < 2) p.z = 200;
        if (p.z > 200) p.z = 2;

        // Wrap around boundaries
        if (p.x < -10) p.x = boundsWidth + 10;
        if (p.x > boundsWidth + 10) p.x = -10;
        if (p.y < -10) p.y = boundsHeight + 10;
        if (p.y > boundsHeight + 10) p.y = -10;

        // Mouse displacement: particles near center or mouse draft feel gravity of wind
        if (mouseRef.current.isOver) {
          const mX = mouseRef.current.x + boundsWidth / 2;
          const mY = mouseRef.current.y + boundsHeight / 2;
          const dx = mX - p.x;
          const dy = mY - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 180) {
            // Push or pull slightly depending on distance
            const force = (180 - dist) / 1800;
            p.x += dx * force * 0.45;
            p.y += dy * force * 0.45;
          }
        }

        // Project particle coordinates for 3D illusion
        // Scale factor depends on depth Z
        const scale = 140 / p.z;
        const projX = p.x + (p.x - boundsWidth / 2) * scale * 0.08;
        const projY = p.y + (p.y - boundsHeight / 2) * scale * 0.08;
        const projSize = p.size * scale * 0.5;

        // Draw particle
        if (projSize > 0.1 && projSize < 12) {
          ctx.beginPath();
          ctx.arc(projX, projY, projSize, 0, Math.PI * 2);
          
          // Outer glow for gold particles
          const alphaFade = Math.max(0.01, Math.min(p.alpha, (1 - p.z / 200)));
          ctx.fillStyle = `${p.color}${alphaFade.toFixed(2)})`;
          
          // Soft bloom glow on larger gold specs
          if (projSize > 1.8) {
            ctx.shadowColor = "rgba(212, 175, 55, 0.4)";
            ctx.shadowBlur = projSize * 2;
          } else {
            ctx.shadowBlur = 0;
          }
          
          ctx.fill();
        }
      });

      // Clear shadows for safety
      ctx.shadowBlur = 0;

      // Cinematic golden subtle horizontal flare line across lens
      ctx.strokeStyle = "rgba(212, 175, 55, 0.04)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, lensCenterY);
      ctx.lineTo(boundsWidth, lensCenterY);
      ctx.stroke();

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("mousemove", handleMouseMove);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      id="interactive-bg-container"
      className="absolute inset-0 bg-[#0A0A0A] overflow-hidden select-none pointer-events-none"
    >
      <canvas
        ref={canvasRef}
        id="interactive-gold-canvas"
        className="w-full h-full block"
      />
      {/* Absolute vignette overlays to enrich luxury contrast and frames */}
      <div className="absolute inset-0 bg-radial-[circle_at_center,_transparent_40%,_#0A0A0A_95%] opacity-90 pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#0A0A0A] to-transparent pointer-events-none" />
    </div>
  );
}
