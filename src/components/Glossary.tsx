import { TRADITIONAL_INGREDIENTS_INFO } from '../data';
import { Sparkles, Info, BookOpen, Lightbulb } from 'lucide-react';

export default function Glossary() {
  return (
    <div className="bg-white rounded-[24px] p-6 sm:p-8 border border-[#E5E1DA] shadow-sm hover:border-[#D44E28] transition-colors duration-300">
      <div className="flex items-center gap-3.5 mb-6">
        <div className="p-3 bg-[#D44E28] text-white rounded-2xl shadow-sm">
          <BookOpen size={24} />
        </div>
        <div>
          <h2 className="font-display font-bold text-xl sm:text-2xl text-[#2A2723] leading-tight">
            Traditional Ingredients &amp; Culinary Secrets
          </h2>
          <p className="text-xs text-[#6B6359] font-sans mt-0.5">
            Learn about authentic South Sudanese kitchen tools and flavors
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {TRADITIONAL_INGREDIENTS_INFO.map((item, idx) => (
          <div
            key={idx}
            className="bg-[#FAF9F6] rounded-2xl p-5 border border-[#E5E1DA] shadow-sm hover:border-[#D44E28] transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3.5">
                <h3 className="font-display font-bold text-sm sm:text-base text-[#2A2723] tracking-tight">
                  {item.name}
                </h3>
                <span className="bg-[#F1EFE9] text-[#4A453E] border border-[#E5E1DA] font-mono text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Traditional
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#4A453E] leading-relaxed font-sans">
                {item.description}
              </p>
            </div>

            <div className="mt-5 p-3 rounded-xl bg-[#FDF8F6] border border-[#D44E28]/15 flex items-start gap-2.5">
              <Lightbulb size={14} className="text-[#D44E28] mt-0.5 flex-shrink-0" />
              <div className="text-[11px] sm:text-xs text-[#6B6359] font-sans leading-normal">
                <strong className="text-[#D44E28] font-bold font-display block mb-0.5">MAMA'S TIP:</strong>
                {item.tips}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
