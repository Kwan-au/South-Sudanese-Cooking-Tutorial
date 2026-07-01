import { useState, useEffect } from 'react';
import { Recipe } from '../types';
import { Sparkles, AlertCircle, ChefHat, Flame, ArrowRight, Loader } from 'lucide-react';

interface RecipeCreatorProps {
  onRecipeCreated: (recipe: Recipe) => void;
}

export default function RecipeCreator({ onRecipeCreated }: RecipeCreatorProps) {
  const [dishName, setDishName] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loadingMessageIdx, setLoadingMessageIdx] = useState(0);

  const LOADING_MESSAGES = [
    'Consulting with traditional elders on authentic ingredients...',
    'Grinding raw peanut paste (Maku/Komal) until ultra-smooth...',
    'Fermenting the virtual sorghum batter (Khumra) for that perfect sour tang...',
    'Polishing the salla griddle and carving the wooden mafraka whisk...',
    'Boiling the stock and mincing fresh jute leaves...',
    'Sizzling the garlic ta\'aleya oil for the ultimate finish...',
    'Plating the dish and setting up the interactive tutorial video player...'
  ];

  // Rotate loading messages
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isGenerating) {
      interval = setInterval(() => {
        setLoadingMessageIdx((prev) => (prev + 1) % LOADING_MESSAGES.length);
      }, 3500);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isGenerating]);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!dishName.trim() || isGenerating) return;

    setIsGenerating(true);
    setError(null);
    setLoadingMessageIdx(0);

    try {
      const response = await fetch('/api/recipes/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dishName: dishName.trim() })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Failed to generate custom recipe');
      }

      const generatedRecipe: Recipe = await response.json();
      onRecipeCreated(generatedRecipe);
      setDishName('');
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'An error occurred while generating the recipe. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const presetDishes = [
    'Tamia (South Sudanese Falafel)',
    'Agut (Beef & Okra Stew)',
    'Gurassa (Thick Spiced Pancake)',
    'Wala-Wala (Thick Millet Porridge)',
    'Gied (Meat & Vegetable Pot)'
  ];

  return (
    <div className="bg-white rounded-[24px] p-6 border border-[#E5E1DA] shadow-sm hover:border-[#D44E28] transition-colors duration-300">
      <div className="flex items-center gap-3.5 mb-5">
        <div className="p-2.5 bg-[#D44E28] text-white rounded-2xl shadow-sm">
          <ChefHat size={20} />
        </div>
        <div>
          <h2 className="font-display font-bold text-lg text-[#2A2723]">
            Request or Generate Any Traditional Dish
          </h2>
          <p className="text-[11px] text-[#6B6359] font-sans leading-normal">
            Mama Asha will compile an interactive step-by-step cooking tutorial on the fly!
          </p>
        </div>
      </div>

      {!isGenerating ? (
        <form onSubmit={handleGenerate} className="flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={dishName}
              onChange={(e) => setDishName(e.target.value)}
              placeholder="E.g., South Sudanese Tamia, Beef Agut, Gurassa..."
              className="flex-1 text-xs sm:text-sm bg-[#FAF9F6] border border-[#E5E1DA] rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#D44E28] focus:border-transparent transition"
              required
            />
            <button
              type="submit"
              disabled={!dishName.trim()}
              className="bg-[#D44E28] hover:bg-orange-700 disabled:bg-slate-200 disabled:text-slate-400 text-white text-xs font-bold font-sans tracking-wide rounded-xl px-5 py-3 shadow-sm transition flex items-center justify-center gap-2 cursor-pointer flex-shrink-0"
            >
              <span>GENERATE LESSON</span>
              <ArrowRight size={14} />
            </button>
          </div>

          {/* Presets */}
          <div>
            <span className="text-[10px] font-bold font-mono text-[#9A938A] tracking-wider block mb-2">SUGGESTED DISHES:</span>
            <div className="flex flex-wrap gap-1.5">
              {presetDishes.map((dish) => (
                <button
                  key={dish}
                  type="button"
                  onClick={() => setDishName(dish)}
                  className="text-[10.5px] font-sans font-medium bg-[#FAF9F6] hover:bg-[#FDF8F6] hover:text-[#D44E28] border border-[#E5E1DA] px-3 py-1.5 rounded-full transition cursor-pointer"
                >
                  {dish}
                </button>
              ))}
            </div>
          </div>
        </form>
      ) : (
        <div className="py-8 flex flex-col items-center justify-center text-center">
          {/* Animated Themed Loader */}
          <div className="relative w-20 h-20 mb-5">
            {/* Pulsing ring */}
            <div className="absolute inset-0 bg-[#FDF8F6] rounded-full animate-ping opacity-70" />
            <div className="absolute inset-2 bg-orange-50 rounded-full animate-pulse" />
            {/* Spinning icon */}
            <div className="absolute inset-0 flex items-center justify-center text-[#D44E28] animate-spin" style={{ animationDuration: '3s' }}>
              <Loader size={36} className="stroke-2" />
            </div>
            {/* Center icon */}
            <div className="absolute inset-0 flex items-center justify-center text-[#2A2723]">
              <Sparkles size={18} className="text-amber-500 animate-bounce" />
            </div>
          </div>

          <p className="text-xs font-bold font-mono text-[#D44E28] uppercase tracking-widest mb-2 animate-pulse">
            MAMA'S KITCHEN IS COOKING...
          </p>
          
          <div className="max-w-md">
            <p className="text-xs sm:text-sm text-[#2A2723] font-medium font-sans h-10 px-4 transition-all duration-500">
              {LOADING_MESSAGES[loadingMessageIdx]}
            </p>
          </div>
        </div>
      )}

      {error && (
        <div className="mt-4 p-3.5 rounded-xl bg-red-50 border border-red-100 text-red-600 text-xs flex items-center gap-2.5 shadow-sm">
          <AlertCircle size={16} className="flex-shrink-0" />
          <p className="flex-1 font-sans">{error}</p>
        </div>
      )}
    </div>
  );
}
