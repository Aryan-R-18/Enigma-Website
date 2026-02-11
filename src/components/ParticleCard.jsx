import { useRef } from 'react';

export const ParticleCard = ({ title, description, Icon }) => {
  const cardRef = useRef(null);
  const isHovered = useRef(false);
  const particlesRef = useRef([]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    cardRef.current.style.setProperty('--glow-x', `${x}px`);
    cardRef.current.style.setProperty('--glow-y', `${y}px`);
    cardRef.current.style.setProperty('--glow-intensity', '1');

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;
    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  };

  const handleMouseLeave = () => {
    isHovered.current = false;
    if (cardRef.current) {
      cardRef.current.style.setProperty('--glow-intensity', '0');
      cardRef.current.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    }
    particlesRef.current.forEach(p => p.remove());
    particlesRef.current = [];
  };

  const handleMouseEnter = () => {
    isHovered.current = true;
    spawnParticles();
  };

  const spawnParticles = () => {
    if (!isHovered.current || !cardRef.current) return;

    if (particlesRef.current.length < 8) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      const rect = cardRef.current.getBoundingClientRect();
      const startX = Math.random() * rect.width;
      const startY = Math.random() * rect.height;
      particle.style.left = `${startX}px`;
      particle.style.top = `${startY}px`;
      cardRef.current.appendChild(particle);
      particlesRef.current.push(particle);

      const animation = particle.animate([
        { transform: 'scale(0) translate(0, 0)', opacity: 0 },
        { transform: 'scale(1) translate(0, 0)', opacity: 1, offset: 0.2 },
        { 
          transform: `scale(0) translate(${(Math.random() - 0.5) * 100}px, ${(Math.random() - 0.5) * 100}px)`, 
          opacity: 0 
        }
      ], {
        duration: 2000 + Math.random() * 1000,
        easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
      });

      animation.onfinish = () => {
        particle.remove();
        particlesRef.current = particlesRef.current.filter(p => p !== particle);
      };
    }

    if (isHovered.current) {
      requestAnimationFrame(() => setTimeout(spawnParticles, 200));
    }
  };

  return (
    <div
      ref={cardRef}
      className="magic-bento-card group"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="magic-bento-card__header">
        <div className="magic-bento-card__label">
          <Icon className="w-6 h-6 text-gray-400" />
        </div>
      </div>
      <div className="magic-bento-card__content">
        <h2 className="magic-bento-card__title">{title}</h2>
        <p className="magic-bento-card__description">{description}</p>
      </div>
    </div>
  );
};
