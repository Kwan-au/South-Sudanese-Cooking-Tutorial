import { useState } from 'react';
import { SOUTH_SUDANESE_RECIPES } from './data';
import { Recipe } from './types';
import VideoPlayer from './components/VideoPlayer';
import IngredientsList from './components/IngredientsList';
import AICompanion from './components/AICompanion';
import RecipeCreator from './components/RecipeCreator';
import Glossary from './components/Glossary';
import { ChefHat, BookOpen, Clock, Flame, GraduationCap, ChevronRight, HelpCircle, UtensilsCrossed } from 'lucide-react';

export default function App() {
  const [recipes, setRecipes] = useState<Recipe[]>(SOUTH_SUDANESE_RECIPES);
  const [selectedRecipeId, setSelectedRecipeId] = useState<string>(SOUTH_SUDANESE_RECIPES[0].id);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const activeRecipe = recipes.find((r) => r.id === selectedRecipeId) || recipes[0];

  const handleRecipeSelect = (id: string) => {
    setSelectedRecipeId(id);
    setCurrentStepIndex(0);
    setIsPlaying(false);
  };

  const handleStepChange = (index: number) => {
    if (index >= 0 && index < activeRecipe.steps.length) {
      setCurrentStepIndex(index);
    }
  };

  const handleRecipeCreated = (newRecipe: Recipe) => {
    // Add the generated recipe to the local list, and select it
    setRecipes((prev) => [...prev, newRecipe]);
    setSelectedRecipeId(newRecipe.id);
    setCurrentStepIndex(0);
    setIsPlaying(false);
  };

  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case 'Easy': return 'text-emerald-700 bg-emerald-100 border-emerald-200';
      case 'Medium': return 'text-amber-700 bg-amber-100 border-amber-200';
      default: return 'text-red-700 bg-red-100 border-red-200';
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F5F2] text-[#2A2723] font-sans antialiased pb-16">
      {/* Upper Colored Border */}
      <div className="h-2 bg-[#D44E28] w-full animate-pulse" />

      {/* Main Header Container */}
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-[#E5E1DA] pb-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-[#D44E28] rounded-full flex items-center justify-center shadow-md relative transform hover:rotate-12 transition-transform">
              <span className="text-2xl">🇸🇸</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-[#F1EFE9] text-[#4A453E] border border-[#E5E1DA] font-mono text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Traditional Culinary Class
                </span>
              </div>
              <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#2A2723] tracking-tight mt-1">
                SUDANESE <span className="text-[#D44E28]">KITCHEN</span>
              </h1>
              <p className="text-xs sm:text-sm text-[#6B6359] font-sans mt-0.5">
                Learn authentic South Sudanese recipes through interactive, step-by-step video tutorials
              </p>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="flex gap-4 bg-white border border-[#E5E1DA] p-4 rounded-[24px] shadow-sm self-start md:self-auto hover:border-[#D44E28] transition-colors">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[#FDF8F6] text-[#D44E28] rounded-xl">
                <GraduationCap size={20} />
              </div>
              <div>
                <span className="text-[10px] text-[#9A938A] font-mono font-bold block uppercase tracking-wider">COURSES AVAILABLE</span>
                <span className="font-display font-bold text-[#2A2723] text-sm">{recipes.length} Cooking Lessons</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mt-6">
        {/* Left Column: Interactive Classroom (Video + Info) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          {/* Simulated Video Player */}
          <VideoPlayer
            recipe={activeRecipe}
            currentStepIndex={currentStepIndex}
            onStepChange={handleStepChange}
            isPlaying={isPlaying}
            onPlayingChange={setIsPlaying}
          />

          {/* Recipe Overview Info Bar as a Bento Card */}
          <div className="bg-white rounded-[24px] p-6 border border-[#E5E1DA] shadow-sm hover:border-[#D44E28] transition-colors duration-300 flex flex-col gap-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#2A2723] tracking-tight">
                  {activeRecipe.name}
                </h2>
                {activeRecipe.traditionalName && (
                  <p className="text-xs sm:text-sm font-semibold text-[#D44E28] font-display mt-0.5">
                    {activeRecipe.traditionalName}
                  </p>
                )}
              </div>

              {/* Badges */}
              <div className="flex flex-wrap gap-2">
                <span className={`text-[11px] font-sans font-bold px-2.5 py-1 rounded-lg border uppercase tracking-wide ${getDifficultyColor(activeRecipe.difficulty)}`}>
                  {activeRecipe.difficulty} Level
                </span>
                <span className="bg-[#F1EFE9] text-[#4A453E] border border-[#E5E1DA] text-[11px] font-sans font-bold px-2.5 py-1 rounded-lg uppercase tracking-wide flex items-center gap-1">
                  <Clock size={12} className="text-[#D44E28]" />
                  <span>{activeRecipe.prepTime + activeRecipe.cookTime} MIN</span>
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#6B6359] leading-relaxed font-sans">
              {activeRecipe.description}
            </p>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-3 gap-4 border-t border-[#E5E1DA] pt-4">
              <div className="text-center bg-[#FAF9F6] border border-[#EEECE6] rounded-xl p-3">
                <span className="text-[10px] text-[#9A938A] font-mono font-bold uppercase block mb-1">PREP TIME</span>
                <span className="font-display font-bold text-[#2A2723] text-sm sm:text-base">{activeRecipe.prepTime}m</span>
              </div>
              <div className="text-center bg-[#FAF9F6] border border-[#EEECE6] rounded-xl p-3">
                <span className="text-[10px] text-[#9A938A] font-mono font-bold uppercase block mb-1">COOK TIME</span>
                <span className="font-display font-bold text-[#2A2723] text-sm sm:text-base">{activeRecipe.cookTime}m</span>
              </div>
              <div className="text-center bg-[#FAF9F6] border border-[#EEECE6] rounded-xl p-3">
                <span className="text-[10px] text-[#9A938A] font-mono font-bold uppercase block mb-1">SERVINGS</span>
                <span className="font-display font-bold text-[#2A2723] text-sm sm:text-base">{activeRecipe.servings} people</span>
              </div>
            </div>

            {/* Step Progress Trail */}
            <div>
              <span className="text-[10px] font-bold font-mono text-[#9A938A] tracking-wider block mb-3">TUTORIAL OUTLINE &amp; TIMELINE</span>
              <div className="flex flex-col gap-2">
                {activeRecipe.steps.map((step, idx) => (
                  <button
                    key={step.id}
                    onClick={() => handleStepChange(idx)}
                    className={`flex items-start gap-4 p-3 rounded-xl text-left border transition ${idx === currentStepIndex ? 'border-[#D44E28] bg-[#FDF8F6] text-[#2A2723] font-medium' : 'border-[#E5E1DA] hover:bg-[#FAF9F6] hover:border-[#9A938A]'}`}
                  >
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center font-mono text-xs font-bold ${idx === currentStepIndex ? 'bg-[#D44E28] text-white' : 'bg-[#F1EFE9] text-[#4A453E]'}`}>
                      {step.id}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-xs sm:text-sm font-display font-bold leading-none">{step.title}</h4>
                        <span className="text-[10px] font-mono text-[#9A938A] whitespace-nowrap">{step.durationSeconds}s clip</span>
                      </div>
                      <p className="text-xs text-[#6B6359] font-sans mt-1 line-clamp-1">{step.instruction}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Ingredients & Equipment list */}
          <IngredientsList
            recipe={activeRecipe}
            activeIngredients={activeRecipe.steps[currentStepIndex].activeIngredients}
            activeEquipment={activeRecipe.steps[currentStepIndex].activeEquipment}
          />
        </div>

        {/* Right Column: Companion, Recipe Selector & Creator */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* AI Kitchen Assistant */}
          <AICompanion
            recipe={activeRecipe}
            currentStepIndex={currentStepIndex}
          />

          {/* Cooking Lessons Selector */}
          <div className="bg-white rounded-[24px] p-6 border border-[#E5E1DA] shadow-sm hover:border-[#D44E28] transition-colors duration-300">
            <h3 className="font-display font-bold text-lg text-[#2A2723] mb-4 flex items-center gap-2">
              <BookOpen size={18} className="text-[#D44E28]" />
              <span>Select Cooking Lesson</span>
            </h3>
            <div className="flex flex-col gap-2.5 max-h-[350px] overflow-y-auto pr-1">
              {recipes.map((r) => {
                const isActive = r.id === selectedRecipeId;
                return (
                  <button
                    key={r.id}
                    onClick={() => handleRecipeSelect(r.id)}
                    className={`w-full p-3.5 rounded-xl text-left border transition flex gap-3.5 items-start ${isActive ? 'border-[#D44E28] bg-[#FDF8F6] text-[#2A2723] font-medium' : 'border-[#E5E1DA] hover:bg-[#FAF9F6]'}`}
                  >
                    {/* Tiny thumbnail placeholder or emoji */}
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0 relative ${isActive ? 'bg-[#D44E28] text-white' : 'bg-[#F1EFE9] text-[#4A453E]'}`}>
                      {r.category === 'stew' && '🍲'}
                      {r.category === 'bread' && '🫓'}
                      {r.category === 'porridge' && '🥣'}
                      {r.category === 'beverage' && '🥤'}
                      {r.category === 'snack' && '🥟'}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="text-[10px] font-bold font-mono tracking-wider uppercase text-[#9A938A]">
                          {r.category}
                        </span>
                        <span className="text-[10px] font-mono text-[#9A938A]">
                          {r.steps.length} Steps
                        </span>
                      </div>
                      <h4 className="text-xs sm:text-sm font-display font-bold truncate mt-0.5 text-[#2A2723]">
                        {r.name}
                      </h4>
                      <p className="text-[10.5px] text-[#6B6359] font-sans truncate mt-1">
                        {r.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* AI Recipe Creator */}
          <RecipeCreator onRecipeCreated={handleRecipeCreated} />
        </div>
      </main>

      {/* Deep-Dive Educational Glossary */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <Glossary />
      </section>

      {/* Bento Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-[#E5E1DA] flex flex-col sm:flex-row items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-[#9A938A] gap-4">
        <span>Production: Juba Media Collective</span>
        <span>&copy; 2026 Traditional Culinary Archive</span>
        <span>Verified Authentic Recipe</span>
      </footer>
    </div>
  );
}
