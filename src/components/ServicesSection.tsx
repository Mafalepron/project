import { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { services } from '../data/servicesData';

interface ServicesSectionProps {
  scrollToSection: (id: string) => void;
}

export default function ServicesSection({ scrollToSection }: ServicesSectionProps) {
  const [selectedService, setSelectedService] = useState<number | null>(null);
  const [tearingCard, setTearingCard] = useState<number | null>(null);

  const rotations = ['-3.5deg', '2.8deg', '-4.2deg', '3.1deg', '-2.9deg', '3.8deg'];
  const colors = ['#fff9e6', '#f0e6ff', '#e6f7ff', '#ffe6f0', '#e6ffe6', '#ffe6cc'];
  const fallDirections = [1, -1, 1, -1, 1, -1];
  const fallRotations = ['45deg', '-55deg', '60deg', '-50deg', '70deg', '-65deg'];

  const handleCardClick = (index: number) => {
    if (tearingCard !== null) return;
    setTearingCard(index);
    setTimeout(() => {
      setSelectedService(index);
      setTearingCard(null);
    }, 1800);
  };

  return (
    <div>
      <section id="services" className="relative py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-bold text-center mb-8 bg-gradient-to-r from-yellow-400 via-pink-500 to-cyan-300 bg-clip-text text-transparent" style={{ WebkitTextStroke: '1px rgba(0, 0, 0, 0.3)', filter: 'drop-shadow(2px 2px 1px rgba(17, 15, 15, 0.5))' }}>
            Наши направления
          </h2>
          <p className="text-xl text-gray-300 text-center mb-20" style={{ fontFamily: 'Caveat, cursive, "Segoe Print", "Comic Sans MS"', fontSize: '220%', filter: 'drop-shadow(2px 2px 1px rgba(17, 15, 15, 0.5))' }}>
            Полный спектр event-услуг от концепции до реализации
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {services.map((service, index) => {

              return (
                <div key={index} className="relative min-h-[500px]">
                  <div
                    className={`sticky-card group relative min-h-[500px] flex flex-col z-10 hover:z-50 transition-all duration-500 cursor-pointer ${
                      tearingCard === index ? 'sticky-card-tearing' : ''
                    }`}
                    style={{
                      transform: `rotate(${rotations[index]})`,
                      transitionTimingFunction: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                      '--initial-rotation': rotations[index],
                      '--fall-direction': fallDirections[index],
                      '--fall-rotation': fallRotations[index]
                    } as React.CSSProperties & { '--initial-rotation': string; '--fall-direction': number; '--fall-rotation': string }}
                    onClick={() => handleCardClick(index)}
                  >
                    {/* Tape */}
                    <div
                      className="absolute -top-4 left-6 w-12 h-6 bg-white/40 rounded-sm shadow-md z-20 pointer-events-none"
                      style={{
                        transform: `rotate(calc(-32deg - ${rotations[index]}))`,
                        transformOrigin: 'center bottom',
                        boxShadow: 'inset 0 2px 3px rgba(255,255,255,0.8), inset 0 -1px 2px rgba(0,0,0,0.15), 3px 6px 12px rgba(0,0,0,0.25)'
                      }}
                    />
                    <div
                      className="absolute -top-4 right-8 w-11 h-5 bg-white/40 rounded-sm shadow-md z-20 pointer-events-none"
                      style={{
                        transform: `rotate(calc(28deg - ${rotations[index]}))`,
                        transformOrigin: 'center bottom',
                        boxShadow: 'inset 0 2px 3px rgba(255,255,255,0.7), inset 0 -1px 2px rgba(0,0,0,0.12), 2px 5px 10px rgba(0,0,0,0.2)'
                      }}
                    />

                    {/* Card */}
                    <div
                      className="relative p-8 pb-12 rounded-sm shadow-2xl flex-1 flex flex-col border-2 border-black/80"
                      style={{
                        background: colors[index],
                        boxShadow: '2px 4px 8px rgba(0,0,0,0.3), 4px 8px 16px rgba(0,0,0,0.2), 2px 2px 0 #000, 4px 4px 0 rgba(0, 0, 0, 0.5)'
                      }}
                    >
                      <div className="w-full h-48 mb-4 overflow-hidden rounded-lg">
                        <img 
                          src={service.image} 
                          alt={service.title}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <h3 className="text-2xl font-bold mb-2 text-gray-900" style={{ fontFamily: "'Kalam', 'Caveat', cursive" }}>
                        {service.title}
                      </h3>

                      <p className="text-gray-700 text-base font-semibold mb-4 italic" style={{ fontFamily: "'Dancing Script', cursive" }}>
                        {service.subtitle}
                      </p>

                      <p className="text-gray-800 text-base leading-relaxed flex-1" style={{ fontFamily: "'Open Sans', sans-serif" }}>
                        {service.description}
                      </p>

                      <div className="mt-6 pt-4 border-t border-black/10 flex items-center justify-between text-xs text-gray-600">
                        <span className="font-semibold uppercase tracking-wide">UNevent</span>
                        <span>2024</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Service Modal */}
      {selectedService !== null && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="relative max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-white rounded-sm shadow-2xl border-4 border-black/80">
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-red-500 rounded-full flex items-center justify-center text-white hover:bg-red-600 transition-colors shadow-lg border-2 border-red-700"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Full width image at top */}
              <div className="w-full h-96 overflow-hidden">
                <img 
                  src={services[selectedService].image} 
                  alt={services[selectedService].title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="relative"
                   style={{
                     background: 'linear-gradient(to right, #fff 0%, #fff 48%, #e8e8e8 48%, #e8e8e8 52%, #fff 52%, #fff 100%)',
                   }}>
                <div className="absolute left-[48%] top-0 bottom-0 flex flex-col items-center justify-around py-8">
                  {[...Array(15)].map((_, i) => (
                    <div key={i} className="w-4 h-4 rounded-full bg-gray-800 border-2 border-gray-600" />
                  ))}
                </div>

                <div className="grid md:grid-cols-2">
                  <div className="p-8 md:p-12 border-r-2 border-dashed border-gray-300">
                    <h3 className="text-3xl font-bold mb-2 text-gray-900" style={{ fontFamily: "'Kalam', cursive" }}>
                      {services[selectedService].title}
                    </h3>

                    <p className="text-lg text-gray-700 font-semibold mb-4 italic" style={{ fontFamily: "'Dancing Script', cursive" }}>
                      {services[selectedService].subtitle}
                    </p>

                    <p className="text-gray-800 text-base leading-relaxed mb-6">
                      {services[selectedService].details.fullDescription}
                    </p>

                    <div className="inline-block bg-yellow-200 px-4 py-2 rounded border-2 border-yellow-600 -rotate-2 shadow-md">
                      <p className="text-gray-900 font-bold text-lg">
                        {services[selectedService].details.price}
                      </p>
                    </div>
                  </div>

                <div className="p-8 md:p-12 bg-gradient-to-br from-blue-50 to-purple-50">
                  <h4 className="text-2xl font-bold mb-6 text-gray-900 border-b-2 border-gray-300 pb-2" style={{ fontFamily: "'Kalam', cursive" }}>
                    Что входит:
                  </h4>

                  <ul className="space-y-4 mb-8">
                    {services[selectedService].details.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="flex-shrink-0 w-6 h-6 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xs font-bold mt-1">
                          {idx + 1}
                        </div>
                        <span className="text-gray-800 text-base leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => {
                      setSelectedService(null);
                      scrollToSection('contact');
                    }}
                    className="w-full px-6 py-4 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full font-bold text-white hover:scale-105 transition-transform duration-300 shadow-lg border-2 border-purple-700"
                  >
                    Заказать услугу
                    <ArrowRight className="inline-block ml-2 w-5 h-5" />
                  </button>

                  <div className="mt-6 flex justify-center">
                    <div className="text-gray-400 text-sm">✨ UNevent ✨</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
            <div/>
      )}

