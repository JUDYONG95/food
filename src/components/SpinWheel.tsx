/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from "react";
import { FoodOption } from "../types";
import { Play, RotateCw } from "lucide-react";

interface SpinWheelProps {
  options: FoodOption[];
  onResult: (food: FoodOption) => void;
  isSpinning: boolean;
  setIsSpinning: (spinning: boolean) => void;
}

const PALETTE = [
  "#f43f5e", // Rose 500
  "#3b82f6", // Blue 500
  "#10b981", // Emerald 500
  "#f59e0b", // Amber 500
  "#8b5cf6", // Violet 500
  "#ec4899", // Pink 500
  "#14b8a6", // Teal 500
  "#f97316", // Orange 500
  "#6366f1", // Indigo 500
  "#84cc16", // Lime 500
];

export default function SpinWheel({
  options,
  onResult,
  isSpinning,
  setIsSpinning,
}: SpinWheelProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [dimensions, setDimensions] = useState({ width: 340, height: 340 });

  // Use refs to avoid re-triggering canvas renders due to state closure dependencies
  const optionsRef = useRef(options);
  optionsRef.current = options;

  const angleRef = useRef(0);
  const speedRef = useRef(0);
  const isSpinningRef = useRef(isSpinning);
  isSpinningRef.current = isSpinning;

  // Handle ResizeObserver to follow layout constraints strictly
  useEffect(() => {
    if (!containerRef.current) return;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width } = entry.contentRect;
        // Make it a clean square fitting the area comfortably
        const size = Math.min(Math.max(width - 16, 280), 380);
        setDimensions({ width: size, height: size });
      }
    });

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // Spin control function
  const triggerSpin = () => {
    if (isSpinning || options.length === 0) return;
    setIsSpinning(true);
    // Give it a strong, randomized initial kinetic energy
    speedRef.current = 0.25 + Math.random() * 0.15;
  };

  // The render and animation physics loop inside useEffect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animFrameId: number;

    const render = () => {
      const opts = optionsRef.current;
      const count = opts.length;
      if (count === 0) {
        // Draw empty state
        ctx.clearRect(0, 0, dimensions.width, dimensions.height);
        ctx.beginPath();
        ctx.arc(dimensions.width / 2, dimensions.height / 2, dimensions.width / 2 - 10, 0, 2 * Math.PI);
        ctx.fillStyle = "#1e293b";
        ctx.fill();
        ctx.strokeStyle = "#475569";
        ctx.lineWidth = 4;
        ctx.stroke();

        ctx.font = "bold 16px Outfit";
        ctx.fillStyle = "#94a3b8";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("No foods match filters", dimensions.width / 2, dimensions.height / 2);
        return;
      }

      ctx.clearRect(0, 0, dimensions.width, dimensions.height);
      const cx = dimensions.width / 2;
      const cy = dimensions.height / 2;
      const radius = dimensions.width / 2 - 12;

      // Draw shadow circle beneath wheel
      ctx.beginPath();
      ctx.arc(cx, cy, radius + 4, 0, 2 * Math.PI);
      ctx.fillStyle = "rgba(0, 0, 0, 0.25)";
      ctx.fill();

      const sliceAngle = (2 * Math.PI) / count;

      // Draw slices
      opts.forEach((opt, idx) => {
        const start = angleRef.current + idx * sliceAngle;
        const end = start + sliceAngle;
        
        // Segment Arc
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, radius, start, end);
        ctx.closePath();
        ctx.fillStyle = PALETTE[idx % PALETTE.length];
        ctx.fill();

        // Edge separator outline
        ctx.strokeStyle = "#ffffff40";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Save state to safely draw aligned food label
        ctx.save();
        ctx.translate(cx, cy);
        // Position label midway between start and end of slice
        const textAngle = start + sliceAngle / 2;
        ctx.rotate(textAngle);

        // Clip/Limit label length based on container constraints
        const labelText = opt.name.length > 15 ? opt.name.substring(0, 13) + "..." : opt.name;

        // Draw food labels radiating outward
        ctx.font = count > 10 ? "bold 11px Outfit" : "bold 13px Outfit";
        ctx.fillStyle = "#ffffff";
        ctx.textAlign = "right";
        ctx.textBaseline = "middle";
        ctx.shadowColor = "rgba(0,0,0,0.6)";
        ctx.shadowBlur = 4;
        
        // Position text near the outer circumference
        ctx.fillText(labelText, radius - 24, 0);
        ctx.restore();
      });

      // Outer gold/silver shiny metallic ring rim
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, 2 * Math.PI);
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 6;
      ctx.stroke();

      // Outer outer glowing dots inside rim
      for (let i = 0; i < 24; i++) {
        const dotAngle = (i * 2 * Math.PI) / 24;
        const dx = cx + (radius - 3) * Math.cos(dotAngle);
        const dy = cy + (radius - 3) * Math.sin(dotAngle);
        ctx.beginPath();
        ctx.arc(dx, dy, 2, 0, 2 * Math.PI);
        ctx.fillStyle = i % 2 === 0 ? "#facc15" : "#ffffff";
        ctx.fill();
      }

      // Center Hub decider peg/knob
      ctx.beginPath();
      ctx.arc(cx, cy, 28, 0, 2 * Math.PI);
      ctx.fillStyle = "#1e293b";
      ctx.shadowColor = "rgba(0,0,0,0.4)";
      ctx.shadowBlur = 6;
      ctx.fill();
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 3;
      ctx.stroke();

      // Mini inner center hub
      ctx.beginPath();
      ctx.arc(cx, cy, 14, 0, 2 * Math.PI);
      ctx.fillStyle = "#facc15";
      ctx.fill();

      // Update velocities & physics deceleration
      if (isSpinningRef.current && speedRef.current > 0) {
        angleRef.current += speedRef.current;
        // Friction reduces speed
        speedRef.current *= 0.982; 

        // Stop condition
        if (speedRef.current < 0.0018) {
          speedRef.current = 0;
          setIsSpinning(false);

          // Calculate which option the solid right arrow points to
          // Right arrow corresponds to angle = 0 in polar space.
          // Inside canvas, positive angle goes clockwise.
          // Option Index is mapped by subtracting polar angle back-rotated.
          const normalizedAngle = (2 * Math.PI - (angleRef.current % (2 * Math.PI))) % (2 * Math.PI);
          const rawIndex = Math.floor((normalizedAngle / (2 * Math.PI)) * count);
          // Boundary verification safety
          const winningIndex = Math.min(Math.max(rawIndex, 0), count - 1);
          
          if (opts[winningIndex]) {
            onResult(opts[winningIndex]);
          }
        }
      }

      animFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animFrameId);
    };
  }, [dimensions, setIsSpinning, onResult]);

  return (
    <div className="flex flex-col items-center justify-center p-2" id="spinwheel-container">
      {/* Absolute pointer and Canvas Wrapper */}
      <div 
        ref={containerRef} 
        className="relative flex items-center justify-center w-full max-w-sm"
      >
        {/* Pointer Arrow pointing to the right segment */}
        <div 
          className="absolute -right-1 z-20 flex h-0 w-0 items-center justify-center"
          style={{ transform: "translateY(0px)" }}
          id="wheel-pointer"
        >
          {/* Triangular pointer shape pointing leftwards, pointing to the wheel rim */}
          <div className="border-t-[12px] border-b-[12px] border-r-[20px] border-t-transparent border-b-transparent border-r-rose-600 drop-shadow-md filter" />
        </div>

        {/* Circular canvas representation */}
        <canvas
          ref={canvasRef}
          width={dimensions.width}
          height={dimensions.height}
          onClick={triggerSpin}
          className={`cursor-pointer transition-transform ${
            isSpinning ? "pointer-events-none" : "hover:scale-[1.015]"
          }`}
          style={{ width: `${dimensions.width}px`, height: `${dimensions.height}px` }}
          id="food-spin-canvas"
        />
      </div>

      {/* Manual Spin Action button */}
      <button
        id="spin-button-action"
        onClick={triggerSpin}
        disabled={isSpinning || options.length === 0}
        className={`mt-6 flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-base font-bold tracking-wide shadow-lg cursor-pointer transform transition-all active:scale-95 select-none ${
          isSpinning || options.length === 0
            ? "bg-slate-700 text-slate-400 cursor-not-allowed opacity-60"
            : "bg-radial from-rose-500 to-rose-600 hover:from-rose-650 hover:to-rose-700 text-white shadow-rose-500/30 hover:shadow-xl hover:shadow-rose-500/40"
        }`}
      >
        {isSpinning ? (
          <>
            <RotateCw className="h-5 w-5 animate-spin" />
            Deciding Meal...
          </>
        ) : (
          <>
            <Play className="h-5 w-5 fill-current" />
            Spin the Wheel
          </>
        )}
      </button>
    </div>
  );
}
