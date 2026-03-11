import React, { useRef, useEffect } from 'react';

const MatrixBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const columns = Math.floor(width / 20);
    const drops = Array(columns).fill(1);
    const chars = '01XYZABCDEF{}[]()<>/?!@#$%^&*_=+;:.,-';

    // Функция получения текущего цвета матрицы из CSS переменных
    const getMatrixColor = () => {
      const isLight = document.body.classList.contains('light-theme');
      return isLight ? '#24292f' : '#0f0'; // Черный для светлой, Зеленый для темной
    };

    let currentColor = getMatrixColor();
    
    // Слушатель изменения темы (через MutationObserver или просто проверку в цикле)
    // Для простоты будем проверять класс в каждом кадре отрисовки, это недорого
    const observer = new MutationObserver(() => {
      currentColor = getMatrixColor();
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });

    const draw = () => {
      // Полупрозрачный фон для шлейфа (цвет зависит от темы)
      const bgFade = document.body.classList.contains('light-theme') 
        ? 'rgba(240, 246, 252, 0.05)' 
        : 'rgba(13, 17, 23, 0.05)';
      
      ctx.fillStyle = bgFade;
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = currentColor;
      ctx.font = '15px Fira Code';

      for (let i = 0; i < drops.length; i++) {
        const text = chars.charAt(Math.floor(Math.random() * chars.length));
        ctx.fillText(text, i * 20, drops[i] * 20);

        if (drops[i] * 20 > height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 35);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      clearInterval(interval);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
        zIndex: -1, opacity: 0.15, pointerEvents: 'none',
      }}
    />
  );
};

export default MatrixBackground;