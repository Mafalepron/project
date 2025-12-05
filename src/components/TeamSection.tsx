import { Sparkles } from 'lucide-react';
import { team } from '../data/teamData';

export default function TeamSection() {
  return (
    <>
      <section id="team" className="relative py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-bold text-center mb-8 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-400 bg-clip-text text-transparent" style={{ WebkitTextStroke: '1px rgba(0, 0, 0, 0.3)', filter: 'drop-shadow(2px 2px 1px rgba(17, 15, 15, 0.5))' }}>
            Наша команда
          </h2>
          <p className="text-xl text-gray-300 text-center mb-20" style={{ fontFamily: 'Caveat, cursive, "Segoe Print", "Comic Sans MS"', fontSize: '220%', filter: 'drop-shadow(2px 2px 1px rgba(17, 15, 15, 0.5))' }}>
            Профессионалы своего дела с passion к творчеству
          </p>

          <div className="grid md:grid-cols-3 gap-12">
            {team.map((member, index) => (
              <div key={index} className="group relative">
                {member.style === 'polaroid' && (
                  <div
                    className="bg-white p-4 pb-16 shadow-2xl hover:rotate-3 transition-transform duration-300 rotate-2"
                    style={{
                      borderRadius: '2px',
                      boxShadow: '0 10px 40px rgba(0,0,0,0.3), 0 0 0 1px rgba(0,0,0,0.1)'
                    }}
                  >
                    <div
                      className="aspect-square bg-gray-100 mb-4 flex items-center justify-center relative overflow-hidden"
                      style={{ borderRadius: '1px' }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-pink-100 to-purple-100" />
                      <span className="relative text-8xl font-bold text-gray-300">{member.initial}</span>
                    </div>
                    <div
                      className="p-4 -rotate-1 relative"
                      style={{
                        background: 'radial-gradient(circle at center, #facc15 0%, #fde047 50%, #fef08a 100%)',
                        borderRadius: '1px',
                        border: '2px solid #000',
                        boxShadow: '2px 3px 0 rgba(0,0,0,0.2)'
                      }}
                    >
                      <p className="text-gray-900 mb-2" style={{ fontFamily: 'Kalam, cursive', fontWeight: 700, fontSize: '1.75rem' }}>{member.name}</p>
                      <p className="text-gray-800 mb-3" style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: '1.125rem' }}>{member.role}</p>
                      <p className="text-gray-700 leading-relaxed" style={{ fontFamily: 'Open Sans, sans-serif', fontSize: '1.05rem' }}>{member.description}</p>
                    </div>
                  </div>
                )}
                {member.style === 'cassette' && (
                  <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-4 shadow-2xl hover:-rotate-2 transition-transform duration-300 -rotate-1 rounded-lg">
                    <div className="bg-gradient-to-br from-pink-500 to-pink-400 p-6 aspect-square flex items-center justify-center rounded">
                      <span className="text-8xl font-bold text-white">{member.initial}</span>
                    </div>

                    <div className="bg-gradient-to-b from-pink-600 to-pink-700 rounded-b px-4 py-2 mb-3">
                      <div className="flex items-center justify-between text-xs text-pink-200 mb-2">
                        <span>2:15</span>
                        <div className="flex-1 mx-3 h-1 bg-pink-900 rounded-full overflow-hidden">
                          <div className="w-1/3 h-full bg-pink-300 rounded-full"></div>
                        </div>
                        <span>5:09</span>
                      </div>
                      <div className="flex items-center justify-center gap-3">
                        <div className="w-7 h-7 rounded-full bg-pink-500 flex items-center justify-center text-white text-xs">⏮</div>
                        <div className="w-7 h-7 rounded-full bg-pink-500 flex items-center justify-center text-white text-xs">⏯</div>
                        <div className="w-7 h-7 rounded-full bg-pink-500 flex items-center justify-center text-white">▶</div>
                        <div className="w-7 h-7 rounded-full bg-pink-500 flex items-center justify-center text-white text-xs">⏸</div>
                        <div className="w-7 h-7 rounded-full bg-pink-500 flex items-center justify-center text-white text-xs">⏭</div>
                      </div>
                    </div>

                    <div className="p-4 rotate-1 rounded-sm" style={{ background: 'radial-gradient(circle at center, #06b6d4 0%, #22d3ee 50%, #67e8f9 100%)', boxShadow: '2px 3px 0 rgba(0,0,0,0.3)' }}>
                      <p className="text-gray-900 mb-2" style={{ fontFamily: 'Kalam, cursive', fontWeight: 700, fontSize: '1.75rem' }}>{member.name}</p>
                      <p className="text-gray-800 mb-3" style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: '1.125rem' }}>{member.role}</p>
                      <p className="text-gray-700 leading-relaxed" style={{ fontFamily: 'Open Sans, sans-serif', fontSize: '1.05rem' }}>{member.description}</p>
                    </div>
                  </div>
                )}
                {member.style === 'film' && (
                  <div className="bg-gradient-to-br from-gray-900 to-black p-3 shadow-2xl hover:rotate-1 transition-transform duration-300 -rotate-2 rounded-lg">
                    <div className="bg-black rounded-lg p-3 mb-3 border border-gray-700">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-red-600 rounded-full animate-pulse"></div>
                          <span className="text-red-600 font-bold text-sm tracking-wider">REC</span>
                        </div>
                      </div>

                      <div className="aspect-square bg-black flex items-center justify-center border border-gray-800 rounded relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black opacity-70"></div>
                        <span className="relative text-8xl font-bold text-gray-700">{member.initial}</span>
                      </div>

                      <div className="flex items-center justify-between mt-2 text-xs text-gray-400">
                        <span>1080p</span>
                        <span>24fps</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 mb-3">
                      <div className="bg-gray-800 border border-gray-700 rounded py-2 text-center text-xs text-gray-400">MENU</div>
                      <div className="bg-gray-800 border border-gray-700 rounded py-2 text-center text-xs text-gray-400">INFO</div>
                      <div className="bg-gray-800 border border-gray-700 rounded py-2 text-center text-xs text-gray-400">Q</div>
                    </div>

                    <div className="p-4 -rotate-1 rounded-sm" style={{ background: 'radial-gradient(circle at center, #f97316 0%, #fb923c 50%, #fdba74 100%)', boxShadow: '2px 3px 0 rgba(0,0,0,0.3)' }}>
                      <p className="text-gray-900 mb-2" style={{ fontFamily: 'Kalam, cursive', fontWeight: 700, fontSize: '1.75rem' }}>{member.name}</p>
                      <p className="text-gray-800 mb-3" style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: '1.125rem' }}>{member.role}</p>
                      <p className="text-gray-700 leading-relaxed" style={{ fontFamily: 'Open Sans, sans-serif', fontSize: '1.05rem' }}>{member.description}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="relative py-32 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-12 bg-gradient-to-r from-pink-400 via-yellow-500 to-cyan-400 bg-clip-text text-transparent" style={{ filter: 'drop-shadow(2px 2px 1px rgba(17, 15, 15, 0.5))' }}>
            Наши проекты
          </h2>
          <p className="text-xl text-gray-300 mb-16" style={{ fontFamily: 'Caveat, cursive, "Segoe Print", "Comic Sans MS"', fontSize: '220%', filter: 'drop-shadow(2px 2px 1px rgba(17, 15, 15, 0.5))' }}>
            Скоро - витрина наших самых креативных и запоминающихся событий
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <div key={item} className="aspect-square bg-gradient-to-br from-purple-600/20 to-cyan-600/20 rounded-2xl border border-white/10 flex items-center justify-center backdrop-blur-sm hover:scale-105 transition-transform duration-300">
                <Sparkles className="w-12 h-12 text-pink-400" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
