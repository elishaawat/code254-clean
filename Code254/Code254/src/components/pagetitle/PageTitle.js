import React, { useEffect } from 'react';
import Bg from '../../images/shapes/bg_pattern_4.svg';

const PageTitle = ({ pageTitle, pagesub }) => {

  useEffect(() => {
    // Create 10 floating circles dynamically
    const area = document.querySelector('.area');
    for (let i = 0; i < 10; i++) {
      const li = document.createElement('li');
      li.style.position = 'absolute';
      li.style.display = 'block';
      li.style.listStyle = 'none';
      li.style.background = 'rgba(104, 70, 255, 0.2)';
      li.style.bottom = '-150px';
      li.style.width = `${Math.floor(Math.random() * 130) + 20}px`;
      li.style.height = li.style.width;
      li.style.left = `${Math.floor(Math.random() * 100)}%`;
      li.style.animation = `floatAnim ${Math.floor(Math.random() * 20) + 10}s linear infinite`;
      area.appendChild(li);
    }
  }, []);

  return (
    <section 
      className="page_banner_section text-center" 
      style={{ 
        position: 'relative',
        padding: '80px 0',
        overflow: 'hidden',
        backgroundImage: `url(${Bg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="area" style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        top: 0,
        left: 0,
        zIndex: 1,
        background: 'linear-gradient(to left, #8f94fb, #4e54c8)',
      }}></div>

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div 
          className="heading_focus_text text-yellow fw-bold" 
          style={{ fontSize: '1.2rem', marginBottom: '10px' }}
        >
          <span 
            className="badge bg-primary ms-2" 
            style={{ fontSize: '0.8rem' }}
          >
            {pagesub}
          </span>
        </div>
        <h1 
          className="page_title mb-0 text-white" 
          style={{ fontSize: '3rem', fontFamily: "'Comic Neue', cursive" }}
        >
          {pageTitle} 
        </h1>
      </div>

      <style>{`
        @keyframes floatAnim {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; border-radius: 0; }
          100% { transform: translateY(-1000px) rotate(720deg); opacity: 0; border-radius: 50%; }
        }
      `}</style>
    </section>
  );
}

export default PageTitle;
