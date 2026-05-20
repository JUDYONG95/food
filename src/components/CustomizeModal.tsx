/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { FoodOption } from "../types";
import { Plus, Trash2, X, ChefHat, Check, AlertCircle } from "lucide-react";
import { DIETARY_TAGS_LIST, MEAL_TIMES_LIST, VIBES_LIST } from "../presets";

interface CustomizeModalProps {
  onClose: () => void;
  customFoods: FoodOption[];
  onAddFood: (food: FoodOption) => void;
  onRemoveFood: (id: string) => void;
}

export default function CustomizeModal({
  onClose,
  customFoods,
  onAddFood,
  onRemoveFood,
}: CustomizeModalProps) {
  // Form state
  const [name, setName] = useState("");
  const [cuisine, setCuisine] = useState("Italian");
  const [prepTime, setPrepTime] = useState("15 mins");
  const [description, setDescription] = useState("");
  const [vibe, setVibe] = useState("Cozy");
  const [ingredientsText, setIngredientsText] = useState("");
  const [selectedMealTimes, setSelectedMealTimes] = useState<string[]>(["Lunch", "Dinner"]);
  const [selectedDiets, setSelectedDiets] = useState<string[]>([]);
  const [imageUrl, setImageUrl] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleMealTimeToggle = (meal: string) => {
    if (meal === "All") return;
    setSelectedMealTimes((prev) =>
      prev.includes(meal) ? prev.filter((m) => m !== meal) : [...prev, meal]
    );
  };

  const handleDietaryToggle = (diet: string) => {
    setSelectedDiets((prev) =>
      prev.includes(diet) ? prev.filter((d) => d !== diet) : [...prev, diet]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!name.trim()) {
      setErrorMsg("Please enter a meal name.");
      return;
    }

    if (selectedMealTimes.length === 0) {
      setErrorMsg("Please select at least one meal time.");
      return;
    }

    // Default Unsplash cooking placeholder if image isn't typed
    const finalImageUrl = imageUrl.trim() || "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600&auto=format&fit=crop&q=80";

    const ingredients = ingredientsText
      .split(",")
      .map((item) => item.trim())
      .filter((item) => item.length > 0);

    if (ingredients.length === 0) {
      ingredients.push("Love/Care");
    }

    const newFood: FoodOption = {
      id: `custom-${Date.now()}`,
      name: name.trim(),
      cuisine: cuisine.trim() || "Local",
      mealTimes: selectedMealTimes,
      vibe: vibe,
      description: description.trim() || "A delicious home-cooked meal full of rich, authentic local flavors.",
      ingredients: ingredients,
      imageUrl: finalImageUrl,
      isCustom: true,
      dietaryTags: selectedDiets,
      prepTime: prepTime.trim() || "15 mins",
    };

    onAddFood(newFood);
    
    // Reset fields
    setName("");
    setDescription("");
    setIngredientsText("");
    setImageUrl("");
    setSelectedDiets([]);
    setSelectedMealTimes(["Lunch", "Dinner"]);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto"
      id="modal-backdrop-custom"
    >
      {/* Scrollable Container Panel box */}
      <div 
        className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        id="settings-panel-box"
      >
        {/* Header line segment */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/40">
          <div className="flex items-center gap-2">
            <ChefHat className="h-5 w-5 text-rose-500" />
            <h2 className="text-lg font-bold text-white tracking-tight">Food Customizer</h2>
          </div>
          <button
            id="close-modal-settings"
            onClick={onClose}
            className="p-1 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal content body split into Left Form & Right Lists */}
        <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Left: Input Form Creation */}
          <div>
            <h3 className="font-semibold text-sm text-slate-350 tracking-wider uppercase mb-4 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
              Add Custom Food
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Form errors */}
              {errorMsg && (
                <div className="flex items-center gap-2 text-xs text-rose-450 bg-rose-500/10 border border-rose-500/20 p-2.5 rounded-lg">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Meal Name */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-400">Meal Name *</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Homemade Chili Chicken"
                  className="w-full bg-slate-950 border border-slate-800 focus:border-rose-500/80 rounded-lg py-2 px-3 text-xs text-slate-200 outline-none transition-all placeholder:text-slate-600"
                />
              </div>

              {/* Dual inputs: Cuisine & Prep Time */}
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-slate-400">Cuisine</label>
                  <input
                    type="text"
                    value={cuisine}
                    onChange={(e) => setCuisine(e.target.value)}
                    placeholder="e.g. Chinese"
                    className="w-full bg-slate-950 border border-slate-800 focus:border-rose-500/80 rounded-lg py-2 px-3 text-xs text-slate-200 outline-none transition-all placeholder:text-slate-600"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-slate-400">Prep/Cook Time</label>
                  <input
                    type="text"
                    value={prepTime}
                    onChange={(e) => setPrepTime(e.target.value)}
                    placeholder="e.g. 15 mins"
                    className="w-full bg-slate-950 border border-slate-800 focus:border-rose-500/80 rounded-lg py-2 px-3 text-xs text-slate-200 outline-none transition-all placeholder:text-slate-600"
                  />
                </div>
              </div>

              {/* Meal Times Checklist */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-400">Meal Times * (Multi-select)</label>
                <div className="flex flex-wrap gap-1.5 mt-0.5">
                  {MEAL_TIMES_LIST.filter(m => m !== "All").map((meal) => {
                    const isSelected = selectedMealTimes.includes(meal);
                    return (
                      <button
                        type="button"
                        key={meal}
                        onClick={() => handleMealTimeToggle(meal)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all ${
                          isSelected
                            ? "bg-rose-500 text-white"
                            : "bg-slate-950 border border-slate-800 text-slate-400 hover:bg-slate-800"
                        }`}
                      >
                        {meal}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Vibe selection dropdown */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-400">Vibe / Mood</label>
                <select
                  value={vibe}
                  onChange={(e) => setVibe(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-rose-500/80 rounded-lg py-2 px-3 text-xs text-slate-200 outline-none transition-all cursor-pointer"
                >
                  {VIBES_LIST.filter(v => v !== "All").map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>
              </div>

              {/* Ingredients comma-separated list */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-400">Key Ingredients (Comma-separated)</label>
                <input
                  type="text"
                  value={ingredientsText}
                  onChange={(e) => setIngredientsText(e.target.value)}
                  placeholder="e.g. Egg, Chicken breasts, Soy sauce, Scallions"
                  className="w-full bg-slate-950 border border-slate-800 focus:border-rose-500/80 rounded-lg py-2 px-3 text-xs text-slate-200 outline-none transition-all placeholder:text-slate-600"
                />
              </div>

              {/* Dietary Tags multi-select Selection */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-400">Dietary Restrictions</label>
                <div className="flex flex-wrap gap-1.5 mt-0.5">
                  {DIETARY_TAGS_LIST.map((diet) => {
                    const isSelected = selectedDiets.includes(diet);
                    return (
                      <button
                        type="button"
                        key={diet}
                        onClick={() => handleDietaryToggle(diet)}
                        className={`px-2.5 py-1 rounded-full text-xs font-medium cursor-pointer transition-all flex items-center gap-1 border ${
                          isSelected
                            ? "bg-emerald-500/10 border-emerald-500 text-emerald-400"
                            : "bg-slate-950 border border-slate-850 text-slate-400 hover:bg-slate-800"
                        }`}
                      >
                        {isSelected && <Check className="h-3 w-3" />}
                        {diet}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Description summary notes */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-400">Meal Description</label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Share details about flavor profile or how to prepare..."
                  className="w-full bg-slate-950 border border-slate-800 focus:border-rose-500/80 rounded-lg py-2 px-3 text-xs text-slate-200 outline-none transition-all placeholder:text-slate-600 resize-none"
                />
              </div>

              {/* Option Image link */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-400">Optional Image URL</label>
                <input
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="Leave empty for generic cooking theme photo"
                  className="w-full bg-slate-950 border border-slate-800 focus:border-rose-500/80 rounded-lg py-2 px-3 text-xs text-slate-200 outline-none transition-all placeholder:text-slate-600"
                />
              </div>

              {/* Submit button */}
              <button
                type="submit"
                className="w-full mt-2 bg-rose-500 hover:bg-rose-600 text-white font-bold py-2.5 rounded-lg text-xs leading-none transition-colors cursor-pointer flex items-center justify-center gap-1"
                id="submit-custom-meal-btn"
              >
                <Plus className="h-4 w-4" />
                Add to Spin Pool
              </button>
            </form>
          </div>

          {/* Right: Custom list and presets view status */}
          <div className="flex flex-col h-full border-t md:border-t-0 md:border-l border-slate-800/60 pt-6 md:pt-0 md:pl-6">
            <h3 className="font-semibold text-sm text-slate-350 tracking-wider uppercase mb-4 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              Custom Customizer List ({customFoods.length})
            </h3>

            {customFoods.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-6 bg-slate-950/20 border border-dashed border-slate-800 rounded-2xl">
                <ChefHat className="h-10 w-10 text-slate-600 mb-2" />
                <p className="text-slate-500 text-xs font-medium">No custom foods added yet.</p>
                <p className="text-slate-600 text-[10px] mt-1">Use the form on the left to add your personal kitchen recipes or custom cravings!</p>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto space-y-2 max-h-[350px] pr-1">
                {customFoods.map((food) => (
                  <div
                    key={food.id}
                    className="flex items-center justify-between p-3 bg-slate-950 border border-slate-850 rounded-xl hover:border-slate-800/80 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full overflow-hidden border border-slate-8 p-0.5 shrink-0 bg-slate-900">
                        <img
                          src={food.imageUrl}
                          alt={food.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover rounded-full"
                        />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-white tracking-tight line-clamp-1">
                          {food.name}
                        </span>
                        <span className="text-[10px] font-mono text-slate-500 uppercase">
                          {food.cuisine} • {food.prepTime}
                        </span>
                      </div>
                    </div>

                    <button
                      id={`remove-custom-${food.id}`}
                      onClick={() => onRemoveFood(food.id)}
                      className="p-1.5 text-slate-500 hover:text-rose-500 hover:bg-rose-500/10 rounded-lg transition-colors cursor-pointer"
                      title="Delete recipe entry"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
            
            <div className="mt-4 p-3 bg-slate-950/50 rounded-xl border border-slate-850 text-[10px] text-slate-500 leading-normal">
              <strong>Tip:</strong> Custom foods are temporarily stored in your local browser storage. They will immediately become options in both the **Spin Wheel** and the **Vegas Slot Roller** whenever they match the selected filters!
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
