/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FoodOption } from "./types";

export const PRESET_FOODS: FoodOption[] = [
  {
    id: "neapolitan-pizza",
    name: "Neapolitan Pizza",
    cuisine: "Italian",
    mealTimes: ["Lunch", "Dinner"],
    vibe: "Rich & Indulgent",
    prepTime: "25 - 30 mins",
    description: "Classic Italian wood-fired pizza with an airy, blistered crust, rich tomato base, bubbly fresh mozzarella, aromatic basil, and a generous drizzle of extra virgin olive oil.",
    ingredients: [
      "Neapolitan Pizza Dough",
      "San Marzano Tomatoes",
      "Fresh Mozzarella di Bufala",
      "Fresh Basil Leaves",
      "Extra Virgin Olive Oil",
      "Sea Salt"
    ],
    imageUrl: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop&q=80",
    dietaryTags: ["Vegetarian"]
  },
  {
    id: "avocado-sushi",
    name: "Fresh Avocado Sushi Roll",
    cuisine: "Japanese",
    mealTimes: ["Lunch", "Dinner"],
    vibe: "Healthy",
    prepTime: "15 - 20 mins",
    description: "Delicate and crisp maki rolls with perfectly seasoned sushi rice, sheets of toasted nori, buttery ripe avocado, refreshing cucumber spears, and sprinkled with toasted sesame seeds.",
    ingredients: [
      "Sushi Rice (seasoned with vinegar)",
      "Nori Sheets",
      "Ripe Avocado",
      "Cucumber",
      "Pickled Ginger & Wasabi",
      "Toasted Sesame Seeds"
    ],
    imageUrl: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&auto=format&fit=crop&q=80",
    dietaryTags: ["Vegan", "Vegetarian", "Gluten-Free", "Dairy-Free", "Halal"]
  },
  {
    id: "double-cheeseburger",
    name: "Double Smash Cheeseburger",
    cuisine: "American",
    mealTimes: ["Lunch", "Dinner"],
    vibe: "Rich & Indulgent",
    prepTime: "15 mins",
    description: "Sizzling double smashed beef patties, crispy edge lacy crust, melted gooey sharp cheddar, dill pickle rounds, grilled caramelized onions, served inside a toasted buttery brioche bun with house special burger sauce.",
    ingredients: [
      "Ground Beef Patties (80/20 mix)",
      "Brioche Bun",
      "Sharp Cheddar Cheese slices",
      "Caramelized Onions",
      "Dill Pickles",
      "Special House Sauce (Mayo, Ketchup, Mustard, Relish)"
    ],
    imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80",
    dietaryTags: []
  },
  {
    id: "street-tacos",
    name: "Asada Street Tacos",
    cuisine: "Mexican",
    mealTimes: ["Lunch", "Dinner"],
    vibe: "Quick & Easy",
    prepTime: "15 - 20 mins",
    description: "Authentic street-style tacos served on double warm corn tortillas, topped with tender flame-grilled carne asada, freshly diced red onions, crisp cilantro leaves, with a side of limes and spicy roasted salsa verde.",
    ingredients: [
      "Carne Asada (Flame-grilled steak)",
      "Small Corn Tortillas",
      "Diced White Onions",
      "Fresh Cilantro",
      "Lime Wedges",
      "Roasted Salsa Verde"
    ],
    imageUrl: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&auto=format&fit=crop&q=80",
    dietaryTags: ["Gluten-Free", "Dairy-Free"]
  },
  {
    id: "creamy-carbonara",
    name: "Roman Rigatoni Carbonara",
    cuisine: "Italian",
    mealTimes: ["Dinner"],
    vibe: "Cozy",
    prepTime: "20 - 25 mins",
    description: "Rich, velvety, egg-based Roman classic pasta. Made traditionally without any cream, throwing together hot rigatoni or spaghetti with crispy cured guanciale, rich yolks, lots of Pecorino Romano and freshly cracked black pepper.",
    ingredients: [
      "Rigatoni or Spaghetti",
      "Guanciale or Pancetta",
      "Fresh Egg Yolks",
      "Pecorino Romano Cheese",
      "Freshly Cracked Black Pepper",
      "Sea Salt"
    ],
    imageUrl: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=600&auto=format&fit=crop&q=80",
    dietaryTags: []
  },
  {
    id: "tonkotsu-ramen",
    name: "Spicy Tonkotsu Ramen",
    cuisine: "Japanese",
    mealTimes: ["Lunch", "Dinner"],
    vibe: "Cozy",
    prepTime: "20 mins",
    description: "Deeply comforting ramen with a rich, opaque 24-hour pork bone broth, springy ramen noodles, tender chashu pork belly slices, soft-boiled marinated ajitama egg, bamboo shoots, and a signature spicy rayu chili oil drift.",
    ingredients: [
      "Ramen Noodles",
      "Tonkotsu Broth Base",
      "Chashu Pork Belly",
      "Ajitama Marinated Egg",
      "Mayu (Black Garlic Oil) & Rayu (Chili Oil)",
      "Green Onions & Nori Sheet"
    ],
    imageUrl: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&auto=format&fit=crop&q=80",
    dietaryTags: ["Spicy"]
  },
  {
    id: "thai-green-curry",
    name: "Simmering Thai Green Curry",
    cuisine: "Thai",
    mealTimes: ["Lunch", "Dinner"],
    vibe: "Spicy",
    prepTime: "25 mins",
    description: "An incredibly aromatic green curry made with fragrant local herbs, green chilies, creamy coconut milk, bamboo shoots, baby corn, sweet bell peppers, organic tofucubes, and freshly torn sweet Thai basil.",
    ingredients: [
      "Thai Green Curry Paste",
      "Coconut Milk",
      "Organic Firm Tofu cubes",
      "Bamboo Shoots & Eggplants",
      "Thai Sweet Basil Leaves",
      "Steamed Jasmine Rice"
    ],
    imageUrl: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=600&auto=format&fit=crop&q=80",
    dietaryTags: ["Vegan", "Vegetarian", "Gluten-Free", "Dairy-Free", "Halal", "Spicy"]
  },
  {
    id: "greek-salad",
    name: "Crisp Greek Farmer's Salad",
    cuisine: "Mediterranean",
    mealTimes: ["Lunch"],
    vibe: "Healthy",
    prepTime: "10 mins",
    description: "A bright, refreshing, sun-kissed salad tossed with thick blocks of creamy Greek feta cheese, juicy heirloom garden tomatoes, crisp seedless cucumbers, Kalamata olives, thinly sliced red onion, and extra virgin olive oil.",
    ingredients: [
      "Heirloom Tomatoes",
      "Cucumbers",
      "Kalamata Olives",
      "Greek Feta Cheese Block",
      "Red Onion slices",
      "Dried Oregano & Olive Oil"
    ],
    imageUrl: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&auto=format&fit=crop&q=80",
    dietaryTags: ["Vegetarian", "Gluten-Free"]
  },
  {
    id: "belgian-waffles",
    name: "Classic Berry Belgian Waffles",
    cuisine: "French",
    mealTimes: ["Breakfast"],
    vibe: "Sweet",
    prepTime: "15 mins",
    description: "Golden-brown, fluffy Belgian waffles with deep square grid pockets, embedded with caramelized pearl sugar, piled high with fresh farm strawberries, wild blueberries, sweetened vanilla whipped cream, and Grade A maple syrup.",
    ingredients: [
      "Sweetened Waffle Batter",
      "Fresh Strawberries & Blueberries",
      "Pearl Sugar",
      "Vanilla Whipped Cream",
      "Pure Maple Syrup",
      "Powdered Sugar dust"
    ],
    imageUrl: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?w=600&auto=format&fit=crop&q=80",
    dietaryTags: ["Vegetarian"]
  },
  {
    id: "acai-bowl",
    name: "Organic Açai Berry Super Bowl",
    cuisine: "Brazilian",
    mealTimes: ["Breakfast"],
    vibe: "Healthy",
    prepTime: "10 mins",
    description: "Frosty, thick-blended pure Amazonian açai pulp base, beautifully decorated in precise rows of toasted seed organic granola, ripe hand-sliced bananas, juicy fresh strawberries, wild bees honey, and black organic chia seeds.",
    ingredients: [
      "Frozen Açai Berry Pulp",
      "Gluten-Free Granola",
      "Ripe Banana & Fresh Strawberries",
      "Hemp & Chia Seeds",
      "Organic Honey or Agave nectar",
      "Toasted Coconut Flakes"
    ],
    imageUrl: "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=600&auto=format&fit=crop&q=80",
    dietaryTags: ["Vegan", "Vegetarian", "Gluten-Free", "Dairy-Free"]
  },
  {
    id: "butter-chicken",
    name: "Rich Butter Chicken & Naan",
    cuisine: "Indian",
    mealTimes: ["Dinner"],
    vibe: "Cozy",
    prepTime: "30 mins",
    description: "Tender, succulent clay-oven tandoori chicken chunks simmered delicately in a silky smooth, highly spiced, sweet-savory tomato curd butter and cream sauce, served paired with piping hot garlic butter flat naan.",
    ingredients: [
      "Tandoori Spiced Chicken Thighs",
      "Creamy Tomato Butter Gravy (Makhani)",
      "Ginger-Garlic Paste",
      "Garam Masala & Fenugreek",
      "Fresh Cilantro garnish",
      "Garlic Butter Naan flatbread"
    ],
    imageUrl: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&auto=format&fit=crop&q=80",
    dietaryTags: ["Halal"]
  },
  {
    id: "falafel-wrap",
    name: "Crisp Falafel Hummus Wrap",
    cuisine: "Mediterranean",
    mealTimes: ["Lunch", "Dinner"],
    vibe: "Quick & Easy",
    prepTime: "15 mins",
    description: "Freshly prepared crispy herb falafel fritters packed into a soft warm lavash wrap, layered with rich garlic-chickpea hummus, refreshing diced cucumbers, tomatoes, shredded iceberg lettuce, and dripping with creamy tahini sauce.",
    ingredients: [
      "Crisp Chickpea Falafels",
      "Pita or Lavash Bread Wrap",
      "Homemade Garlic Hummus",
      "Tahini Sesame Dressing",
      "Chopped Salad (Cucumber & Tomato)",
      "Pickled Turnips"
    ],
    imageUrl: "https://images.unsplash.com/photo-1547058881-aa0edd92aab3?w=600&auto=format&fit=crop&q=80",
    dietaryTags: ["Vegan", "Vegetarian", "Dairy-Free"]
  }
];

export const CUISINES_LIST = ["All", "Italian", "Japanese", "American", "Mexican", "Thai", "Mediterranean", "French", "Brazilian", "Indian"];
export const MEAL_TIMES_LIST = ["All", "Breakfast", "Lunch", "Dinner"];
export const VIBES_LIST = ["All", "Cozy", "Healthy", "Spicy", "Sweet", "Quick & Easy", "Rich & Indulgent"];
export const DIETARY_TAGS_LIST = ["Vegan", "Vegetarian", "Gluten-Free", "Dairy-Free", "Halal"];
