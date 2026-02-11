export const ShinyText = ({ 
  text, 
  speed = 2, 
  className = '', 
  color = '#b5b5b5', 
  shineColor = '#ffffff', 
  delay = 0 
}) => {
  return (
    <span 
      className={className}
      style={{
        backgroundImage: `linear-gradient(120deg, ${color} 0%, ${color} 40%, ${shineColor} 50%, ${color} 60%, ${color} 100%)`,
        backgroundSize: '200% auto',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        animation: `shine ${speed}s linear infinite`,
        animationDelay: `${delay}s`
      }}
    >
      <style>{`
        @keyframes shine { 
          0% { background-position: 200% center; } 
          100% { background-position: -200% center; } 
        }
      `}</style>
      {text}
    </span>
  );
};
