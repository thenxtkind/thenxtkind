export interface Recipe {
  id: number;
  slug: string;
  title: string;
  description: string;
  image: string;
  prepTime: string;
  servings: string;
  difficulty: "Easy" | "Medium" | "Hard";
  category: "Breakfast" | "Lunch" | "Snacks" | "Desserts";
  ingredients: string[];
  instructions: string[];
  nutrition: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
}

export const recipes: Recipe[] = [
  {
    id: 1,
    slug: "nxtkind-smoothie-bowl",
    title: "NXTKIND Power Smoothie Bowl",
    description: "Start your day with this nutrient-packed smoothie bowl featuring our vanilla blend",
    image: "/nxtProduct_vanilla.png",
    prepTime: "5 min",
    servings: "1",
    difficulty: "Easy",
    category: "Breakfast",
    ingredients: [
      "1 scoop NXTKIND Vanilla",
      "1 frozen banana",
      "1/2 cup frozen berries",
      "1/2 cup almond milk",
      "1 tbsp chia seeds",
      "Fresh berries for topping"
    ],
    instructions: [
      "Blend NXTKIND, banana, berries, and almond milk until smooth",
      "Pour into a bowl",
      "Top with chia seeds and fresh berries",
      "Enjoy immediately"
    ],
    nutrition: {
      calories: 320,
      protein: 25,
      carbs: 35,
      fat: 8
    }
  },
  {
    id: 2,
    slug: "chocolate-energy-balls",
    title: "Chocolate Energy Balls",
    description: "Perfect pre-workout snack with NXTKIND chocolate blend",
    image: "/nxtProduct_chocolate.png",
    prepTime: "15 min",
    servings: "12 balls",
    difficulty: "Easy",
    category: "Snacks",
    ingredients: [
      "1 scoop NXTKIND Chocolate",
      "1 cup dates, pitted",
      "1/2 cup almonds",
      "2 tbsp cocoa powder",
      "1 tbsp coconut oil",
      "1 tsp vanilla extract"
    ],
    instructions: [
      "Soak dates in warm water for 10 minutes",
      "Process all ingredients in a food processor",
      "Roll into 12 balls",
      "Refrigerate for 30 minutes before serving"
    ],
    nutrition: {
      calories: 85,
      protein: 4,
      carbs: 12,
      fat: 3
    }
  },
  {
    id: 3,
    slug: "coffee-protein-pancakes",
    title: "Coffee Protein Pancakes",
    description: "Fluffy pancakes with a caffeine kick from NXTKIND coffee blend",
    image: "/nxtProduct_coffee.png",
    prepTime: "20 min",
    servings: "2",
    difficulty: "Medium",
    category: "Breakfast",
    ingredients: [
      "1 scoop NXTKIND Coffee",
      "1 cup oat flour",
      "1 banana, mashed",
      "1 egg",
      "1/2 cup almond milk",
      "1 tsp baking powder",
      "1 tbsp maple syrup"
    ],
    instructions: [
      "Mix dry ingredients in a bowl",
      "Whisk wet ingredients separately",
      "Combine wet and dry ingredients",
      "Cook on griddle for 2-3 minutes per side",
      "Serve with maple syrup"
    ],
    nutrition: {
      calories: 280,
      protein: 18,
      carbs: 42,
      fat: 6
    }
  },
  {
    id: 4,
    slug: "unflavored-veggie-soup",
    title: "Creamy Veggie Soup",
    description: "Comforting soup enhanced with NXTKIND unflavored blend",
    image: "/nxtProduct_unflavored.png",
    prepTime: "25 min",
    servings: "4",
    difficulty: "Easy",
    category: "Lunch",
    ingredients: [
      "1 scoop NXTKIND Unflavored",
      "2 cups mixed vegetables",
      "1 onion, diced",
      "2 cloves garlic",
      "3 cups vegetable broth",
      "1/2 cup coconut milk",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Sauté onion and garlic until fragrant",
      "Add vegetables and broth, simmer 15 minutes",
      "Blend until smooth",
      "Stir in NXTKIND and coconut milk",
      "Season and serve hot"
    ],
    nutrition: {
      calories: 180,
      protein: 12,
      carbs: 22,
      fat: 5
    }
  },
  {
    id: 5,
    slug: "vanilla-overnight-oats",
    title: "Vanilla Overnight Oats",
    description: "Make-ahead breakfast with NXTKIND vanilla for sustained energy",
    image: "/nxtProduct_vanilla.png",
    prepTime: "10 min + overnight",
    servings: "1",
    difficulty: "Easy",
    category: "Breakfast",
    ingredients: [
      "1 scoop NXTKIND Vanilla",
      "1/2 cup rolled oats",
      "1/2 cup almond milk",
      "1 tbsp chia seeds",
      "1 tbsp honey",
      "Fresh fruit for topping"
    ],
    instructions: [
      "Mix all ingredients in a jar",
      "Refrigerate overnight",
      "Stir well in the morning",
      "Top with fresh fruit and enjoy"
    ],
    nutrition: {
      calories: 350,
      protein: 22,
      carbs: 48,
      fat: 8
    }
  },
  {
    id: 6,
    slug: "chocolate-protein-muffins",
    title: "Chocolate Protein Muffins",
    description: "Guilt-free muffins packed with protein from NXTKIND chocolate",
    image: "/nxtProduct_chocolate.png",
    prepTime: "30 min",
    servings: "6 muffins",
    difficulty: "Medium",
    category: "Snacks",
    ingredients: [
      "1 scoop NXTKIND Chocolate",
      "1 cup almond flour",
      "1/4 cup cocoa powder",
      "1/4 cup honey",
      "2 eggs",
      "1/4 cup coconut oil",
      "1 tsp baking powder"
    ],
    instructions: [
      "Preheat oven to 350°F",
      "Mix dry ingredients in a bowl",
      "Whisk wet ingredients separately",
      "Combine and pour into muffin tin",
      "Bake for 18-20 minutes"
    ],
    nutrition: {
      calories: 220,
      protein: 8,
      carbs: 18,
      fat: 14
    }
  }
];

export const categories = ["All", "Breakfast", "Snacks", "Lunch", "Desserts"];

export function getRecipeBySlug(slug: string): Recipe | undefined {
  return recipes.find((recipe) => recipe.slug === slug);
}

export function getRecipesByCategory(category: string): Recipe[] {
  if (category === "All") {
    return recipes;
  }
  return recipes.filter((recipe) => recipe.category === category);
}
