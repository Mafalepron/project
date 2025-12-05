import { Menu, X } from 'lucide-react';

interface HeaderProps {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  scrollToSection: (id: string) => void;
}

export default function Header({ mobileMenuOpen, setMobileMenuOpen, scrollToSection }: HeaderProps) {
  const navItems = [
    { label: 'Услуги', id: 'services' },
    { label: 'Команда', id: 'team' },
    { label: 'Проекты', id: 'projects' },
    { label: 'Контакты', id: 'contact' }
  ];

  const cloudPath = "M140.578,91.778c-3.484,0-6.655,1.34-9.028,3.531c0.023-0.397,0.038-0.797,0.038-1.2 c0-11.224-9.099-20.323-20.323-20.323c-4.828,0-9.26,1.687-12.746,4.498c-3.841-8.552-12.427-14.512-22.41-14.512 c-13.012,0-23.654,10.12-24.501,22.918c-0.968-1.101-2.382-1.799-3.963-1.799c-2.916,0-5.28,2.364-5.28,5.28 c0,0.82,0.192,1.594,0.526,2.287c-1.321-0.439-2.731-0.68-4.199-0.68c-7.353,0-13.314,5.961-13.314,13.314 c0,7.353,5.961,13.314,13.314,13.314c3.338,0,6.387-1.231,8.724-3.261c0.49,2.876,2.988,5.068,6.004,5.068 c2.578,0,4.778-1.603,5.669-3.864c3.106,5.945,9.326,10.006,16.498,10.006c6.932,0,12.973-3.793,16.175-9.414 c1.485,2.805,4.43,4.717,7.824,4.717c3.572,0,6.641-2.12,8.04-5.166c2.805,3.167,6.899,5.166,11.463,5.166 c5.236,0,9.857-2.631,12.617-6.641c2.355,2.106,5.463,3.389,8.871,3.389c7.353,0,13.314-5.961,13.314-13.314 C153.891,97.739,147.931,91.778,140.578,91.778z";

  return (
    <header className="relative z-50 transition-all duration-300 overflow-hidden">
      <div className="relative overflow-hidden" style={{ minHeight: 'auto', paddingBottom: '80px', paddingTop: '20px' }}>
        {/* Sky background */}
        <div className="absolute inset-x-0 top-0 overflow-hidden" style={{ height: '100%', minHeight: '450px' }}>
          <svg className="absolute left-0 w-full pointer-events-none" viewBox="0 0 1440 320" preserveAspectRatio="none" style={{ height: '100%' }}>
            <path fill="#5B9FD8" fillOpacity="0.8" d="M0,128L48,138.7C96,149,192,171,288,165.3C384,160,480,128,576,128C672,128,768,160,864,165.3C960,171,1056,149,1152,138.7C1248,128,1344,128,1392,128L1440,128L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"></path>
            <path fill="#7B85C8" fillOpacity="0.7" d="M0,192L48,197.3C96,203,192,213,288,213.3C384,213,480,203,576,186.7C672,171,768,149,864,154.7C960,160,1056,192,1152,197.3C1248,203,1344,181,1392,170.7L1440,160L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"></path>
          </svg>
        </div>

        {/* Background clouds - много облаков на небе */}
        <svg className="absolute w-full pointer-events-none" viewBox="0 0 1200 400" preserveAspectRatio="xMidYMid slice" style={{ filter: 'drop-shadow(2px 3px 4px rgba(0,0,0,0.15))', zIndex: 5, top: '-20px', height: '450px' }}>
          {/* Left side clouds - добавляем облака слева */}
          <g transform="scale(0.45) translate(-200, 150)">
            <path d={cloudPath} fill="rgba(255,255,255,0.35)" stroke="#000000" strokeWidth="1.8364" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          <g transform="scale(0.3) translate(-100, 300)">
            <path d={cloudPath} fill="rgba(255,255,255,0.28)" stroke="#000000" strokeWidth="1.8364" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          <g transform="scale(0.38) translate(100, 80)">
            <path d={cloudPath} fill="rgba(255,255,255,0.32)" stroke="#000000" strokeWidth="1.8364" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          <g transform="scale(0.25) translate(200, 400)">
            <path d={cloudPath} fill="rgba(255,255,255,0.26)" stroke="#000000" strokeWidth="1.8364" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          <g transform="scale(0.42) translate(-50, 220)">
            <path d={cloudPath} fill="rgba(255,255,255,0.3)" stroke="#000000" strokeWidth="1.8364" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          
          {/* Top layer clouds */}
          <g transform="scale(0.5) translate(600, 180)">
            <path d={cloudPath} fill="rgba(255,255,255,0.35)" stroke="#000000" strokeWidth="1.8364" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          <g transform="scale(0.3) translate(1200, 350)">
            <path d={cloudPath} fill="rgba(255,255,255,0.3)" stroke="#000000" strokeWidth="1.8364" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          <g transform="scale(0.55) translate(1800, 250)">
            <path d="M156.361,427.189c-2.023,0-3.939,0.454-5.656,1.262c0.464-1.457,0.717-3.008,0.717-4.618 c0-8.395-6.805-15.201-15.201-15.201c-1.855,0-3.633,0.334-5.277,0.942c-0.135-0.026-0.271-0.049-0.407-0.073 c-2.214-15.941-15.891-28.217-32.442-28.217c-18.095,0-32.763,14.669-32.763,32.763c0,2.395,0.264,4.727,0.752,6.976 c-0.78-0.457-1.686-0.722-2.656-0.722c-2.916,0-5.28,2.364-5.28,5.28c0,0.82,0.193,1.594,0.526,2.287 c-1.32-0.439-2.731-0.68-4.199-0.68c-7.353,0-13.314,5.961-13.314,13.314c0,7.353,5.961,13.314,13.314,13.314 c3.338,0,6.387-1.232,8.724-3.261c0.49,2.876,2.988,5.068,6.004,5.068c2.578,0,4.778-1.603,5.669-3.864 c3.106,5.945,9.326,10.006,16.498,10.006c6.932,0,12.973-3.793,16.175-9.414c1.485,2.804,4.43,4.717,7.824,4.717 c3.572,0,6.641-2.12,8.04-5.166c2.805,3.167,6.899,5.166,11.463,5.166c5.236,0,9.857-2.63,12.617-6.641 c2.355,2.106,5.463,3.388,8.871,3.388c7.353,0,13.314-5.961,13.314-13.314C169.675,433.149,163.714,427.189,156.361,427.189z"
              fill="rgba(255,255,255,0.38)" stroke="#000000" strokeWidth="1.8364" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          <g transform="scale(0.25) translate(400, 500)">
            <path d={cloudPath} fill="rgba(255,255,255,0.28)" stroke="#000000" strokeWidth="1.8364" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          
          {/* Middle layer clouds */}
          <g transform="scale(0.2) translate(800, 450)">
            <path d={cloudPath} fill="rgba(255,255,255,0.25)" stroke="#000000" strokeWidth="1.8364" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          <g transform="scale(0.35) translate(3400, 400)">
            <path d={cloudPath} fill="rgba(255,255,255,0.28)" stroke="#000000" strokeWidth="1.8364" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          <g transform="scale(0.18) translate(2500, 600)">
            <path d={cloudPath} fill="rgba(255,255,255,0.22)" stroke="#000000" strokeWidth="1.8364" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          <g transform="scale(0.22) translate(5200, 300)">
            <path d={cloudPath} fill="rgba(255,255,255,0.3)" stroke="#000000" strokeWidth="1.8364" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          <g transform="scale(0.16) translate(4500, 550)">
            <path d={cloudPath} fill="rgba(255,255,255,0.27)" stroke="#000000" strokeWidth="1.8364" strokeLinecap="round" strokeLinejoin="round"/>
          </g>

          {/* Additional clouds on the right side - больше облаков справа */}
          <g transform="scale(0.35) translate(3200, -80)">
            <path d={cloudPath} fill="rgba(255,255,255,0.33)" stroke="#000000" strokeWidth="1.8364" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          <g transform="scale(0.22) translate(1100, 10)">
            <path d={cloudPath} fill="rgba(255,255,255,0.29)" stroke="#000000" strokeWidth="1.8364" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          <g transform="scale(0.28) translate(3800, -40)">
            <path d={cloudPath} fill="rgba(255,255,255,0.31)" stroke="#000000" strokeWidth="1.8364" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          <g transform="scale(0.39) translate(1600, -50)">
            <path d={cloudPath} fill="rgba(255,255,255,0.34)" stroke="#000000" strokeWidth="1.8364" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          <g transform="scale(0.26) translate(6200, -90)">
            <path d={cloudPath} fill="rgba(255,255,255,0.32)" stroke="#000000" strokeWidth="1.8364" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          
          {/* More clouds on the right */}
          <g transform="scale(0.42) translate(3600, 150)">
            <path d={cloudPath} fill="rgba(255,255,255,0.36)" stroke="#000000" strokeWidth="1.8364" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          <g transform="scale(0.3) translate(4200, 280)">
            <path d={cloudPath} fill="rgba(255,255,255,0.28)" stroke="#000000" strokeWidth="1.8364" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          <g transform="scale(0.36) translate(3900, 50)">
            <path d={cloudPath} fill="rgba(255,255,255,0.31)" stroke="#000000" strokeWidth="1.8364" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          <g transform="scale(0.25) translate(4800, 380)">
            <path d={cloudPath} fill="rgba(255,255,255,0.27)" stroke="#000000" strokeWidth="1.8364" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          <g transform="scale(0.44) translate(3400, 220)">
            <path d={cloudPath} fill="rgba(255,255,255,0.33)" stroke="#000000" strokeWidth="1.8364" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          
          {/* Small clouds scattered */}
          <g transform="scale(0.24) translate(600, 240)">
            <path d={cloudPath} fill="rgba(255,255,255,0.24)" stroke="#000000" strokeWidth="1.8364" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          <g transform="scale(0.28) translate(3200, 260)">
            <path d={cloudPath} fill="rgba(255,255,255,0.22)" stroke="#000000" strokeWidth="1.8364" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          <g transform="scale(0.22) translate(1400, 400)">
            <path d={cloudPath} fill="rgba(255,255,255,0.26)" stroke="#000000" strokeWidth="1.8364" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          
          {/* Right side clouds - видимые справа */}
          <g transform="scale(0.45) translate(2400, 150)">
            <path d={cloudPath} fill="rgba(255,255,255,0.35)" stroke="#000000" strokeWidth="1.8364" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          <g transform="scale(0.3) translate(3000, 300)">
            <path d={cloudPath} fill="rgba(255,255,255,0.28)" stroke="#000000" strokeWidth="1.8364" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          <g transform="scale(0.38) translate(2600, 80)">
            <path d={cloudPath} fill="rgba(255,255,255,0.32)" stroke="#000000" strokeWidth="1.8364" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          <g transform="scale(0.25) translate(3200, 400)">
            <path d={cloudPath} fill="rgba(255,255,255,0.26)" stroke="#000000" strokeWidth="1.8364" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          <g transform="scale(0.42) translate(2500, 220)">
            <path d={cloudPath} fill="rgba(255,255,255,0.3)" stroke="#000000" strokeWidth="1.8364" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
        </svg>

        {/* Navigation */}
        <nav className="relative z-20 max-w-[1400px] mx-auto px-4 py-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
              UNevent
            </div>

            {/* Cloud Buttons Navigation with Balloon */}
            <div className="hidden md:flex items-center gap-4">
              {navItems.map((item, index) => {
                // Insert balloon between 3rd and 4th cloud
                const showBalloon = index === 2;
                // Different cloud paths from the SVG file
                const cloudPaths = [
                  // Cloud 1 - simple
                  cloudPath,
                  // Cloud 2 - bigger
                  "M156.361,427.189c-2.023,0-3.939,0.454-5.656,1.262c0.464-1.457,0.717-3.008,0.717-4.618 c0-8.395-6.805-15.201-15.201-15.201c-1.855,0-3.633,0.334-5.277,0.942c-0.135-0.026-0.271-0.049-0.407-0.073 c-2.214-15.941-15.891-28.217-32.442-28.217c-18.095,0-32.763,14.669-32.763,32.763c0,2.395,0.264,4.727,0.752,6.976 c-0.78-0.457-1.686-0.722-2.656-0.722c-2.916,0-5.28,2.364-5.28,5.28c0,0.82,0.193,1.594,0.526,2.287 c-1.32-0.439-2.731-0.68-4.199-0.68c-7.353,0-13.314,5.961-13.314,13.314c0,7.353,5.961,13.314,13.314,13.314 c3.338,0,6.387-1.232,8.724-3.261c0.49,2.876,2.988,5.068,6.004,5.068c2.578,0,4.778-1.603,5.669-3.864 c3.106,5.945,9.326,10.006,16.498,10.006c6.932,0,12.973-3.793,16.175-9.414c1.485,2.804,4.43,4.717,7.824,4.717 c3.572,0,6.641-2.12,8.04-5.166c2.805,3.167,6.899,5.166,11.463,5.166c5.236,0,9.857-2.63,12.617-6.641 c2.355,2.106,5.463,3.388,8.871,3.388c7.353,0,13.314-5.961,13.314-13.314C169.675,433.149,163.714,427.189,156.361,427.189z",
                  // Cloud 3 - medium
                  "M270.256,64.143c-1.635,0-3.212,0.245-4.699,0.698c-0.362-5.346-4.81-9.571-10.247-9.571 c-0.454,0-0.9,0.033-1.338,0.09c-1.337-10.841-10.573-19.236-21.776-19.236c-10.199,0-18.771,6.957-21.235,16.383 c-1.601-0.986-3.485-1.556-5.503-1.556c-5.803,0-10.507,4.704-10.507,10.507c0,0.936,0.124,1.842,0.354,2.706 c-8.52,0.424-15.297,7.466-15.297,16.091c0,8.898,7.213,16.111,16.111,16.111c4.63,0,8.8-1.956,11.739-5.082 c0.694,1.94,2.544,3.331,4.723,3.331c1.572,0,2.974-0.724,3.895-1.855c3.497,4.602,9.026,7.575,15.252,7.575 c5.232,0,9.971-2.1,13.427-5.501c1.567,2.062,4.039,3.4,6.829,3.4c3.671,0,6.795-2.309,8.02-5.551 c2.786,2.301,6.358,3.683,10.253,3.683c8.898,0,16.111-7.213,16.111-16.111C286.367,71.356,279.154,64.143,270.256,64.143z",
                  // Cloud 4 - different shape
                  "M164.863,295.691c-3.364,0-6.466,1.119-8.957,3.002c-0.168-8.488-7.096-15.318-15.623-15.318 c-3.033,0-5.862,0.866-8.258,2.361c-0.922-3.496-4.097-6.078-7.883-6.078c-2.073,0-3.96,0.779-5.4,2.053 c-2.336-13.096-13.772-23.04-27.539-23.04c-15.455,0-27.983,12.528-27.983,27.983c0,1.698,0.16,3.358,0.45,4.973 c-0.836-0.563-1.843-0.892-2.927-0.892c-2.898,0-5.247,2.349-5.247,5.247c0,0.427,0.056,0.839,0.153,1.236 c-1.98-0.977-4.208-1.528-6.565-1.528c-8.21,0-14.866,6.656-14.866,14.866s6.656,14.866,14.866,14.866 c3.003,0,5.796-0.893,8.133-2.424c1.185,3.045,4.137,5.206,7.601,5.206c2.627,0,4.957-1.246,6.45-3.173 c3.599,11.297,14.174,19.481,26.664,19.481c9.721,0,18.281-4.959,23.297-12.483c1.213,2.986,4.139,5.093,7.56,5.093 c3.434,0,6.367-2.123,7.572-5.126c2.86,3.149,6.986,5.126,11.574,5.126c7.314,0,13.452-5.023,15.158-11.808 c0.581,0.069,1.171,0.109,1.77,0.109c8.21,0,14.866-6.656,14.866-14.866S173.074,295.691,164.863,295.691z"
                ];
                
                const viewBoxes = [
                  "0 0 170 130",
                  "40 380 170 100",
                  "180 35 120 100",
                  "30 255 200 100"
                ];
                
                // Смещения для центрирования текста в каждом облаке
                const textOffsets = [
                  { top: '75%', left: '50%' },      // Облако 1
                  { top: '50%', left: '37%' },      // Облако 2
                  { top: '40%', left: '45%' },      // Облако 3
                  { top: '50%', left: '37%' }       // Облако 4 (Контакты)
                ];
                
                return (
                  <>
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className="relative group cursor-pointer transition-all duration-300 hover:scale-110"
                      style={{ width: '220px', height: '120px' }}
                    >
                      <svg viewBox={viewBoxes[index]} className="w-full h-full">
                        <path
                          d={cloudPaths[index]}
                          fill="rgba(255,255,255,0.9)"
                          stroke="#1a1a1a"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="group-hover:fill-white transition-all duration-300"
                          style={{ filter: 'drop-shadow(2px 3px 4px rgba(0,0,0,0.2))' }}
                        />
                      </svg>
                      <span 
                        className="absolute flex items-center justify-center text-gray-900 font-bold text-xl group-hover:text-purple-600 transition-colors" 
                        style={{ 
                          fontFamily: 'Caveat, cursive, "Segoe Print", "Comic Sans MS"',
                          top: textOffsets[index].top,
                          left: textOffsets[index].left,
                          transform: 'translate(-50%, -50%)',
                          width: '100%',
                          textAlign: 'center',
                          fontSize:'1.5rem'
                        }}
                      >
                        {item.label}
                      </span>
                    </button>
                    
                    {/* Hot Air Balloon between 3rd and 4th cloud - увеличенный */}
                    {showBalloon && (
                      <button
                        onClick={() => scrollToSection('contact')}
                        className="group relative cursor-pointer transition-all duration-500 hover:scale-110"
                        style={{ width: '300px', height: '250px' }}
                      >
                        <svg viewBox="0 0 200 250" className="w-full h-full">
                          <ellipse cx="100" cy="100" rx="70" ry="90" fill="url(#balloonGrad)" stroke="#1a1a1a" strokeWidth="2" className="group-hover:animate-pulse"/>
                          <path d="M 30 100 Q 100 90 170 100" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="3"/>
                          <path d="M 35 70 Q 100 60 165 70" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="3"/>
                          <path d="M 40 130 Q 100 120 160 130" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="3"/>
                          <rect x="80" y="200" width="40" height="30" fill="#8B4513" stroke="#1a1a1a" strokeWidth="2" rx="2"/>
                          <line x1="70" y1="190" x2="85" y2="200" stroke="#654321" strokeWidth="2"/>
                          <line x1="130" y1="190" x2="115" y2="200" stroke="#654321" strokeWidth="2"/>
                          <line x1="100" y1="190" x2="100" y2="200" stroke="#654321" strokeWidth="2"/>
                          <defs>
                            <linearGradient id="balloonGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                              <stop offset="0%" style={{ stopColor: '#FF6B9D', stopOpacity: 1 }} />
                              <stop offset="50%" style={{ stopColor: '#C239B3', stopOpacity: 1 }} />
                              <stop offset="100%" style={{ stopColor: '#8B5CF6', stopOpacity: 1 }} />
                            </linearGradient>
                          </defs>
                        </svg>
                        <div className="absolute top-24 left-1/2 transform -translate-x-1/2 text-center w-36">
                          <p className="text-white font-bold leading-tight drop-shadow-lg" style={{ fontFamily: 'Caveat, cursive, "Segoe Print", "Comic Sans MS"', fontSize: '1.5rem', marginTop:'15%' }}>
                            Обсудить проект
                          </p>
                        </div>
                      </button>
                    )}
                  </>
                );
              })}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white p-2 bg-white/20 rounded-lg backdrop-blur-sm"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 bg-white/10 backdrop-blur-md rounded-lg p-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full text-left text-white hover:text-pink-300 transition-colors py-2 font-medium"
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </nav>


      </div>
    </header>
  );
}
