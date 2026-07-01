export interface Ingredient {
  name: string;
  quantity: string;
  unit: string;
  traditionalName?: string;
  substitute?: string;
  description?: string;
  category: 'greens' | 'grains' | 'nuts-oils' | 'meats' | 'spices' | 'beverages' | 'other';
}

export interface CookingStep {
  id: number;
  title: string;
  instruction: string;
  videoSlideText: string; // The subtitle text shown in the video simulation
  translations?: Record<string, string>; // Subtitle translations in South Sudanese tribal languages
  durationSeconds: number; // Time estimated for this step
  visualAnimationType: 'chop' | 'pour' | 'stir' | 'boil' | 'sizzle' | 'ferment' | 'serve';
  soundType?: 'chop' | 'sizzle' | 'boil' | 'pour' | 'bell';
  activeIngredients: string[]; // Ingredients used in this specific step
  activeEquipment: string[]; // Equipment used in this specific step
}

export interface Recipe {
  id: string;
  name: string;
  traditionalName?: string;
  description: string;
  category: 'stew' | 'bread' | 'porridge' | 'beverage' | 'snack';
  prepTime: number; // in minutes
  cookTime: number; // in minutes
  difficulty: 'Easy' | 'Medium' | 'Hard';
  servings: number;
  ingredients: Ingredient[];
  equipment: string[];
  steps: CookingStep[];
  imageUrl: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: string;
}

export interface CookingSessionState {
  recipeId: string;
  currentStepIndex: number;
  isPlaying: boolean;
  playbackSpeed: number; // 0.5, 1, 1.5, 2
  elapsedSeconds: number;
  isAutoAdvance: boolean;
  muted: boolean;
}
