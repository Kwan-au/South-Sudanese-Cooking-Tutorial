import { useState } from 'react';
import { Recipe, Ingredient } from '../types';
import { Check, Info, ToggleLeft, ToggleRight, ArrowRight, HelpCircle, Hammer } from 'lucide-react';

interface IngredientsListProps {
  recipe: Recipe;
  activeIngredients: string[];
  activeEquipment: string[];
}

export default function IngredientsList({
  recipe,
  activeIngredients,
  activeEquipment
}: IngredientsListProps) {
  const [checkedIngredients, setCheckedIngredients] = useState<Record<string, boolean>>({});
  const [useSubstitutes, setUseSubstitutes] = useState(false);

  const toggleCheck = (name: string) => {
    setCheckedIngredients((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  const getCategoryEmoji = (category: string) => {
    switch (category) {
      case 'greens': return '🥬';
      case 'grains': return '🌾';
      case 'nuts-oils': return '🥜';
      case 'meats': return '🥩';
      case 'spices': return '🌶️';
      case 'beverages': return '🥤';
      default: return '📦';
    }
  };

  return (
    <div className="bg-white rounded-[24px] p-6 border border-[#E5E1DA] shadow-sm hover:border-[#D44E28] transition-colors duration-300 flex flex-col gap-6">
      {/* Ingredients Header & Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E5E1DA] pb-4">
        <div>
          <h3 className="font-display font-bold text-lg text-[#2A2723]">
            Ingredients Checklist
          </h3>
          <p className="text-[11px] text-[#6B6359] font-sans">
            Tick off what you have ready. Highlighted items are used in the active step.
          </p>
        </div>

        {/* Substitution Switcher */}
        <button
          onClick={() => setUseSubstitutes(!useSubstitutes)}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-[11px] font-sans font-bold tracking-wide border transition cursor-pointer ${useSubstitutes ? 'bg-[#FDF8F6] border-[#D44E28]/30 text-[#D44E28]' : 'bg-[#FAF9F6] border-[#E5E1DA] text-[#6B6359] hover:bg-[#F1EFE9]'}`}
        >
          {useSubstitutes ? (
            <>
              <span>USING GLOBAL SUBSTITUTES</span>
              <ToggleRight size={20} className="text-[#D44E28]" />
            </>
          ) : (
            <>
              <span>SHOW LOCAL SUBSTITUTES</span>
              <ToggleLeft size={20} className="text-[#9A938A]" />
            </>
          )}
        </button>
      </div>

      {/* Ingredients List */}
      <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
        {recipe.ingredients.map((ing, idx) => {
          const isHighlighted = activeIngredients.some(ai => 
            ing.name.toLowerCase().includes(ai.toLowerCase()) || 
            (ing.traditionalName && ing.traditionalName.toLowerCase().includes(ai.toLowerCase()))
          );
          const isChecked = !!checkedIngredients[ing.name];

          // Determine final name to display based on substitute toggle
          const displayName = useSubstitutes && ing.substitute ? ing.substitute : ing.name;
          const displayTraditional = !useSubstitutes && ing.traditionalName ? ing.traditionalName : null;

          return (
            <div
              key={idx}
              onClick={() => toggleCheck(ing.name)}
              className={`flex items-start justify-between p-3 rounded-2xl border transition cursor-pointer select-none ${isHighlighted ? 'border-[#D44E28] bg-[#FDF8F6] shadow-sm' : 'border-[#E5E1DA]/60 bg-[#FAF9F6]/50 hover:bg-[#FAF9F6]'} ${isChecked ? 'opacity-55' : ''}`}
            >
              <div className="flex items-start gap-3">
                {/* Custom Checkbox */}
                <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition mt-0.5 ${isChecked ? 'bg-[#D44E28] border-[#D44E28] text-white' : 'border-[#E5E1DA] bg-white'}`}>
                  {isChecked && <Check size={12} className="stroke-[3]" />}
                </div>

                <div className="font-sans">
                  <div className="flex items-center gap-2">
                    <span className="text-xs">{getCategoryEmoji(ing.category)}</span>
                    <span className={`text-xs sm:text-sm font-medium ${isChecked ? 'line-through text-slate-400' : 'text-[#2A2723]'}`}>
                      {displayName}
                    </span>
                    {displayTraditional && (
                      <span className="bg-[#F1EFE9] text-[#4A453E] border border-[#E5E1DA] text-[9px] font-mono font-bold px-1.5 py-0.5 rounded">
                        {displayTraditional}
                      </span>
                    )}
                  </div>
                  {useSubstitutes && ing.substitute && (
                    <span className="text-[10px] text-[#D44E28] font-medium block mt-0.5">
                      Substitute for {ing.name}
                    </span>
                  )}
                  {!useSubstitutes && ing.substitute && (
                    <span className="text-[10px] text-[#9A938A] font-sans block mt-0.5">
                      Sub: {ing.substitute}
                    </span>
                  )}
                </div>
              </div>

              {/* Quantity */}
              <div className="text-right flex-shrink-0 ml-4">
                <span className={`font-mono text-xs sm:text-sm font-bold ${isChecked ? 'text-slate-400' : 'text-[#2A2723]'}`}>
                  {ing.quantity} {ing.unit}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Equipment Needed Section */}
      <div className="border-t border-[#E5E1DA] pt-4">
        <h4 className="font-display font-bold text-xs text-[#9A938A] uppercase tracking-wider mb-3 flex items-center gap-1.5">
          <Hammer size={12} className="text-[#D44E28]" />
          <span>Kitchen Tools Needed</span>
        </h4>
        <div className="flex flex-wrap gap-2">
          {recipe.equipment.map((tool, idx) => {
            const isHighlighted = activeEquipment.some(ae => tool.toLowerCase().includes(ae.toLowerCase()));
            return (
              <span
                key={idx}
                className={`text-[10.5px] font-sans font-medium px-3 py-1.5 rounded-full border transition ${isHighlighted ? 'bg-[#D44E28] text-white border-transparent font-bold scale-105 shadow-sm' : 'bg-[#F1EFE9] text-[#4A453E] border-[#E5E1DA]'}`}
              >
                {tool}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
