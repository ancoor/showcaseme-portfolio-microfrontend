import { useEffect, useRef, useState } from "react";

const EyeTracker = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [eyePosition, setEyePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const deltaX = e.clientX - centerX;
      const deltaY = e.clientY - centerY;

      // Limit eye movement to a reasonable range
      const maxMove = 15;
      const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
      const limitedDistance = Math.min(distance, 100);

      const angle = Math.atan2(deltaY, deltaX);
      const moveX = (Math.cos(angle) * limitedDistance * maxMove) / 100;
      const moveY = (Math.sin(angle) * limitedDistance * maxMove) / 100;

      setEyePosition({ x: moveX, y: moveY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-64 h-64 flex items-center justify-center"
    >
      {/* Face Circle */}
      <div className="absolute w-64 h-64 rounded-full bg-gradient-to-br from-cyan-950/20 to-purple-950/20 border-2 border-cyan-500/30" />

      {/* Eyes Container */}
      <div className="relative flex gap-16 z-10">
        {/* Left Eye */}
        <div className="relative w-12 h-16 bg-cyan-950/40 rounded-full border border-cyan-500/40 flex items-center justify-center overflow-hidden">
          <div
            className="w-6 h-6 bg-cyan-400 rounded-full transition-transform duration-100 ease-out"
            style={{
              transform: `translate(${eyePosition.x}px, ${eyePosition.y}px)`,
            }}
          >
            <div className="w-3 h-3 bg-white rounded-full absolute top-1 left-1" />
          </div>
        </div>

        {/* Right Eye */}
        <div className="relative w-12 h-16 bg-cyan-950/40 rounded-full border border-cyan-500/40 flex items-center justify-center overflow-hidden">
          <div
            className="w-6 h-6 bg-cyan-400 rounded-full transition-transform duration-100 ease-out"
            style={{
              transform: `translate(${eyePosition.x}px, ${eyePosition.y}px)`,
            }}
          >
            <div className="w-3 h-3 bg-white rounded-full absolute top-1 left-1" />
          </div>
        </div>
      </div>

      {/* Subtle glow effect */}
      <div className="absolute inset-0 rounded-full bg-cyan-500/5 blur-xl" />
    </div>
  );
};

export default EyeTracker;
