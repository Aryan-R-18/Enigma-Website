export const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Metal+Mania&display=swap');
    
    :root {
      --glow-color: 220, 220, 220;
      --border-color: rgba(255, 255, 255, 0.1);
      --card-bg: transparent;
      --color-1: #e0e0e0;
      --color-2: #c0c0c0;
      --color-3: #a9a9a9;
      --color-4: #ffffff;
    }
    
    .metal-font { 
      font-family: 'Metal Mania', cursive; 
    }
    
    /* Puzzle Grid Layout */
    .bento-section {
      padding: 4rem 1rem;
      max-width: 80em;
      margin: 0 auto;
    }
    
    .card-grid {
      display: grid;
      gap: 1.5rem;
      grid-template-columns: 1fr;
    }
    
    @media (min-width: 768px) {
      .card-grid { 
        grid-template-columns: repeat(2, 1fr); 
      }
    }
    
    @media (min-width: 1024px) {
      .card-grid { 
        grid-template-columns: repeat(4, 1fr); 
        grid-auto-rows: 280px;
      }
      
      .magic-bento-card-wrapper:nth-child(1) { grid-column: span 2; }
      .magic-bento-card-wrapper:nth-child(2) { grid-column: span 1; }
      .magic-bento-card-wrapper:nth-child(3) { grid-column: span 1; grid-row: span 2; }
      .magic-bento-card-wrapper:nth-child(4) { grid-column: span 1; }
      .magic-bento-card-wrapper:nth-child(5) { grid-column: span 2; }
      .magic-bento-card-wrapper:nth-child(6) { grid-column: span 2; }
      .magic-bento-card-wrapper:nth-child(7) { grid-column: span 2; }
    }
    
    /* Magic Bento Card Styles */
    .magic-bento-card {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      position: relative;
      width: 100%;
      height: 100%;
      min-height: 240px;
      padding: 1.5em;
      border-radius: 20px;
      border: 1px solid var(--border-color);
      background: var(--card-bg);
      font-weight: 300;
      overflow: hidden;
      transition: all 0.3s ease;
      will-change: transform;
      --glow-x: 50%;
      --glow-y: 50%;
      --glow-intensity: 0;
      --glow-radius: 400px;
    }
    
    .magic-bento-card:hover {
      box-shadow: 0 8px 25px rgba(0, 0, 0, 0.5);
    }
    
    .magic-bento-card__header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 1rem;
      position: relative;
      z-index: 2;
    }
    
    .magic-bento-card__label {
      font-size: 14px;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #71717a;
    }
    
    .magic-bento-card__content {
      display: flex;
      flex-direction: column;
      position: relative;
      z-index: 2;
    }
    
    .magic-bento-card__title {
      font-weight: 700;
      font-size: 1.5rem;
      margin: 0 0 0.5em;
      color: #e5e5e5;
      transition: color 0.3s ease;
    }
    
    .magic-bento-card:hover .magic-bento-card__title {
      color: #4ade80;
    }
    
    .magic-bento-card__description {
      font-size: 0.95rem;
      line-height: 1.5;
      color: #a1a1aa;
      transition: color 0.3s ease;
    }
    
    .magic-bento-card:hover .magic-bento-card__description {
      color: #ffffff;
    }
    
    .magic-bento-card::after {
      content: '';
      position: absolute;
      inset: 0;
      padding: 1px;
      background: radial-gradient(
        var(--glow-radius) circle at var(--glow-x) var(--glow-y),
        rgba(220, 220, 220, calc(var(--glow-intensity) * 1)) 0%,
        rgba(220, 220, 220, calc(var(--glow-intensity) * 0.4)) 30%,
        transparent 60%
      );
      border-radius: inherit;
      -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
      -webkit-mask-composite: xor;
      mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
      mask-composite: exclude;
      pointer-events: none;
      opacity: 0.5;
      transition: opacity 0.3s ease;
      z-index: 1;
    }
    
    .magic-bento-card:hover::after {
      opacity: 1;
    }
    
    .magic-bento-card::before {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(
        600px circle at var(--glow-x) var(--glow-y),
        rgba(255, 255, 255, 0.03),
        transparent 60%
      );
      opacity: 0;
      transition: opacity 0.3s;
      z-index: 0;
    }
    
    .magic-bento-card:hover::before { 
      opacity: 1; 
    }
    
    .particle {
      position: absolute;
      width: 4px;
      height: 4px;
      border-radius: 50%;
      background: rgba(220, 220, 220, 1);
      box-shadow: 0 0 6px rgba(220, 220, 220, 0.6);
      pointer-events: none;
      z-index: 100;
      opacity: 0;
    }
  `}</style>
);
