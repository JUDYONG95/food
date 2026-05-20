/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FilterState } from "../types";
import { CUISINES_LIST, MEAL_TIMES_LIST, VIBES_LIST, DIETARY_TAGS_LIST } from "../presets";
import { Filter, X, Zap } from "lucide-react";

interface FiltersProps {
  filters: FilterState;
  onChange: (newFilters: FilterState) => void;
  matchesCount: number;
}

export default function Filters({ filters, onChange, matchesCount }: FiltersProps) {
  const handleCuisineChange = (cuisine: string) => {
    onChange({ ...filters, cuisine });
  };

  const handleMealTimeChange = (mealTime: string) => {
    onChange({ ...filters, mealTime });
  };

  const handleVibeChange = (vibe: string) => {
    onChange({ ...filters, vibe });
  };

  const handleDietaryToggle = (diet: string) => {
    const dietary = filters.dietary.includes(diet)
      ? filters.dietary.filter((d) => d !== diet)
      : [...filters.dietary, diet];
    onChange({ ...filters, dietary });
  };

  const resetFilters = () => {
    onChange({
      cuisine: "All",
      mealTime: "All",
      vibe: "All",
      dietary: [],
    });
  };

  const isFiltered = 
    filters.cuisine !== "All" || 
    filters.mealTime !== "All" || 
    filters.vibe !== "All" || 
    filters.dietary.length > 0;

  return (
    <div className="bg-slate-850/80 backdrop-blur-md rounded-2xl border border-slate-800 p-5 shadow-xl" id="filters-component">
      {/* Header and Reset options */}
      <div className="flex items-center justify-between mb-4 border-b border-slate-800/60 pb-3">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-rose-500" />
          <h3 className="font-semibold text-slate-200 text-sm tracking-wide uppercase">Cravings Filters</h3>
        </div>
        {isFiltered && (
          <button
            id="clear-filters-btn"
            onClick={resetFilters}
            className="flex items-center gap-1 text-xs text-rose-400 hover:text-rose-350 transition-colors font-medium border border-rose-500/20 hover:border-rose-500/40 bg-rose-500/5 px-2 py-1 rounded-md"
          >
            <X className="h-3 w-3" />
            Clear
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Meal Time row filter */}
        <div className="flex flex-col gap-1.5" id="meal-time-filter">
          <label className="text-[11px] font-bold text-slate-400 tracking-wider uppercase">Meal Time</label>
          <div className="flex flex-wrap gap-1.5">
            {MEAL_TIMES_LIST.map((time) => (
              <button
                key={time}
                onClick={() => handleMealTimeChange(time)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                  filters.mealTime === time
                    ? "bg-rose-500 text-white shadow-md shadow-rose-500/20"
                    : "bg-slate-800 hover:bg-slate-750 text-slate-300"
                }`}
              >
                {time}
              </button>
            ))}
          </div>
        </div>

        {/* Cuisine row filter */}
        <div className="flex flex-col gap-1.5" id="cuisine-filter">
          <label className="text-[11px] font-bold text-slate-400 tracking-wider uppercase">Cuisine Type</label>
          <div className="relative">
            <select
              value={filters.cuisine}
              onChange={(e) => handleCuisineChange(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700/80 rounded-lg py-2 pl-3 pr-8 text-xs font-medium text-slate-200 focus:outline-none focus:border-rose-500 transition-colors appearance-none cursor-pointer"
            >
              {CUISINES_LIST.map((cuisine) => (
                <option key={cuisine} value={cuisine}>
                  {cuisine} {cuisine === "All" ? "Cuisines" : ""}
                </option>
              ))}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none border-l-4 border-r-4 border-t-4 border-transparent border-t-slate-400 w-0 h-0" />
          </div>
        </div>

        {/* Vibe row filter */}
        <div className="flex flex-col gap-1.5" id="vibe-filter">
          <label className="text-[11px] font-bold text-slate-400 tracking-wider uppercase">Vibe / Mood</label>
          <div className="relative">
            <select
              value={filters.vibe}
              onChange={(e) => handleVibeChange(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700/80 rounded-lg py-2 pl-3 pr-8 text-xs font-medium text-slate-200 focus:outline-none focus:border-rose-500 transition-colors appearance-none cursor-pointer"
            >
              {VIBES_LIST.map((vibe) => (
                <option key={vibe} value={vibe}>
                  {vibe} {vibe === "All" ? "Moods" : ""}
                </option>
              ))}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none border-l-4 border-r-4 border-t-4 border-transparent border-t-slate-400 w-0 h-0" />
          </div>
        </div>
      </div>

      {/* Dietary selection section */}
      <div className="mt-5 pt-4 border-t border-slate-800/40" id="dietary-filter">
        <label className="block text-[11px] font-bold text-slate-400 tracking-wider uppercase mb-2">Dietary Restrictions</label>
        <div className="flex flex-wrap gap-2">
          {DIETARY_TAGS_LIST.map((diet) => {
            const isSelected = filters.dietary.includes(diet);
            return (
              <button
                key={diet}
                onClick={() => handleDietaryToggle(diet)}
                className={`px-3 py-1 rounded-full text-xs font-medium cursor-pointer transition-all flex items-center gap-1 border ${
                  isSelected
                    ? "bg-emerald-500/10 border-emerald-500 text-emerald-400 shadow-sm"
                    : "bg-slate-800/40 border-slate-750 text-slate-350 hover:bg-slate-800"
                }`}
              >
                <div className={`w-1.5 h-1.5 rounded-full ${isSelected ? "bg-emerald-400" : "bg-slate-600"}`} />
                {diet}
              </button>
            );
          })}
        </div>
      </div>

      {/* Matching status indicator */}
      <div className="mt-4 flex items-center justify-between text-xs text-slate-400 bg-slate-900/40 p-2.5 rounded-lg border border-slate-800/40">
        <span className="flex items-center gap-1">
          <Zap className="h-3 w-3 text-amber-400" />
          Options pool: <strong className="text-slate-200">{matchesCount}</strong> foods available
        </span>
        {matchesCount === 0 && <span className="text-rose-400">Match base empty! Relax filters.</span>}
      </div>
    </div>
  );
}
