/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FoodOption } from "../types";
import { Clock, Tag, Compass, List, Heart, RotateCcw } from "lucide-react";

interface FoodCardProps {
  food: FoodOption;
  onClose?: () => void;
  isFavorite?: boolean;
  onToggleFavorite?: (id: string) => void;
}

export default function FoodCard({ food, onClose, isFavorite, onToggleFavorite }: FoodCardProps) {
  return (
    <div 
      className="bg-slate-850 rounded-3xl border border-slate-750 overflow-hidden shadow-2xl relative transition-all"
      id={`food-card-${food.id}`}
    >
      {/* Absolute design accent details */}
      <div className="absolute top-4 left-4 z-10 flex gap-2">
        <span className="bg-slate-900/80 backdrop-blur-md text-white border border-slate-8 w-max px-3 py-1 rounded-full text-xs font-semibold tracking-wide flex items-center gap-1.5 shadow-md">
          <Compass className="h-3 w-3 text-rose-500" />
          {food.cuisine}
        </span>
        {food.isCustom && (
          <span className="bg-rose-500/95 text-white shadow-md shadow-rose-550/10 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase">
            Custom
          </span>
        )}
      </div>

      {/* Hero Image Block */}
      <div className="relative h-56 w-full group overflow-hidden bg-slate-900">
        <img
          src={food.imageUrl}
          alt={food.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent" />
        
        {/* Favorite & Close floating triggers */}
        <div className="absolute top-4 right-4 z-10 flex gap-2">
          {onToggleFavorite && (
            <button
              id={`favorite-button-${food.id}`}
              onClick={() => onToggleFavorite(food.id)}
              className="p-2.5 rounded-full bg-slate-900/80 backdrop-blur-md border border-slate-750 hover:bg-slate-850 transition-colors text-rose-500 shadow-md cursor-pointer"
            >
              <Heart className={`h-4.5 w-4.5 ${isFavorite ? "fill-rose-500" : ""}`} />
            </button>
          )}
          {onClose && (
            <button
              id="close-card-button"
              onClick={onClose}
              className="p-2.5 rounded-full bg-slate-900/80 backdrop-blur-md border border-slate-750 hover:bg-slate-850 transition-colors text-slate-400 hover:text-white shadow-md cursor-pointer"
            >
              <RotateCcw className="h-4.5 w-4.5" />
            </button>
          )}
        </div>
      </div>

      {/* Main Body Content */}
      <div className="p-6">
        {/* Core name info */}
        <div className="flex flex-col gap-1 mb-4">
          <h2 className="text-2xl font-extrabold text-white tracking-tight leading-tight">
            {food.name}
          </h2>
          
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-2 text-xs text-slate-400 font-medium">
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-rose-400" />
              Prep/Cook: {food.prepTime}
            </span>
            <span className="flex items-center gap-1">
              <Tag className="h-3.5 w-3.5 text-rose-400" />
              Mood: {food.vibe}
            </span>
          </div>
        </div>

        {/* Dietary specification row list */}
        {food.dietaryTags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4 border-b border-slate-800/40 pb-4">
            {food.dietaryTags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 rounded-md text-[10px] font-semibold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Description summary paragraph */}
        <div className="mb-5">
          <p className="text-sm leading-relaxed text-slate-300">
            {food.description}
          </p>
        </div>

        {/* Key Ingredients checklist section */}
        {food.ingredients.length > 0 && (
          <div className="bg-slate-900/60 rounded-2xl p-4 border border-slate-800/50">
            <span className="flex items-center gap-2 text-[11px] font-bold text-slate-400 tracking-wider uppercase mb-3">
              <List className="h-3.5 w-3.5 text-rose-500" />
              Key Ingredients
            </span>
            <ul className="grid grid-cols-2 gap-2 text-xs text-slate-300 font-medium">
              {food.ingredients.map((ing, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-rose-500 mt-1">•</span>
                  <span>{ing}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
