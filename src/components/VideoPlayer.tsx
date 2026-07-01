import { useState, useEffect, useRef } from 'react';
import { Recipe, CookingStep } from '../types';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, RotateCcw, Flame, ChefHat, Clock, Sparkles } from 'lucide-react';
import { LANGUAGES, Language, getStaticTranslation } from '../utils/translations';

interface VideoPlayerProps {
  recipe: Recipe;
  currentStepIndex: number;
  onStepChange: (index: number) => void;
  isPlaying: boolean;
  onPlayingChange: (playing: boolean) => void;
}

export default function VideoPlayer({
  recipe,
  currentStepIndex,
  onStepChange,
  isPlaying,
  onPlayingChange,
}: VideoPlayerProps) {
  const currentStep = recipe.steps[currentStepIndex];
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState(1); // 0.5, 1, 1.5
  const [isMuted, setIsMuted] = useState(false);
  const [isAutoAdvance, setIsAutoAdvance] = useState(true);
  const [selectedLanguage, setSelectedLanguage] = useState<Language>('en');

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const soundIntervalRef = useRef<number | null>(null);

  const getStepTranslation = (step: CookingStep, lang: Language): string => {
    if (step.translations && step.translations[lang]) {
      return step.translations[lang];
    }
    const staticTrans = getStaticTranslation(recipe.id, step.id, lang);
    if (staticTrans) return staticTrans;
    return step.videoSlideText || step.instruction;
  };

  // Restart step timer when step changes
  useEffect(() => {
    setElapsedSeconds(0);
    // Give a short delay for speech system to be ready
    const t = setTimeout(() => {
      speakCurrentStep();
    }, 100);
    triggerSoundEffect(currentStep.soundType);

    return () => {
      clearTimeout(t);
      stopSoundEffect();
    };
  }, [currentStepIndex, recipe.id]);

  // Handle Play/Pause timer ticking
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setElapsedSeconds((prev) => prev + 1 * playbackSpeed);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
      stopSoundEffect();
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, playbackSpeed]);

  // Monitor elapsedSeconds to trigger next step or stop playback safely outside render
  useEffect(() => {
    const stepDuration = currentStep.durationSeconds;
    if (elapsedSeconds >= stepDuration) {
      if (timerRef.current) clearInterval(timerRef.current);
      if (isAutoAdvance && currentStepIndex < recipe.steps.length - 1) {
        onStepChange(currentStepIndex + 1);
      } else {
        onPlayingChange(false);
      }
    }
  }, [elapsedSeconds, currentStep.durationSeconds, isAutoAdvance, currentStepIndex, recipe.steps.length, onStepChange, onPlayingChange]);

  // Re-narrate when language changes
  useEffect(() => {
    speakCurrentStep();
  }, [selectedLanguage]);

  // Voice narration using Web Speech Synthesis
  const speakCurrentStep = () => {
    if (isMuted) return;
    try {
      window.speechSynthesis.cancel();
      const text = getStepTranslation(currentStep, selectedLanguage);
      const utterance = new SpeechSynthesisUtterance(text);
      
      // Slightly slower speed for exotic phonetic clarity
      utterance.rate = (selectedLanguage === 'en' ? 0.95 : 0.85) * playbackSpeed;
      utterance.pitch = 1.05; // Warm, maternal Mama Asha tone

      const voices = window.speechSynthesis.getVoices();
      if (selectedLanguage === 'en') {
        const enVoice = voices.find(v => v.lang.startsWith('en') && v.name.includes('Google')) || voices.find(v => v.lang.startsWith('en'));
        if (enVoice) utterance.voice = enVoice;
      } else if (selectedLanguage === 'juba') {
        // Fallback to beautiful soft Arabic synthesis for Juba Arabic
        const arVoice = voices.find(v => v.lang.startsWith('ar') && v.name.includes('Google')) || voices.find(v => v.lang.startsWith('ar'));
        if (arVoice) utterance.voice = arVoice;
      } else {
        // Dinka, Nuer, Bari, Zande fall back to warm African regional accents for natural phonetic flow
        const regionalVoice = voices.find(v => v.lang.startsWith('sw') || v.lang.startsWith('en-ZA') || v.lang.startsWith('en-NG')) || voices.find(v => v.lang.startsWith('en'));
        if (regionalVoice) utterance.voice = regionalVoice;
      }

      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn('Speech synthesis issue:', e);
    }
  };

  // Sound generator using Web Audio API
  const initAudioContext = () => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (audioContextRef.current.state === 'suspended') {
      audioContextRef.current.resume();
    }
  };

  const triggerSoundEffect = (type?: string) => {
    if (isMuted || !type) return;
    stopSoundEffect();
    try {
      initAudioContext();
      const ctx = audioContextRef.current;
      if (!ctx) return;

      // 1. Chopping Sound (Periodic wooden thuds)
      if (type === 'chop') {
        const playChop = () => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(80, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(10, ctx.currentTime + 0.08);

          gain.gain.setValueAtTime(0.3, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);

          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.12);
        };
        playChop();
        soundIntervalRef.current = setInterval(playChop, 500) as any;
      }

      // 2. Sizzling Sound (White noise hiss)
      else if (type === 'sizzle') {
        // Generate white noise buffer
        const bufferSize = ctx.sampleRate * 2; // 2 seconds
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = Math.random() * 2 - 1;
        }

        const noiseNode = ctx.createBufferSource();
        noiseNode.buffer = buffer;
        noiseNode.loop = true;

        // Bandpass filter to make it sizzly
        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(8000, ctx.currentTime);
        filter.Q.setValueAtTime(1.5, ctx.currentTime);

        const gainNode = ctx.createGain();
        gainNode.gain.setValueAtTime(0.05, ctx.currentTime); // Gentle hiss

        noiseNode.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(ctx.destination);

        noiseNode.start();
        (noiseNode as any).stopSignal = () => noiseNode.stop();
        soundIntervalRef.current = noiseNode as any;
      }

      // 3. Boiling Sound (Low rumbling noise with bubble pops)
      else if (type === 'boil') {
        const playBubble = () => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          const baseFreq = 120 + Math.random() * 60;
          osc.frequency.setValueAtTime(baseFreq, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(baseFreq * 2, ctx.currentTime + 0.15);

          gain.gain.setValueAtTime(0.08, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);

          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.2);
        };
        soundIntervalRef.current = setInterval(playBubble, 250) as any;
      }

      // 4. Pouring Sound (Pitch sweeps)
      else if (type === 'pour') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(400, ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(150, ctx.currentTime + 1.2);

        gain.gain.setValueAtTime(0.0, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.12, ctx.currentTime + 0.2);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 1.5);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 1.6);
      }

      // 5. Finishing Bell (Metallic chime)
      else if (type === 'bell') {
        const playBell = () => {
          const osc1 = ctx.createOscillator();
          const osc2 = ctx.createOscillator();
          const gain = ctx.createGain();

          osc1.frequency.setValueAtTime(880, ctx.currentTime);
          osc2.frequency.setValueAtTime(1200, ctx.currentTime);

          gain.gain.setValueAtTime(0.15, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2);

          osc1.connect(gain);
          osc2.connect(gain);
          gain.connect(ctx.destination);

          osc1.start();
          osc2.start();
          osc1.stop(ctx.currentTime + 1.3);
          osc2.stop(ctx.currentTime + 1.3);
        };
        playBell();
      }
    } catch (err) {
      console.warn('Audio synthesis issue:', err);
    }
  };

  const stopSoundEffect = () => {
    if (soundIntervalRef.current) {
      if (typeof soundIntervalRef.current === 'number') {
        clearInterval(soundIntervalRef.current);
      } else if ((soundIntervalRef.current as any).stopSignal) {
        try {
          (soundIntervalRef.current as any).stopSignal();
        } catch (e) {}
      }
      soundIntervalRef.current = null;
    }
  };

  // Toggle Mute
  const handleToggleMute = () => {
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    if (nextMute) {
      window.speechSynthesis.cancel();
      stopSoundEffect();
    } else {
      setTimeout(() => {
        speakCurrentStep();
        triggerSoundEffect(currentStep.soundType);
      }, 50);
    }
  };

  // Navigations
  const handleNext = () => {
    if (currentStepIndex < recipe.steps.length - 1) {
      onStepChange(currentStepIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentStepIndex > 0) {
      onStepChange(currentStepIndex - 1);
    }
  };

  const handleRestart = () => {
    setElapsedSeconds(0);
    speakCurrentStep();
    triggerSoundEffect(currentStep.soundType);
  };

  const progressPercent = Math.min(
    100,
    (elapsedSeconds / currentStep.durationSeconds) * 100
  );

  return (
    <div id="video-tutorial-container" className="bg-[#2A2723] rounded-[24px] overflow-hidden shadow-md border border-[#E5E1DA] flex flex-col hover:border-[#D44E28] transition-colors duration-300">
      {/* Video Viewport / Animation Display */}
      <div className="relative aspect-video bg-gradient-to-b from-[#2A2723] to-[#1E1C1A] flex flex-col justify-between p-4 overflow-hidden select-none">
        {/* Top Overlay Bar */}
        <div className="z-10 flex items-center justify-between">
          <div className="flex items-center gap-2 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-xs text-slate-300 font-mono">
            <ChefHat size={14} className="text-[#D44E28] animate-pulse" />
            <span>TUTORIAL MODE: STEP {currentStep.id}/{recipe.steps.length}</span>
          </div>
          <div className="flex items-center gap-2">
            {currentStep.soundType && isPlaying && !isMuted && (
              <span className="flex gap-1 items-center bg-orange-950/80 border border-orange-800 text-[#D44E28] px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-wider uppercase animate-bounce">
                <Volume2 size={10} /> {currentStep.soundType}ing
              </span>
            )}
            <span className="bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-full text-xs text-[#D44E28] font-mono">
              {playbackSpeed}x SPEED
            </span>
          </div>
        </div>

        {/* Ambient Steam/Glow effects in background */}
        {isPlaying && (currentStep.visualAnimationType === 'boil' || currentStep.visualAnimationType === 'sizzle') && (
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#D44E28]/10 to-transparent pointer-events-none z-0" />
        )}

        {/* Dynamic Animation Area */}
        <div className="flex-1 flex flex-col items-center justify-center relative z-10 py-2">
          {/* 1. CHOP ANIMATION */}
          {currentStep.visualAnimationType === 'chop' && (
            <div className="flex flex-col items-center justify-center">
              {/* Chopping board */}
              <div className="w-48 h-6 bg-amber-800/80 rounded-lg relative flex items-center justify-center shadow-lg border-b-4 border-amber-950">
                {/* Shredded leaves */}
                <div className="flex gap-1 absolute -top-1.5">
                  <div className="w-5 h-2.5 bg-emerald-600 rounded-full animate-pulse" />
                  <div className="w-4 h-3 bg-emerald-500 rounded-full" />
                  <div className="w-5 h-2 bg-emerald-700 rounded-full" />
                  <div className="w-3.5 h-3 bg-emerald-500 rounded-full" />
                </div>
              </div>
              {/* Chopping Knife */}
              <div className={`w-32 h-10 border-r-4 border-slate-400 bg-gradient-to-r from-slate-200 to-slate-300 rounded-l-md shadow-md absolute -mt-16 mr-10 origin-bottom-right ${isPlaying ? 'animate-chop-blade' : ''}`}>
                <div className="w-8 h-4 bg-amber-900 rounded-l absolute left-0 top-3" />
              </div>
              <p className="text-xs text-slate-400 font-mono mt-4">Simulated Technique: Fine dicing</p>
            </div>
          )}

          {/* 2. BOIL ANIMATION */}
          {currentStep.visualAnimationType === 'boil' && (
            <div className="flex flex-col items-center justify-center">
              {/* Floating steam lines */}
              {isPlaying && (
                <div className="flex gap-8 absolute -mt-24">
                  <div className="w-1 h-12 bg-white/20 rounded-full animate-steam" />
                  <div className="w-1.5 h-16 bg-white/30 rounded-full animate-steam" style={{ animationDelay: '0.5s' }} />
                  <div className="w-1 h-14 bg-white/15 rounded-full animate-steam" style={{ animationDelay: '1.2s' }} />
                </div>
              )}
              {/* Pot */}
              <div className="w-40 h-32 bg-gradient-to-b from-slate-700 to-slate-800 rounded-b-3xl relative border-t-8 border-slate-600 shadow-2xl flex flex-col justify-between overflow-hidden">
                {/* Liquids boiling */}
                <div className={`h-12 bg-emerald-700/80 w-full relative flex items-center justify-center border-b border-emerald-500/30`}>
                  {/* Bubbles */}
                  {isPlaying && (
                    <div className="absolute inset-0 overflow-hidden flex justify-around">
                      <div className="w-3 h-3 bg-white/40 rounded-full animate-bubble" style={{ animationDelay: '0.1s' }} />
                      <div className="w-2.5 h-2.5 bg-white/30 rounded-full animate-bubble" style={{ animationDelay: '0.6s' }} />
                      <div className="w-4 h-4 bg-emerald-400/40 rounded-full animate-bubble" style={{ animationDelay: '1.1s' }} />
                      <div className="w-2 h-2 bg-white/50 rounded-full animate-bubble" style={{ animationDelay: '0.3s' }} />
                    </div>
                  )}
                  <span className="text-xs text-emerald-300 font-bold z-10 drop-shadow-md animate-pulse">75°C Simmering</span>
                </div>
                {/* Fire heat source */}
                <div className="absolute -bottom-1 inset-x-0 h-4 flex justify-center gap-1">
                  <div className="w-4 h-4 bg-orange-600 rounded-full animate-pulse" />
                  <div className="w-4 h-6 bg-red-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />
                  <div className="w-4 h-4 bg-amber-500 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }} />
                </div>
              </div>
            </div>
          )}

          {/* 3. STIR ANIMATION */}
          {currentStep.visualAnimationType === 'stir' && (
            <div className="flex flex-col items-center justify-center">
              {/* Stirring pot */}
              <div className="w-36 h-36 bg-gradient-to-r from-slate-700 to-slate-800 rounded-full border-4 border-slate-600 shadow-2xl flex items-center justify-center relative overflow-hidden">
                {/* Whirling liquid */}
                <div className={`w-28 h-28 bg-gradient-to-tr from-amber-800/90 via-emerald-800/80 to-amber-700/90 rounded-full flex items-center justify-center ${isPlaying ? 'animate-spin' : ''}`} style={{ animationDuration: '4s' }}>
                  <div className="w-16 h-16 bg-slate-800 rounded-full border border-amber-900/40" />
                </div>
                {/* Whisk / Spoon */}
                <div className={`w-4 h-32 bg-amber-900 rounded-full absolute origin-center ${isPlaying ? 'animate-stir-spoon' : ''}`}>
                  {/* Traditional Mafraka head */}
                  <div className="w-12 h-4 bg-amber-950 rounded absolute -bottom-1 -left-4" />
                </div>
              </div>
              <p className="text-xs text-slate-400 font-mono mt-4">Active Whisking (Mafraka technique)</p>
            </div>
          )}

          {/* 4. POUR ANIMATION */}
          {currentStep.visualAnimationType === 'pour' && (
            <div className="flex flex-col items-center justify-center">
              {/* Pitcher pouring */}
              <div className="flex gap-16 items-center">
                <div className="w-16 h-20 bg-amber-900/60 rounded-xl relative border-t-2 border-amber-500 flex flex-col justify-end p-2 origin-top-left -rotate-12 transform -translate-y-8 animate-pulse">
                  {/* Pour Spout */}
                  <div className="w-4 h-4 bg-amber-900 absolute top-2 -right-2 rotate-45" />
                  <span className="text-[9px] text-amber-200 font-mono">PEANUT PASTE</span>
                </div>
                {/* Target pot */}
                <div className="w-28 h-20 bg-slate-800 rounded-b-xl border-t-4 border-slate-600" />
              </div>
              {/* Liquid flow line */}
              {isPlaying && (
                <div className="w-2.5 bg-gradient-to-b from-amber-500 to-emerald-600 rounded-full absolute mr-10 mt-1 h-20 animate-flow" />
              )}
            </div>
          )}

          {/* 5. SIZZLE ANIMATION */}
          {currentStep.visualAnimationType === 'sizzle' && (
            <div className="flex flex-col items-center justify-center">
              {/* Fire sparks */}
              {isPlaying && (
                <div className="absolute overflow-hidden w-40 h-32 flex items-end justify-center pointer-events-none">
                  <div className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-sizzle" style={{ '--x': '15px', '--y': '-40px' } as any} />
                  <div className="w-2 h-2 bg-yellow-400 rounded-full animate-sizzle" style={{ '--x': '-20px', '--y': '-60px', 'animationDelay': '0.15s' } as any} />
                  <div className="w-1 h-1 bg-amber-500 rounded-full animate-sizzle" style={{ '--x': '25px', '--y': '-30px', 'animationDelay': '0.3s' } as any} />
                  <div className="w-2.5 h-2.5 bg-red-400 rounded-full animate-sizzle" style={{ '--x': '-10px', '--y': '-50px', 'animationDelay': '0.45s' } as any} />
                </div>
              )}
              {/* Skillet */}
              <div className="w-48 h-8 bg-gradient-to-r from-slate-800 to-slate-900 rounded-b-xl border-t-2 border-slate-700 relative shadow-xl flex items-center justify-center">
                {/* Sizzling garlic chunks */}
                <div className="flex gap-2.5">
                  <div className="w-3 h-2 bg-amber-200 rounded animate-bounce" />
                  <div className="w-2.5 h-2.5 bg-amber-100 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                  <div className="w-3.5 h-2 bg-amber-200 rounded animate-bounce" style={{ animationDelay: '0.2s' }} />
                </div>
                {/* Long handle */}
                <div className="w-20 h-2 bg-slate-950 absolute -right-20 top-2 rounded-r" />
              </div>
              <p className="text-xs text-amber-500 font-mono mt-4 animate-pulse">Sizzling Ta'aleya garlic oil tempering</p>
            </div>
          )}

          {/* 6. FERMENT ANIMATION */}
          {currentStep.visualAnimationType === 'ferment' && (
            <div className="flex flex-col items-center justify-center">
              {/* Sour Batter Bowl */}
              <div className="w-36 h-28 bg-gradient-to-r from-amber-100 to-amber-200 rounded-b-full border-t-8 border-amber-300 relative shadow-2xl flex flex-col justify-end overflow-hidden animate-glow">
                {/* Fermenting batter rising */}
                <div className="h-20 bg-amber-50/90 w-full relative flex flex-col items-center justify-center border-b border-amber-200/50">
                  {/* Bubbles popping */}
                  {isPlaying && (
                    <div className="absolute inset-x-0 top-0 h-10 overflow-hidden flex justify-around">
                      <div className="w-3 h-3 bg-amber-200/60 rounded-full animate-pulse" />
                      <div className="w-4 h-4 bg-amber-200/40 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
                      <div className="w-2.5 h-2.5 bg-amber-200/80 rounded-full animate-pulse" style={{ animationDelay: '0.9s' }} />
                    </div>
                  )}
                  <span className="text-[10px] text-amber-700 font-mono tracking-widest font-bold">KHUMRA BUBBLING</span>
                  <span className="text-[9px] text-amber-500 font-mono">12 Hours Fermenting</span>
                </div>
              </div>
              <p className="text-xs text-slate-400 font-mono mt-4">Tangy sourdough fermentation rising</p>
            </div>
          )}

          {/* 7. SERVE ANIMATION */}
          {currentStep.visualAnimationType === 'serve' && (
            <div className="flex flex-col items-center justify-center">
              {/* Sparkling elements */}
              {isPlaying && (
                <div className="absolute -mt-16 text-yellow-400 animate-pulse flex gap-12">
                  <Sparkles size={16} />
                  <Sparkles size={20} className="text-[#D44E28] animate-bounce" />
                  <Sparkles size={14} />
                </div>
              )}
              {/* Platter */}
              <div className="w-56 h-4 bg-slate-300 rounded-full relative shadow-md flex items-center justify-center">
                {/* The main dish */}
                <div className="w-40 h-10 bg-gradient-to-tr from-amber-800 to-emerald-700 rounded-t-full absolute -top-8 border-b border-slate-400 flex items-center justify-center shadow-lg">
                  <span className="text-xs text-white font-bold tracking-wider drop-shadow-md">BUILT FLAVOR</span>
                </div>
              </div>
              <p className="text-sm font-display font-medium text-emerald-400 mt-6 animate-pulse">Bil Hana wal Shifa! (Bon Appétit!)</p>
            </div>
          )}
        </div>

        {/* Captions Overlay Bar */}
        <div className="z-10 bg-black/75 backdrop-blur-md rounded-xl p-3 border border-slate-800 flex items-start gap-3">
          <span className="bg-[#D44E28] text-white font-mono font-bold text-[10px] uppercase px-1.5 py-0.5 rounded animate-pulse mt-0.5">
            {selectedLanguage.toUpperCase()}
          </span>
          <p className="text-xs sm:text-sm text-slate-200 font-medium leading-relaxed font-sans flex-1">
            {getStepTranslation(currentStep, selectedLanguage)}
          </p>
        </div>
      </div>

      {/* Playback Controls & Progress Bar */}
      <div className="bg-[#1E1C1A] p-4 border-t border-slate-800 flex flex-col gap-4">
        {/* Scrubber and Timer */}
        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-500 font-mono min-w-8">
            0:{Math.floor(elapsedSeconds).toString().padStart(2, '0')}
          </span>
          <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden cursor-pointer relative" onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const percentage = clickX / rect.width;
            setElapsedSeconds(percentage * currentStep.durationSeconds);
          }}>
            <div
              className="h-full bg-[#D44E28] rounded-full transition-all duration-100 ease-out relative"
              style={{ width: `${progressPercent}%` }}
            >
              <div className="w-3 h-3 bg-white border-2 border-[#D44E28] rounded-full absolute -right-1.5 -top-0.5 shadow shadow-black" />
            </div>
          </div>
          <span className="text-xs text-slate-400 font-mono min-w-8 text-right">
            0:{currentStep.durationSeconds}
          </span>
        </div>

        {/* Buttons and Settings */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrev}
              disabled={currentStepIndex === 0}
              className="p-2 text-slate-400 hover:text-white disabled:opacity-30 disabled:hover:text-slate-400 transition cursor-pointer"
              title="Previous Step"
            >
              <SkipBack size={20} />
            </button>

            <button
              onClick={() => onPlayingChange(!isPlaying)}
              className="p-3 bg-[#D44E28] hover:bg-orange-700 text-white rounded-full shadow-lg transition transform active:scale-95 cursor-pointer"
              title={isPlaying ? 'Pause Lesson' : 'Play Lesson'}
            >
              {isPlaying ? <Pause size={20} /> : <Play size={20} fill="white" />}
            </button>

            <button
              onClick={handleNext}
              disabled={currentStepIndex === recipe.steps.length - 1}
              className="p-2 text-slate-400 hover:text-white disabled:opacity-30 disabled:hover:text-slate-400 transition cursor-pointer"
              title="Next Step"
            >
              <SkipForward size={20} />
            </button>

            <button
              onClick={handleRestart}
              className="p-2 text-slate-400 hover:text-white transition ml-1 cursor-pointer"
              title="Restart Step"
            >
              <RotateCcw size={16} />
            </button>
          </div>

          <div className="flex items-center gap-4">
            {/* Voice-Over & Caption Language Selector */}
            <div className="relative">
              <select
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value as Language)}
                className="bg-[#2A2723] border border-[#E5E1DA]/35 text-xs text-slate-300 rounded-lg py-1 px-2.5 outline-none font-sans font-medium hover:border-[#D44E28] transition-colors cursor-pointer"
                title="Select Voice-Over & Subtitles Language"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code} className="bg-[#2A2723] text-slate-300">
                    {lang.flag} {lang.name} ({lang.nativeName})
                  </option>
                ))}
              </select>
            </div>

            {/* Speed Adjuster */}
            <div className="flex items-center gap-1 bg-[#2A2723] border border-[#E5E1DA]/35 rounded-lg p-0.5">
              {[0.5, 1, 1.5].map((speed) => (
                <button
                  key={speed}
                  onClick={() => setPlaybackSpeed(speed)}
                  className={`text-[10px] font-bold font-mono px-2 py-1 rounded transition cursor-pointer ${playbackSpeed === speed ? 'bg-[#D44E28] text-white' : 'text-slate-400 hover:text-white'}`}
                >
                  {speed}x
                </button>
              ))}
            </div>

            {/* Auto Advance Toggle */}
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={isAutoAdvance}
                onChange={(e) => setIsAutoAdvance(e.target.checked)}
                className="sr-only peer"
              />
              <div className="relative w-8 h-4 bg-slate-800 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-slate-400 peer-checked:after:bg-[#D44E28] after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-[#F1EFE9] peer-checked:border peer-checked:border-[#E5E1DA]" />
              <span className="text-[10px] font-bold font-mono text-slate-400 tracking-wider">AUTO-ADVANCE</span>
            </label>

            {/* Mute Button */}
            <button
              onClick={handleToggleMute}
              className={`p-2 rounded-lg border transition cursor-pointer ${isMuted ? 'border-red-900/40 bg-red-950/20 text-red-400' : 'border-slate-800 bg-[#2A2723] text-slate-300 hover:text-white'}`}
              title={isMuted ? 'Unmute voice and audio' : 'Mute voice and audio'}
            >
              {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
