export default function ContactInfo() {
  return (
    <>
      <section className="relative py-20 px-4 pb-40">
        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent" style={{ WebkitTextStroke: '1px rgba(0, 0, 0, 0.3)', filter: 'drop-shadow(2px 2px 1px rgba(17, 15, 15, 0.5))' }}>
            Наши контакты
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            <a href="https://t.me/unevent" target="_blank" rel="noopener noreferrer" className="group flex flex-col items-center text-center cursor-pointer hover:transform hover:scale-105 transition-all duration-300">
              <img src="/src/assets/tgicon.png" alt="Telegram" className="w-16 h-16 mb-4 group-hover:scale-110 transition-transform duration-300" style={{ width: '120px', height: '120px' }}/>
              <h3 className="text-xl font-bold text-white mb-1" style={{ fontFamily: 'Caveat, cursive, "Segoe Print", "Comic Sans MS"', fontSize: '220%', filter: 'drop-shadow(2px 2px 1px rgba(17, 15, 15, 0.5))', marginTop:'-5%' }}>Telegram</h3>
              <span className="text-cyan-600 group-hover:text-cyan-300 transition-colors" style={{fontFamily: 'Caveat, cursive, "Segoe Print", "Comic Sans MS"', fontSize: '200%', filter: 'drop-shadow(0.5px 0.5px 0.5px rgba(15, 15, 15, 0.5))'}}>
                @unevent
              </span>
              <p className="text-gray-900 text-sm mb-4">Быстрая связь</p>
            </a>

            <a href="https://vk.com/unevent" target="_blank" rel="noopener noreferrer" className="group flex flex-col items-center text-center cursor-pointer hover:transform hover:scale-105 transition-all duration-300">
              <img src="/src/assets/vkicon.png" alt="VK" className="w-16 h-16 mb-4 group-hover:scale-110 transition-transform duration-300" style={{ width: '120px', height: '120px' }}/>
              <h3 className="text-xl font-bold text-white mb-1" style={{ fontFamily: 'Caveat, cursive, "Segoe Print", "Comic Sans MS"', fontSize: '220%', filter: 'drop-shadow(2px 2px 1px rgba(17, 15, 15, 0.5))', marginTop:'-5%' }}>ВКонтакте</h3>
              <span className="text-blue-400 group-hover:text-blue-300 transition-colors" style={{fontFamily: 'Caveat, cursive, "Segoe Print", "Comic Sans MS"', fontSize: '200%', filter: 'drop-shadow(0.5px 0.5px 0.5px rgba(15, 15, 15, 0.5))'}}>
                vk.com/unevent
              </span>
              <p className="text-gray-900 text-sm mb-1">Наше сообщество</p>
            </a>

            <a href="https://yandex.ru/maps" target="_blank" rel="noopener noreferrer" className="group flex flex-col items-center text-center cursor-pointer hover:transform hover:scale-105 transition-all duration-300">
              <img src="/src/assets/locationicon.png" alt="Location" className="w-16 h-16 mb-4 group-hover:scale-110 transition-transform duration-300" style={{ width: '120px', height: '120px' }} />
              <h3 className="text-xl font-bold text-white mb-1" style={{ fontFamily: 'Caveat, cursive, "Segoe Print", "Comic Sans MS"', fontSize: '220%', filter: 'drop-shadow(2px 2px 1px rgba(17, 15, 15, 0.5))', marginTop:'-5%' }}>Локация</h3>
              <span className="text-pink-400 group-hover:text-pink-300 transition-colors" style={{fontFamily: 'Caveat, cursive, "Segoe Print", "Comic Sans MS"', fontSize: '200%', filter: 'drop-shadow(0.5px 0.5px 0.5px rgba(15, 15, 15, 0.5))'}}>
                Мы на картах
              </span>
              <p className="text-gray-900 text-sm mb-1">Наш офис</p>
            </a>

            <a href="mailto:info@unevent.ru" className="group flex flex-col items-center text-center cursor-pointer hover:transform hover:scale-105 transition-all duration-300">
              <img src="/src/assets/posticon.png" alt="Email" className="w-16 h-16 mb-4 group-hover:scale-110 transition-transform duration-300" style={{ width: '120px', height: '120px' }}/>
              <h3 className="text-xl font-bold text-white mb-1" style={{ fontFamily: 'Caveat, cursive, "Segoe Print", "Comic Sans MS"', fontSize: '220%', filter: 'drop-shadow(2px 2px 1px rgba(17, 15, 15, 0.5))', marginTop:'-5%' }}>Почта</h3>
              <span className="text-purple-400 group-hover:text-purple-300 transition-colors break-all" style={{fontFamily: 'Caveat, cursive, "Segoe Print", "Comic Sans MS"', fontSize: '200%', filter: 'drop-shadow(0.5px 0.5px 0.5px rgba(15, 15, 15, 0.5))'}}>
                info@unevent.ru
              </span>
              <p className="text-gray-900 text-sm mb-1">Напишите нам</p>
            </a>
          </div>
        </div>
      </section>

      <footer className="relative overflow-hidden" style={{ marginTop: '-150px', paddingTop: '150px' }}>
        <div className="relative w-full" style={{ lineHeight: '0' }}>
          <div className="absolute left-0 right-0 pointer-events-none" style={{ bottom: '0', zIndex: 0 }}>
            <img
              src="/src/assets/isaac.png"
              alt="Isaac Cathedral"
              className="absolute w-auto object-contain animate-sway-left"
              style={{ height: '600px', bottom: '-100px', left: '0.1rem', filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.3))' }}
            />
            
            <img
              src="/src/assets/pk.png"
              alt="PK Cathedral"
              className="absolute w-auto object-contain animate-sway-right"
              style={{ height: '600px', bottom: '-50px', right: '20%', filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.3))' }}
            />
          </div>
          
          <img
            src="/src/assets/volni.png"
            alt="Waves"
            className="w-full h-auto relative"
            style={{ display: 'block', margin: '0', padding: '0', verticalAlign: 'bottom', zIndex: 1 }}
          />
          
          <div className="absolute left-0 right-0 flex items-center justify-center" style={{ bottom: '20px', zIndex: 2 }}>
            <p className="text-white text-lg font-semibold drop-shadow-lg">
              © 2025 UNevent. Все права защищены.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
