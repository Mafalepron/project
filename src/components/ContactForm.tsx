import { useState, FormEvent } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    eventType: '',
    date: '',
    description: ''
  });

  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    setShowSuccess(true);

    setTimeout(() => {
      setFormData({
        name: '',
        contact: '',
        eventType: '',
        date: '',
        description: ''
      });
    }, 800);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const closeSuccess = () => {
    setShowSuccess(false);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;700&family=Kalam:wght@400;700&display=swap');

        .contact-section {
          min-height: 100vh;
          padding: 80px 20px;
          position: relative;
          overflow: hidden;
        }

        .contact-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background:
            radial-gradient(ellipse 800px 600px at 20% 30%, rgba(255, 107, 107, 0.08) 0%, transparent 40%),
            radial-gradient(ellipse 1000px 400px at 80% 10%, rgba(78, 205, 196, 0.07) 0%, transparent 35%),
            radial-gradient(ellipse 600px 800px at 10% 80%, rgba(255, 230, 109, 0.06) 0%, transparent 40%);
          pointer-events: none;
          z-index: 0;
        }

        .form-main-wrapper {
          display: flex;
          gap: 60px;
          align-items: flex-start;
          max-width: 1200px;
          margin: 0 auto;
          position: relative;
          z-index: 1;
        }

        .form-left-section {
          flex: 1;
          min-width: 0;
        }

        .form-right-section {
          flex: 0 0 auto;
          display: flex;
          justify-content: center;
        }

        .form-container-wrapper {
          max-width: 1100px;
          perspective: 1200px;
          position: relative;
          display: block;
        }

        .letter-envelope-container {
          position: relative;
          width: 100%;
          height: 900px;
          display: flex;
          align-items: center;
          justify-content: flex-start;
        }

        .form-main-title {
          text-align: center;
          font-size: 2.5rem;
          font-weight: 700;
          margin-bottom: 50px;
          font-family: 'Kalam', cursive;
          color: #1a1a1a;
          order: 1;
        }

        .letter-form {
          padding: 55px 55px 55px 55px;
          position: absolute;
          top: 50%;
          left: 35%;
          transform: translateY(-50%) rotate(-2deg) scale(1.15);
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          animation: letterSlide 0.8s ease-out forwards;
          opacity: 0;
          z-index: 3;
          width: 68%;
          max-width: 800px;
          clip-path: polygon(
            0 0, 98% 0.5%, 100% 2%, 99.5% 4%, 100% 6%, 98% 8%, 100% 10%,
            100% 90%, 99% 92%, 100% 94%, 98% 96%, 100% 98%, 0 100%,
            0 95%, 1% 93%, 0 91%, 2% 89%, 0 87%, 1% 85%,
            0 20%, 2% 18%, 0 16%, 1% 14%, 0 12%
          );
          background: linear-gradient(135deg, #e8f4f8 0%, #d6eef6 100%);
          box-shadow:
            0 25px 60px rgba(0,0,0,0.25),
            0 15px 35px rgba(0,0,0,0.18),
            inset 0 1px 0 rgba(255,255,255,0.8);
          filter: drop-shadow(2px 2px 0px #1a1a1a)
                  drop-shadow(-2px 2px 0px #1a1a1a)
                  drop-shadow(2px -2px 0px #1a1a1a)
                  drop-shadow(-2px -2px 0px #1a1a1a);
        }

        @keyframes letterSlide {
          0% {
            transform: translateY(-50%) translateX(200px) rotate(-2deg) scale(1.15);
            opacity: 0;
          }
          100% {
            transform: translateY(-50%) translateX(0) rotate(-2deg) scale(1.15);
            opacity: 1;
          }
        }

        .letter-corner {
          position: absolute;
          bottom: 0;
          right: 0;
          width: 0;
          height: 0;
          border-left: 22px solid transparent;
          border-top: 22px solid rgba(214, 238, 246, 0.4);
          z-index: 1;
        }

        .form-inner-title {
          font-family: 'Kalam', cursive;
          font-size: 2rem;
          font-weight: 700;
          color: #1a1a1a;
          margin-bottom: 30px;
          text-align: left;
          margin-top: -15px;
        }

        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-bottom: 20px;
        }

        .form-group {
          margin-bottom: 18px;
          position: relative;
          z-index: 1;
        }

        .form-group.full-width {
          grid-column: 1 / -1;
        }

        .form-group label {
          display: block;
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          color: #333;
          margin-bottom: 6px;
        }

        .form-group input,
        .form-group textarea,
        .form-group select {
          width: 100%;
          padding: 12px 0;
          border: none;
          border-bottom: 2px dashed rgba(0, 0, 0, 0.15);
          font-family: 'Open Sans', sans-serif;
          font-size: 14px;
          color: #333;
          background: transparent;
          transition: all 0.3s ease;
          outline: none;
          position: relative;
          z-index: 1;
        }

        .form-group input::placeholder,
        .form-group textarea::placeholder {
          color: #999;
        }

        .form-group input:focus,
        .form-group textarea:focus,
        .form-group select:focus {
          border-bottom-color: #0891b2;
          background: rgba(8, 145, 178, 0.05);
          padding-left: 8px;
          border-bottom-style: solid;
        }

        .form-group textarea {
          resize: vertical;
          min-height: 120px;
          padding: 12px 0;
          line-height: 1.8;
        }

        .form-group select {
          cursor: pointer;
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23333' stroke-width='2' fill='none' stroke-linecap='round'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 8px center;
          padding-right: 30px;
        }

        .form-group input[type="date"] {
          cursor: pointer;
        }

        .submit-button-wrapper {
          margin-top: 30px;
        }

        .submit-button {
          width: 100%;
          padding: 16px 24px;
          background: radial-gradient(circle at center, #facc15 0%, #fde047 50%, #fef08a 100%);
          color: #1a1a1a;
          border: 2px solid #1a1a1a;
          border-radius: 2px;
          font-family: 'Kalam', cursive;
          font-size: 1.5rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 3px 3px 0 rgba(0,0,0,0.2);
          position: relative;
          overflow: hidden;
        }

        .submit-button:hover:not(:disabled) {
          transform: translate(-2px, -2px);
          box-shadow: 5px 5px 0 rgba(0,0,0,0.3);
        }

        .submit-button:active:not(:disabled) {
          transform: translate(1px, 1px);
          box-shadow: 2px 2px 0 rgba(0,0,0,0.2);
        }

        .submit-button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .form-privacy-note {
          font-family: 'Kalam', cursive;
          font-size: 0.875rem;
          color: #666;
          text-align: center;
          margin-top: 15px;
        }

        .envelope {
          position: absolute;
          left: -80px;
          top: 50%;
          transform: translateY(-50%) rotate(-8deg) scale(1.1);
          width: 550px;
          height: 360px;
          z-index: 2;
          transition: all 0.4s ease;
          overflow: visible;
          filter: drop-shadow(0px 5px 15px rgba(0,0,0,0.1));
        }

        .envelope svg {
          width: 100%;
          height: 100%;
        }

        .envelope-top-triangle,
        .envelope-top-edge-left,
        .envelope-top-edge-right,
        .envelope-flap,
        .envelope-back-left,
        .envelope-back-right,
        .envelope-body,
        .envelope-back-left::before,
        .envelope-back-left::after,
        .envelope-back-right::before,
        .envelope-back-right::after {
          display: none;
        }

        .hand-stamp {
          position: relative;
          width: 280px;
          height: 360px;
          background: linear-gradient(135deg, #fafafa 0%, #f5f5f5 50%, #fafafa 100%);
          border-radius: 8px;
          padding: 24px;
          box-shadow:
            0 15px 40px rgba(0,0,0,0.15),
            inset 0 1px 0 rgba(255,255,255,0.6);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
          text-align: center;
          animation: stampTilt 4s ease-in-out infinite;
          overflow: hidden;
          border: 2px solid rgba(0,0,0,0.1);
        }

        @keyframes stampTilt {
          0%, 100% { transform: rotate(-7deg); }
          50% { transform: rotate(-3deg); }
        }

        .stamp-outline {
          position: absolute;
          top: 8px;
          left: 8px;
          right: 8px;
          bottom: 8px;
          border: 2px solid rgba(0,0,0,0.2);
          border-radius: 4px;
          pointer-events: none;
        }

        .stamp-content {
          position: relative;
          z-index: 2;
          color: #333;
        }

        .stamp-title {
          font-family: 'Caveat', cursive;
          font-size: 2rem;
          font-weight: 700;
          line-height: 1.2;
          margin-bottom: 10px;
          color: #333;
        }

        .stamp-subtitle {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1px;
          margin-bottom: 20px;
          color: #666;
          text-transform: uppercase;
        }

        .stamp-list {
          font-size: 11px;
          font-weight: 600;
          line-height: 1.9;
          text-align: left;
          color: #333;
          width: 100%;
        }

        .stamp-list-item {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          margin: 10px 0;
        }

        .stamp-bullet {
          width: 5px;
          height: 5px;
          background: #333;
          border-radius: 50%;
          flex-shrink: 0;
          margin-top: 6px;
        }

        .stamp-footer {
          font-family: 'Caveat', cursive;
          font-size: 1rem;
          margin-top: 10px;
          color: #666;
          font-style: italic;
        }

        .success-modal {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2000;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.4s ease;
          backdrop-filter: blur(4px);
        }

        .success-modal.show {
          opacity: 1;
          pointer-events: auto;
        }

        .success-content {
          background: #fff;
          padding: 50px;
          border-radius: 12px;
          text-align: center;
          box-shadow: 0 20px 60px rgba(0,0,0,0.3);
          max-width: 400px;
          width: 90%;
          animation: successBounce 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        @keyframes successBounce {
          0% {
            transform: scale(0.5);
            opacity: 0;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }

        .success-icon {
          font-size: 60px;
          margin-bottom: 20px;
          display: inline-block;
        }

        .success-title {
          font-size: 28px;
          font-weight: 700;
          color: #1a1a1a;
          margin-bottom: 10px;
        }

        .success-text {
          font-size: 14px;
          color: #666;
          line-height: 1.6;
          margin-bottom: 25px;
        }

        .success-button {
          padding: 12px 30px;
          background: linear-gradient(135deg, #0891b2, #0e7490);
          color: #fff;
          border: none;
          border-radius: 20px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .success-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(8, 145, 178, 0.3);
        }

        @media (max-width: 1024px) {
          .form-main-wrapper {
            flex-direction: column;
            gap: 30px;
          }

          .form-right-section {
            width: 100%;
          }

          .hand-stamp {
            margin-top: 30px;
          }

          .letter-envelope-container {
            height: 500px;
          }

          .letter-form {
            left: 20%;
            width: 75%;
          }

          .envelope {
            width: 350px;
            height: 280px;
          }
        }

        @media (max-width: 768px) {
          .form-grid {
            grid-template-columns: 1fr;
          }

          .letter-envelope-container {
            height: 450px;
          }

          .letter-form {
            padding: 30px 25px;
            position: relative;
            left: 0;
            top: 0;
            transform: rotate(-2deg);
            width: 95%;
            margin: 0 auto;
          }

          .envelope {
            display: none;
          }

          .form-main-title {
            font-size: 2rem;
          }

          .form-inner-title {
            font-size: 1.5rem;
          }
        }
      `}</style>
      <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-bold text-center mb-8 bg-gradient-to-r from-yellow-400 via-pink-500 to-cyan-900 bg-clip-text text-transparent" style={{ WebkitTextStroke: '1px rgba(0, 0, 0, 0.3)', filter: 'drop-shadow(2px 2px 1px rgba(17, 15, 15, 0.5))' }}>
            Оставить заявку
          </h2>
      </div>

      <div className="contact-section" id="contact">
        <div className="form-main-wrapper">
          <div className="form-left-section">
            <div className="form-container-wrapper">
              <div className="letter-envelope-container">
                <div className="envelope">
                  <svg viewBox="0 0 600 450" xmlns="http://www.w3.org/2000/svg">
                    <polygon points="50,150 550,150 550,400 50,400"
                             fill="#e8dcc8"
                             stroke="#1a1a1a"
                             strokeWidth="2.5"
                             strokeLinejoin="round"/>

                    <polygon points="50,150 50,400 380,375"
                             fill="#c9b59a"
                             stroke="#1a1a1a"
                             strokeWidth="2.5"
                             strokeLinejoin="round"/>

                    <polygon points="550,150 550,400 215,375"
                             fill="#c9b59a"
                             stroke="#1a1a1a"
                             strokeWidth="2.5"
                             strokeLinejoin="round"/>

                    <polygon points="50,400 550,400 300,250"
                             fill="#d4c4ab"
                             stroke="#1a1a1a"
                             strokeWidth="2.5"
                             strokeLinejoin="round"/>

                    <polygon points="50,150 550,150 300,20"
                             fill="#e0d4bf"
                             stroke="#1a1a1a"
                             strokeWidth="2.5"
                             strokeLinejoin="round"/>

                    <line x1="50" y1="150" x2="300" y2="320"
                          stroke="#b5a089"
                          strokeWidth="1"
                          opacity="0.3"/>

                    <line x1="550" y1="150" x2="300" y2="320"
                          stroke="#b5a089"
                          strokeWidth="1"
                          opacity="0.3"/>
                  </svg>
                </div>

                <form className="letter-form" onSubmit={handleSubmit}>
                <div className="letter-corner"></div>
                <h3 className="form-inner-title" style={{fontFamily: 'Caveat, cursive, "Segoe Print", "Comic Sans MS"'}}>Расскажите о своем проекте</h3>

                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="name">ВАШЕ ИМЯ</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      placeholder="Например, Анна"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact">КОНТАКТ</label>
                    <input
                      type="text"
                      id="contact"
                      name="contact"
                      placeholder="Телефон или email"
                      value={formData.contact}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="date">ПРИМЕРНАЯ ДАТА</label>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group full-width">
                    <label htmlFor="description">РАССКАЖИТЕ О СВОИХ ИДЕЯХ</label>
                    <textarea
                      id="description"
                      name="description"
                      placeholder="Опишите концепцию, количество гостей, особые пожелания..."
                      value={formData.description}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="submit-button-wrapper">
                  <button type="submit" className="submit-button" style={{fontFamily: 'Caveat, cursive, "Segoe Print", "Comic Sans MS"'}}>
                    Отправить заявку
                  </button>
                </div>

                <p className="form-privacy-note">
                  Отправляя форму, вы соглашаетесь с обработкой персональных данных
                </p>
              </form>
              </div>
            </div>
          </div>

          <div className="form-right-section" >
            <div className="hand-stamp">
              <div className="stamp-outline"></div>
              <div className="stamp-content">
                <div className="stamp-title">
                  Бесплатная консультация!
                </div>

                <div className="stamp-subtitle"></div>

                <div className="stamp-list" style={{fontFamily: 'Caveat, cursive, "Segoe Print", "Comic Sans MS"', fontSize:'120%', color:'rgba(3, 20, 14, 1)'}}>
                  <div className="stamp-list-item" >
                    <div className="stamp-bullet"></div>
                    <span >Анализ потребностей</span>
                  </div>
                  <div className="stamp-list-item">
                    <div className="stamp-bullet"></div>
                    <span>Концепцию события</span>
                  </div>
                  <div className="stamp-list-item">
                    <div className="stamp-bullet"></div>
                    <span>Смету и бюджет</span>
                  </div>
                  <div className="stamp-list-item">
                    <div className="stamp-bullet"></div>
                    <span>План реализации</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={`success-modal ${showSuccess ? 'show' : ''}`} onClick={closeSuccess}>
        <div className="success-content" onClick={(e) => e.stopPropagation()}>
          <div className="success-icon">🎉</div>
          <h3 className="success-title">Спасибо!</h3>
          <p className="success-text">
            Ваша заявка отправлена.<br /><br />
            Скоро мы свяжемся с вами!
          </p>
          <button className="success-button" onClick={closeSuccess}>Закрыть</button>
        </div>
      </div>
    </>
  );
}
