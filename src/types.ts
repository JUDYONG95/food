/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface FoodOption {
  id: string;
  name: string;
  cuisine: string;
  mealTimes: string[]; // "Breakfast" | "Lunch" | "Dinner" | "Dessert"
  vibe: string;       // "Cozy" | "Healthy" | "Spicy" | "Sweet" | "Quick & Easy" | "Rich & Indulgent"
  description: string;
  ingredients: string[];
  imageUrl: string;
  isCustom?: boolean;
  dietaryTags: string[]; // "Vegan" | "Vegetarian" | "Gluten-Free" | "Dairy-Free" | "Halal"
  prepTime: string;
}

export interface FilterState {
  cuisine: string;       // "All" or specific
  mealTime: string;      // "All" or specific
  vibe: string;          // "All" or specific
  dietary: string[];     // selected tags
}

export interface RollHistoryItem {
  id: string;
  foodId: string;
  foodName: string;
  rolledAt: string;
  cuisine: string;
  vibe: string;
}
