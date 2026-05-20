/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";
import { FoodOption } from "../types";
import { Sparkles, HelpCircle } from "lucide-react";

interface SlotRollerProps {
  options: FoodOption[];
  onResult: (food: FoodOption) => void;
  isRolling: boolean;
  setIsRolling: (rolling: boolean) => void;
}

export default function SlotRoller({
  options,
  onResult,
  isRolling,
  setIsRolling,
}: SlotRollerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleItems, setVisibleItems] = useState<FoodOption[]>([]);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Buffer state to render multiple items stacked for the vertical reel look
  useEffect(() => {
    if (options.length === 0) return;
    
    // Fill visible items buffer with looped entries for a continuous feel
    const list: FoodOption[] = [];
    for (let i = 0; i < 20; i++) {
      list.push(...options);
    }
    setVisibleItems(list.slice(0, 40));
  }, [options]);

  const triggerRoll = () => {
    if (isRolling || options.length === 0) return;
    setIsRolling(true);

    const winningItem = options[Math.floor(Math.random() * options.length)];
    const rollSequence: number[] = [];
    const totalSteps = 16 + Math.floor(Math.random() * 8); // Random total steps for suspense

    // Generate indices sequence
    for (let step = 0; step < totalSteps; step++) {
      rollSequence.push(Math.floor(Math.random() * options.length));
    }
    // Set the absolute final result to be the actual chosen winning item
    const winIdx = options.findIndex((o) => o.id === winningItem.id);
    rollSequence[rollSequence.length - 1] = winIdx !== -1 ? winIdx : 0;

    let currentStep = 0;
    
    // Decelerating delay curve helper
    const playStep = () => {
      setCurrentIndex(rollSequence[currentStep]);
      currentStep++;

      if (currentStep < rollSequence.length) {
        // Logarithmic slowing down formula
        const nextDelay = 40 + Math.pow(currentStep / rollSequence.length, 2.5) * 450;
        setTimeout(playStep, nextDelay);
      } else {
        // Reel stopped on winner
        setTimeout(() => {
          setIsRolling(false);
          onResult(winningItem);
        }, 200);
      }
    };

    playStep();
  };

  const activeFood = options[currentIndex] || null;

  return (
    <div className="flex flex-col items-center justify-center p-2" id="slot-roller-component">
      {/* Visual Slot Machine Reel Gimmick */}
      <div 
        ref={containerRef}
        className="relative w-full max-w-sm bg-slate-900 border-4 border-slate-750 rounded-2xl p-4 overflow-hidden shadow-2xl"
      >
        {/* Lights / Glowing Accents */}
        <div className="absolute top-0 bottom-0 left-2 w-1.5 flex flex-col justify-around py-4">
          {[...Array(6)].map((_, i) => (
            <div 
              key={i} 
              className={`h-1.5 w-1.5 rounded-full transition-colors duration-200 ${
                isRolling 
                  ? i % 2 === Math.floor(Date.now() / 250) % 2 
                    ? "bg-amber-400 shadow-[0_0_8px_#fbbf24]" 
                    : "bg-rose-500 shadow-[0_0_8px_#f43f5e]"
                  : "bg-slate-700"
              }`} 
            />
          ))}
        </div>
        <div className="absolute top-0 bottom-0 right-2 w-1.5 flex flex-col justify-around py-4">
          {[...Array(6)].map((_, i) => (
            <div 
              key={i} 
              className={`h-1.5 w-1.5 rounded-full transition-colors duration-200 ${
                isRolling 
                  ? (i + 1) % 2 === Math.floor(Date.now() / 250) % 2 
                    ? "bg-amber-400 shadow-[0_0_8px_#fbbf24]" 
                    : "bg-rose-500 shadow-[0_0_8px_#f43f5e]"
                  : "bg-slate-700"
              }`} 
            />
          ))}
        </div>

        {/* Framing Window */}
        <div className="mx-4 relative h-44 bg-slate-950 rounded-xl border-2 border-slate-800 flex items-center justify-center overflow-hidden">
          
          {/* Subtle Horizontal Gridline Guide of Slot */}
          <div className="absolute inset-x-0 h-16 bg-slate-800/20 border-y border-rose-500/20 pointer-events-none z-10 flex justify-between items-center px-4" />
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-8 bg-rose-500 rounded-r-md z-10" />
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-8 bg-rose-500 rounded-l-md z-10" />

          {/* Active rolling cards container */}
          {activeFood ? (
            <div 
              id="active-roller-display"
              className={`flex flex-col items-center justify-center p-4 text-center transition-all ${
                isRolling ? "filter blur-[0.6px] translate-y-1 scale-95 opacity-90" : "scale-100 opacity-100"
              }`}
            >
              <div className="w-16 h-16 rounded-full overflow-hidden mb-2 border-2 border-dashed border-rose-500/40 p-0.5 shadow-md">
                <img
                  src={activeFood.imageUrl}
                  alt={activeFood.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <span className="text-xs font-mono text-rose-400 tracking-wider uppercase">
                {activeFood.cuisine} Cuisine
              </span>
              <h4 className="text-lg font-bold text-white tracking-tight line-clamp-1 mt-0.5">
                {activeFood.name}
              </h4>
            </div>
          ) : (
            <div className="flex flex-col items-center text-slate-500">
              <HelpCircle className="h-10 w-10 animate-pulse mb-2" />
              <span className="text-sm font-medium">Ready to Roll</span>
            </div>
          )}
        </div>
      </div>

      {/* Manual Roll/Decide action button */}
      <button
        id="roll-button-action"
        onClick={triggerRoll}
        disabled={isRolling || options.length === 0}
        className={`mt-6 flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-base font-bold tracking-wide shadow-lg cursor-pointer transform transition-all active:scale-95 select-none ${
          isRolling || options.length === 0
            ? "bg-slate-700 text-slate-400 cursor-not-allowed opacity-60"
            : "bg-radial from-amber-505 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-amber-500/30 hover:shadow-xl hover:shadow-amber-500/40"
        }`}
        style={{
          background: !(isRolling || options.length === 0) 
            ? "linear-gradient(135deg, #f59e0b, #d97706)" 
            : undefined
        }}
      >
        <Sparkles className={`h-5 w-5 ${isRolling ? "animate-pulse text-amber-300" : ""}`} />
        {isRolling ? "Rolling Selection..." : "Lever Slot Roll!"}
      </button>
    </div>
  );
}
