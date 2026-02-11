export const GooeyNavStyles = () => (
  <style>{`
    .gooey-nav-container {
      position: relative;
      background: transparent;
      border-radius: 99px;
      padding: 5px;
    }
    
    .gooey-nav-container nav ul {
      display: flex;
      gap: 2em;
      list-style: none;
      padding: 0 1em;
      margin: 0;
      position: relative;
      z-index: 3;
    }
    
    .gooey-nav-container nav ul li {
      position: relative;
    }
    
    .gooey-nav-container nav ul li a {
      display: inline-block;
      padding: 0.6em 1em;
      text-decoration: none;
      color: #888;
      font-weight: 700;
      text-transform: uppercase;
      font-size: 0.8rem;
      letter-spacing: 0.1em;
      transition: color 0.3s;
    }
    
    .gooey-nav-container nav ul li.active a {
      color: #FFD700;
      text-shadow: 0 0 15px rgba(255, 215, 0, 0.6);
    }
    
    .gooey-nav-container .effect {
      position: absolute;
      left: 0; 
      top: 0; 
      width: 0; 
      height: 0;
      pointer-events: none;
      z-index: 1;
    }
    
    .gooey-nav-container .effect.filter {
      filter: blur(7px) contrast(100);
    }
    
    .gooey-nav-container .effect.filter::after {
      content: '';
      position: absolute;
      inset: 0;
      background: #E0E0E0;
      transform: scale(0);
      border-radius: 100vw;
      transition: transform 0.6s ease, opacity 0.6s ease;
      opacity: 0;
    }
    
    .gooey-nav-container .effect.active::after {
      animation: pill 0.6s ease both;
    }
    
    @keyframes pill {
      0% { transform: scale(0); opacity: 0; }
      20% { transform: scale(0.5); opacity: 1; }
      50% { transform: scale(1.1); opacity: 1; }
      80% { transform: scale(1); opacity: 0.8; }
      100% { transform: scale(1); opacity: 0; }
    }
  `}</style>
);
