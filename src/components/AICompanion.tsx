import { useState, useEffect, useRef } from 'react';
import { Recipe, ChatMessage } from '../types';
import { Send, Sparkles, MessageCircle, RefreshCw, AlertCircle, HelpCircle } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface AICompanionProps {
  recipe: Recipe;
  currentStepIndex: number;
}

export default function AICompanion({ recipe, currentStepIndex }: AICompanionProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const chatEndRef = useRef<HTMLDivElement | null>(null);

  // Initialize companion greeting when recipe changes
  useEffect(() => {
    setMessages([
      {
        id: 'welcome',
        role: 'model',
        content: `Asalam Alaykum! I am **Mama Asha**, your South Sudanese cooking companion. 🇸🇸

I am so excited to help you prepare **${recipe.name}** (${recipe.traditionalName || ''})!
Ask me anything:
- Need to replace traditional ingredients like **peanut paste** or **jute leaves**?
- Wondering what a **mafraka** or **salla** is?
- Want to know how to adjust the recipe for a dietary preference?

What's on your mind, Habibi? Let's make something delicious together!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  }, [recipe.id]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = async (textToSend?: string) => {
    const text = textToSend || input;
    if (!text.trim() || isLoading) return;

    if (!textToSend) setInput('');
    setError(null);

    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg],
          recipeContext: {
            name: recipe.name,
            traditionalName: recipe.traditionalName,
            description: recipe.description,
            activeStep: recipe.steps[currentStepIndex],
            ingredients: recipe.ingredients,
            equipment: recipe.equipment
          }
        })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Failed to chat with Mama Asha');
      }

      const data = await response.json();
      const modelMsg: ChatMessage = {
        id: Math.random().toString(),
        role: 'model',
        content: data.content,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, modelMsg]);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'An error occurred while connecting to Mama Asha.');
    } finally {
      setIsLoading(false);
    }
  };

  const getQuickQuestions = () => {
    const questions = [
      `How do I replace traditional ingredients in ${recipe.name}?`,
      `Can you explain the technique in Step ${currentStepIndex + 1}?`,
      `How is ${recipe.name} traditionally eaten?`
    ];
    return questions;
  };

  return (
    <div className="bg-white rounded-[24px] border border-[#E5E1DA] shadow-sm overflow-hidden flex flex-col h-[550px] hover:border-[#D44E28] transition-colors duration-300">
      {/* Header */}
      <div className="bg-[#D44E28] p-4 flex items-center justify-between text-white shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center border border-white/20 relative shadow-inner">
            <span className="text-xl">👩‍🍳</span>
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-[#D44E28]" />
          </div>
          <div>
            <h3 className="font-display font-bold text-base leading-tight">Mama Asha</h3>
            <p className="text-[10px] text-emerald-100 font-mono uppercase tracking-widest">Active Kitchen Expert</p>
          </div>
        </div>
        <button 
          onClick={() => {
            setMessages((prev) => [prev[0]]);
            setError(null);
          }} 
          className="p-1.5 hover:bg-white/15 rounded-lg transition"
          title="Reset Conversation"
        >
          <RefreshCw size={14} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#F8F5F2]/40">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 shadow-sm ${m.role === 'user' ? 'bg-[#D44E28] text-white rounded-tr-none' : 'bg-white text-[#2A2723] border border-[#E5E1DA] rounded-tl-none'}`}
            >
              <div className="prose prose-sm font-sans leading-relaxed text-xs sm:text-sm">
                <ReactMarkdown>{m.content}</ReactMarkdown>
              </div>
              <span className={`text-[9px] block text-right mt-1.5 ${m.role === 'user' ? 'text-orange-100' : 'text-slate-400'}`}>
                {m.timestamp}
              </span>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white border border-[#E5E1DA] rounded-2xl rounded-tl-none px-4 py-3 shadow-sm flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#D44E28] rounded-full animate-bounce" />
              <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
              <span className="text-xs font-mono text-slate-400 ml-1">Mama Asha is typing...</span>
            </div>
          </div>
        )}

        {error && (
          <div className="p-3 rounded-xl bg-[#FDF8F6] border border-[#D44E28]/20 text-[#D44E28] text-xs flex items-center gap-2.5 shadow-sm">
            <AlertCircle size={14} className="flex-shrink-0" />
            <p className="flex-1">{error}</p>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Quick Suggestions & Prompt Box */}
      <div className="p-3 bg-white border-t border-[#E5E1DA] flex flex-col gap-2">
        {/* Suggested Prompts */}
        <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-thin">
          {getQuickQuestions().map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(q)}
              disabled={isLoading}
              className="flex-shrink-0 text-[11px] font-medium font-sans text-[#4A453E] bg-[#F1EFE9] hover:bg-[#FAF9F6] hover:text-[#D44E28] border border-[#E5E1DA] px-3 py-1.5 rounded-full transition cursor-pointer disabled:opacity-50"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex gap-2 items-center"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask Mama Asha..."
            className="flex-1 text-xs sm:text-sm bg-[#FAF9F6] border border-[#E5E1DA] rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#D44E28] focus:border-transparent transition"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="p-3 bg-[#D44E28] hover:bg-orange-700 disabled:bg-slate-200 disabled:text-slate-400 text-white rounded-xl shadow-sm transition flex items-center justify-center flex-shrink-0 cursor-pointer"
          >
            <Send size={16} />
          </button>
        </form>
      </div>
    </div>
  );
}
