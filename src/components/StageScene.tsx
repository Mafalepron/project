interface StageSceneProps {
  currentSlide: number;
}

export default function StageScene({ currentSlide }: StageSceneProps) {
  return (
    <div className="mb-16 flex justify-center relative w-full mx-auto" style={{ maxWidth: '2800px' }}>
      <div className="relative" style={{ transform: 'scale(2)', transformOrigin: 'center' }}>
        <img 
          src="/src/assets/sceneUn.svg" 
          alt="Scene" 
          className="w-full h-auto"
          style={{ 
            top: '-70%',
            filter: 'drop-shadow(0 10px 30px rgba(0,0,0,0.3))',
            maxWidth: '1200px',
            width: '100%',
            marginTop: '5%',
            marginLeft: '1%'
          }}
        />
        
        {/* Slideshow in the center of the scene */}
        <div className="absolute" style={{ 
          top: '60%', 
          left: '50%', 
          transform: 'translate(-50%, -50%)',
          width: '40%',
          height: '43%',
          borderRadius: '8px',
          overflow: 'hidden',
          boxShadow: '0 4px 20px rgba(0,0,0,0.5)'
        }}>
          {[0, 1, 2].map((index) => (
            <div 
              key={index}
              style={{ 
                position: 'absolute', 
                inset: 0, 
                opacity: currentSlide === index ? 1 : 0,
                transition: 'opacity 1s'
              }}
            >
              <div style={{ 
                width: '100%', 
                height: '100%', 
                background: index === 0 ? 'linear-gradient(to bottom right, #a855f7, #ec4899)' : 
                            index === 1 ? 'linear-gradient(to bottom right, #06b6d4, #3b82f6)' : 
                            'linear-gradient(to bottom right, #eab308, #f97316)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                color: 'white', 
                fontSize: '1.5rem', 
                fontWeight: 'bold' 
              }}>
                Слайд {index + 1}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
