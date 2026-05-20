/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { FoodOption, FilterState, RollHistoryItem } from "./types";
import { PRESET_FOODS } from "./presets";
import SpinWheel from "./components/SpinWheel";
import SlotRoller from "./components/SlotRoller";
import Filters from "./components/Filters";
import FoodCard from "./components/FoodCard";
import CustomizeModal from "./components/CustomizeModal";
import { 
  Plus, 
  RotateCw, 
  History, 
  Heart, 
  HelpCircle, 
  Gamepad, 
  Sparkles, 
  Trash2, 
  Flame,
  UtensilsCrossed 
} from "lucide-react";

export default function App() {
  // Persistence state
  const [customFoods, setCustomFoods] = useState<FoodOption[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [history, setHistory] = useState<RollHistoryItem[]>([]);

  // Filtering & configuration state
  const [filters, setFilters] = useState<FilterState>({
    cuisine: "All",
    mealTime: "All",
    vibe: "All",
    dietary: [],
  });
  const [activeMode, setActiveMode] = useState<"wheel" | "slot">("wheel");
  const [isRolling, setIsRolling] = useState(false);
  
  // Selection results
  const [selectedFood, setSelectedFood] = useState<FoodOption | null>(null);
  const [showCustomize, setShowCustomize] = useState(false);
  const [confettiParticles, setConfettiParticles] = useState<{ id: number; left: number; top: number; size: number; color: string; delay: number }[]>([]);

  // Load from LocalStorage once on startup
  useEffect(() => {
    try {
      const storedCustom = localStorage.getItem("custom-foods-v1");
      if (storedCustom) setCustomFoods(JSON.parse(storedCustom));

      const storedFavs = localStorage.getItem("favorites-foods-v1");
      if (storedFavs) setFavorites(JSON.parse(storedFavs));

      const storedHistory = localStorage.getItem("history-foods-v1");
      if (storedHistory) setHistory(JSON.parse(storedHistory));
    } catch (e) {
      console.error("Failed to load local storage state on boot", e);
    }
  }, []);

  // Save changes to LocalStorage
  const saveCustomFoods = (list: FoodOption[]) => {
    setCustomFoods(list);
    try {
      localStorage.setItem("custom-foods-v1", JSON.stringify(list));
    } catch (e) {
      console.error(e);
    }
  };

  const saveFavorites = (list: string[]) => {
    setFavorites(list);
    try {
      localStorage.setItem("favorites-foods-v1", JSON.stringify(list));
    } catch (e) {
      console.error(e);
    }
  };

  const saveHistory = (list: RollHistoryItem[]) => {
    setHistory(list);
    try {
      localStorage.setItem("history-foods-v1", JSON.stringify(list));
    } catch (e) {
      console.error(e);
    }
  };

  // Helper actions
  const addCustomFood = (food: FoodOption) => {
    const list = [food, ...customFoods];
    saveCustomFoods(list);
  };

  const removeCustomFood = (id: string) => {
    const list = customFoods.filter((f) => f.id !== id);
    saveCustomFoods(list);
    // Remove from favorites as well if needed
    if (favorites.includes(id)) {
      saveFavorites(favorites.filter(x => x !== id));
    }
  };

  const toggleFavorite = (foodId: string) => {
    if (favorites.includes(foodId)) {
      saveFavorites(favorites.filter((id) => id !== foodId));
    } else {
      saveFavorites([...favorites, foodId]);
    }
  };

  const clearHistory = () => {
    saveHistory([]);
  };

  // Build collective options pool
  const totalOptionsPool = [...PRESET_FOODS, ...customFoods];

  // Filter pool matching user settings
  const filteredOptions = totalOptionsPool.filter((food) => {
    if (filters.cuisine !== "All" && food.cuisine !== filters.cuisine) return false;
    if (filters.mealTime !== "All" && !food.mealTimes.includes(filters.mealTime)) return false;
    if (filters.vibe !== "All" && food.vibe !== filters.vibe) return false;
    
    // Check all dietary flags
    if (filters.dietary.length > 0) {
      const matchAllDiets = filters.dietary.every((tag) =>
        food.dietaryTags.includes(tag)
      );
      if (!matchAllDiets) return false;
    }
    return true;
  });

  // Handle successful roll result trigger
  const handleDecideResult = (winningFood: FoodOption) => {
    setSelectedFood(winningFood);

    // Save history entry
    const newHistoryItem: RollHistoryItem = {
      id: `roll-${Date.now()}`,
      foodId: winningFood.id,
      foodName: winningFood.name,
      rolledAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      cuisine: winningFood.cuisine,
      vibe: winningFood.vibe,
    };
    saveHistory([newHistoryItem, ...history].slice(0, 30)); // limit history size to 30

    // Trigger visual confetti explosion
    const particles = Array.from({ length: 60 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100, // percentage positioning
      top: -10 + Math.random() * 20,
      size: 5 + Math.random() * 8,
      color: ["#f43f5e", "#3b82f6", "#10b981", "#f59e0b", "#ec4899", "#8b5cf6", "#f43f5e"][i % 7],
      delay: Math.random() * 0.4,
    }));
    setConfettiParticles(particles);

    // Fade confetti out after a duration
    setTimeout(() => {
      setConfettiParticles([]);
    }, 4000);
  };

  // Perform quick random pick helper
  const handleQuickDecide = () => {
    if (isRolling || filteredOptions.length === 0) return;
    setIsRolling(true);
    
    // Simulate fake rolling delays for dynamic feeling
    let currentIdx = 0;
    const interval = setInterval(() => {
      currentIdx = Math.floor(Math.random() * filteredOptions.length);
    }, 60);

    setTimeout(() => {
      clearInterval(interval);
      setIsRolling(false);
      const winner = filteredOptions[Math.floor(Math.random() * filteredOptions.length)];
      handleDecideResult(winner);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans p-4 md:p-8 flex flex-col justify-start items-center" id="app-root">
      
      {/* Absolute Confetti Layers */}
      {confettiParticles.length > 0 && (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden" id="confetti-field">
          {confettiParticles.map((p) => (
            <div
              key={p.id}
              className="absolute animate-bounce rounded-sm opacity-90 transition-transform"
              style={{
                left: `${p.left}%`,
                top: `${p.top}%`,
                width: `${p.size}px`,
                height: `${p.size}px`,
                backgroundColor: p.color,
                boxShadow: `0 0 6px ${p.color}aa`,
                transform: "translateY(110vh) rotate(360deg)",
                transition: "transform 2.8s cubic-bezier(0.2, 0.8, 0.2, 1)",
                transitionDelay: `${p.delay}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Elegant Header Block */}
      <header className="w-full max-w-4xl text-center mb-8 mt-2 flex flex-col items-center gap-3" id="app-header">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-rose-500/10 rounded-2xl border border-rose-500/30 shadow-lg shadow-rose-500/5 glow">
            <UtensilsCrossed className="h-6 w-6 text-rose-500" />
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight flex items-center gap-1.5 leading-none">
            WHAT TO <span className="text-rose-500 underline decoration-rose-500/35 decoration-wavy decoration-2">EAT.</span>
          </h1>
        </div>
        <p className="text-sm text-slate-400 font-medium max-w-md">
          Indecisive about dinner? Use our interactive visual calculators & presets to choose your next appetizing comfort meal!
        </p>
      </header>

      {/* Main Single-View Layout Frame */}
      <main className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-start" id="app-main">
        
        {/* Left Side: Control Center (9 columns on lg) */}
        <section className="lg:col-span-8 flex flex-col gap-6" id="controls-section">
          
          {/* Cravings filters */}
          <Filters 
            filters={filters} 
            onChange={setFilters} 
            matchesCount={filteredOptions.length} 
          />

          {/* Core Decider Engine Board */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl flex flex-col items-center">
            
            {/* Tab switchers + Custom added trigger bar */}
            <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4 mb-6 pb-5 border-b border-slate-800/60" id="decider-toolbar">
              
              {/* Spinning/Slot selector triggers */}
              <div className="flex bg-slate-950 border border-slate-850 p-1.5 rounded-xl gap-1">
                <button
                  id="tab-wheel"
                  onClick={() => { if (!isRolling) setActiveMode("wheel"); }}
                  disabled={isRolling}
                  className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer select-none transition-all ${
                    activeMode === "wheel"
                      ? "bg-slate-800 text-white shadow-sm"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <RotateCw className={`h-3.5 w-3.5 ${isRolling && activeMode === "wheel" ? "animate-spin text-rose-500" : ""}`} />
                  Fortune Wheel
                </button>
                <button
                  id="tab-slot"
                  onClick={() => { if (!isRolling) setActiveMode("slot"); }}
                  disabled={isRolling}
                  className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer select-none transition-all ${
                    activeMode === "slot"
                      ? "bg-slate-800 text-white shadow-sm"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <Gamepad className={`h-3.5 w-3.5 ${isRolling && activeMode === "slot" ? "animate-bounce text-amber-500" : ""}`} />
                  Vegas Roller
                </button>
              </div>

              {/* Configure Cravings Button */}
              <div className="flex items-center gap-2">
                <button
                  id="customize-trigger-btn"
                  onClick={() => setShowCustomize(true)}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-950 hover:bg-slate-800 border border-slate-850 hover:border-slate-800 transition-all text-rose-400 flex items-center gap-1.5 cursor-pointer shadow-md"
                >
                  <Plus className="h-4 w-4" />
                  Recipe Customizer
                </button>

                <button
                  id="quick-pick-btn"
                  onClick={handleQuickDecide}
                  disabled={isRolling || filteredOptions.length === 0}
                  className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all shadow-md select-none ${
                    isRolling || filteredOptions.length === 0
                      ? "bg-slate-800 text-slate-500 cursor-not-allowed"
                      : "bg-radial from-amber-500/20 to-amber-500/5 hover:from-amber-500/30 border border-amber-500/20 hover:border-amber-500/40 text-amber-400"
                  }`}
                >
                  <Sparkles className="h-4 w-4" />
                  Instant Pick
                </button>
              </div>
            </div>

            {/* Renderer viewport stage based on activeMode */}
            <div className="w-full py-4 flex justify-center items-center h-[390px]" id="stage-viewport">
              {filteredOptions.length === 0 ? (
                <div className="flex flex-col items-center justify-center text-center p-8 bg-slate-950/40 border border-dashed border-slate-800 rounded-3xl max-w-xs" id="empty-state-stage">
                  <HelpCircle className="h-12 w-10 text-slate-700 mb-3" />
                  <h4 className="font-bold text-slate-350 text-sm">Cravings Filter Too Deep!</h4>
                  <p className="text-slate-550 text-xs mt-1 leading-normal">
                    We couldn't find any foods matching this configuration. Try clearing some dietary tags or selecting "All Cuisines" to expand your pool.
                  </p>
                </div>
              ) : activeMode === "wheel" ? (
                <SpinWheel
                  options={filteredOptions}
                  onResult={handleDecideResult}
                  isSpinning={isRolling}
                  setIsSpinning={setIsRolling}
                />
              ) : (
                <SlotRoller
                  options={filteredOptions}
                  onResult={handleDecideResult}
                  isRolling={isRolling}
                  setIsRolling={setIsRolling}
                />
              )}
            </div>
          </div>
        </section>

        {/* Right Side: Result Deck & Logs / favorites (4 columns on lg) */}
        <section className="lg:col-span-4 flex flex-col gap-6" id="results-and-logs-section">
          
          {/* Decided Meal Display Card */}
          <div className="flex flex-col" id="active-decision-deck">
            <h3 className="font-semibold text-[11px] font-bold text-slate-400 tracking-wider uppercase mb-3 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
              Decided Outcome
            </h3>

            {selectedFood ? (
              <FoodCard
                food={selectedFood}
                isFavorite={favorites.includes(selectedFood.id)}
                onToggleFavorite={toggleFavorite}
                onClose={() => setSelectedFood(null)}
              />
            ) : (
              <div 
                id="empty-decision-outcome"
                className="bg-slate-900 border border-slate-8 border-dashed rounded-3xl p-8 flex flex-col items-center justify-center text-center h-[340px] text-slate-500"
              >
                <div className="p-4 bg-slate-950 rounded-2xl border border-slate-850 text-slate-600 mb-3">
                  <Flame className="h-8 w-8 animate-pulse" />
                </div>
                <h4 className="font-bold text-slate-400 text-sm">Hungry for Ideas?</h4>
                <p className="text-slate-500 text-xs px-4 mt-1 leading-normal">
                  Select your dietary rules, triggers the Spin Wheel or the Vegas Slot Roller, and your delicious winning meal details will appear right here!
                </p>
              </div>
            )}
          </div>

          {/* Roll Logs History & Favorite items Panel */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 shadow-xl flex flex-col" id="logs-panel">
            
            <div className="flex items-center justify-between mb-3 border-b border-slate-800/40 pb-3">
              <span className="text-[11px] font-bold text-slate-400 tracking-wider uppercase flex items-center gap-1.5">
                <History className="h-3.5 w-3.5 text-rose-500" />
                Roll Logs ({history.length})
              </span>
              {history.length > 0 && (
                <button
                  id="clear-logs-btn"
                  onClick={clearHistory}
                  className="text-[10px] text-slate-500 hover:text-rose-400 hover:underline transition-all cursor-pointer flex items-center gap-1"
                >
                  <Trash2 className="h-3 w-3" />
                  Clear All
                </button>
              )}
            </div>

            {history.length === 0 ? (
              <div className="text-center py-6 text-slate-650" id="empty-history-indicator">
                <p className="text-xs">No historical rolls logged today.</p>
              </div>
            ) : (
              <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1" id="history-items-list-box">
                {history.map((item) => {
                  const correlatedFood = totalOptionsPool.find((f) => f.id === item.foodId);
                  return (
                    <div
                      key={item.id}
                      onClick={() => {
                        if (correlatedFood) setSelectedFood(correlatedFood);
                      }}
                      className="group flex items-center justify-between p-2 rounded-xl bg-slate-950/40 border border-slate-850 hover:border-slate-800 hover:bg-slate-950 transition-all cursor-pointer"
                    >
                      <div className="flex flex-col min-w-0">
                        <span className="text-xs font-bold text-slate-300 group-hover:text-white transition-colors truncate">
                          {item.foodName}
                        </span>
                        <span className="text-[10px] text-slate-500 font-medium">
                          {item.cuisine} • {item.vibe}
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-500 font-mono pr-1">
                        {item.rolledAt}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </section>

      </main>

      {/* Triggerable Customized Meals Modal */}
      {showCustomize && (
        <CustomizeModal
          onClose={() => setShowCustomize(false)}
          customFoods={customFoods}
          onAddFood={addCustomFood}
          onRemoveFood={removeCustomFood}
        />
      )}

      {/* Sponsoring Humble Footer */}
      <footer className="mt-auto pt-10 text-[10px] text-slate-600 font-mono tracking-wider text-center" id="app-footer-accent">
        RANDOM FOOD DECIDER • POWERED BY REACT & TAILWIND
      </footer>
    </div>
  );
}
