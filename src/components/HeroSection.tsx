import { Sparkles, ArrowRight } from 'lucide-react';
import StageScene from './StageScene';

interface HeroSectionProps {
  isVisible: boolean;
  currentSlide: number;
}

export default function HeroSection({ isVisible, currentSlide }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-start justify-center px-4 pt-8">
      <div className={`text-center transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ marginTop: '-80px' }}>
        <div className="inline-block mb-4 relative">
          <h1 className="text-7xl md:text-9xl font-bold bg-gradient-to-r from-pink-400 via-pink-500 to-purple-400 bg-clip-text text-transparent animate-gradient" style={{ filter: 'drop-shadow(2px 2px 1px rgba(17, 15, 15, 0.5))' }}>
            UNevent
          </h1>
          <div className="absolute -top-4 -right-4">
            <Sparkles className="w-12 h-12 text-yellow-400 animate-pulse" />
          </div>
        </div>

        <p className="text-3xl md:text-5xl font-light tracking-wide italic" style={{ fontFamily: 'Caveat, cursive, "Segoe Print", "Comic Sans MS"', fontSize: '300%', filter: 'drop-shadow(2px 2px 1px rgba(17, 15, 15, 0.5))', marginBottom: '150px' }}>
          Событие как искусство
        </p>

        <StageScene currentSlide={currentSlide} />

        <div className="mt-32 flex flex-col sm:flex-row gap-6 justify-center items-center">
          <button
            onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
            className="group px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full font-semibold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center gap-2"
          >
            Наши услуги
            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-full font-semibold text-lg hover:bg-white/20 transition-all duration-300 border-2 border-white/30"
          >
            Связаться с нами
          </button>
        </div>
      </div>
    </section>
  );
}
