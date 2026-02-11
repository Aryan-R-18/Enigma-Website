import { useRef, useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export const Navbar = () => {
  const containerRef = useRef(null);
  const navRef = useRef(null);
  const filterRef = useRef(null);
  const textRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Projects', path: '/projects' },
    { label: 'Blogs', path: '/blogs' },
    { label: 'Team', path: '/team' }
  ];

  // Find active index based on current route
  const getActiveIndex = () => {
    const index = navItems.findIndex(item => item.path === location.pathname);
    return index >= 0 ? index : 0;
  };

  const [activeIndex, setActiveIndex] = useState(getActiveIndex());

  // Update active index when route changes
  useEffect(() => {
    setActiveIndex(getActiveIndex());
  }, [location.pathname]);

  const noise = (n = 1) => n / 2 - Math.random() * n;

  const getXY = (distance, pointIndex, totalPoints) => {
    const angle = ((360 + noise(8)) / totalPoints) * pointIndex * (Math.PI / 180);
    return [distance * Math.cos(angle), distance * Math.sin(angle)];
  };

  const createParticle = (i, t, d, r, colors) => {
    let rotate = noise(r / 10);
    return {
      start: getXY(d[0], 15 - i, 15),
      end: getXY(d[1] + noise(7), 15 - i, 15),
      time: t,
      scale: 1 + noise(0.2),
      color: colors[Math.floor(Math.random() * colors.length)],
      rotate: rotate > 0 ? (rotate + r / 20) * 10 : (rotate - r / 20) * 10
    };
  };

  const makeParticles = element => {
    const d = [90, 10];
    const r = 100;
    const animationTime = 600;
    const timeVariance = 300;
    const particleCount = 15;
    const colors = ['#FFD700', '#FFA500', '#FFFF00', '#FFD700']; // Golden colors
    const bubbleTime = animationTime * 2 + timeVariance;

    element.style.setProperty('--time', `${bubbleTime}ms`);

    for (let i = 0; i < particleCount; i++) {
      const t = animationTime * 2 + noise(timeVariance * 2);
      const p = createParticle(i, t, d, r, colors);

      element.classList.remove('active');

      setTimeout(() => {
        const particle = document.createElement('span');
        const point = document.createElement('span');

        particle.classList.add('particle');
        particle.style.setProperty('--start-x', `${p.start[0]}px`);
        particle.style.setProperty('--start-y', `${p.start[1]}px`);
        particle.style.setProperty('--end-x', `${p.end[0]}px`);
        particle.style.setProperty('--end-y', `${p.end[1]}px`);
        particle.style.setProperty('--time', `${p.time}ms`);
        particle.style.setProperty('--scale', `${p.scale}`);
        particle.style.setProperty('--particle-color', p.color);
        particle.style.setProperty('--rotate', `${p.rotate}deg`);

        point.classList.add('point');
        particle.appendChild(point);
        element.appendChild(particle);

        requestAnimationFrame(() => {
          element.classList.add('active');
        });

        setTimeout(() => {
          try {
            element.removeChild(particle);
          } catch {
            // do nothing
          }
        }, t);
      }, 30);
    }
  };

  const updateEffectPosition = element => {
    if (!containerRef.current || !filterRef.current || !textRef.current) return;

    const containerRect = containerRef.current.getBoundingClientRect();
    const pos = element.getBoundingClientRect();

    const styles = {
      left: `${pos.x - containerRect.x}px`,
      top: `${pos.y - containerRect.y}px`,
      width: `${pos.width}px`,
      height: `${pos.height}px`
    };

    Object.assign(filterRef.current.style, styles);
    Object.assign(textRef.current.style, styles);
    textRef.current.innerText = element.innerText;
  };

  const handleClick = (e, index, path) => {
    e.preventDefault();
    const liEl = e.currentTarget;

    if (activeIndex === index) return;

    setActiveIndex(index);
    updateEffectPosition(liEl);

    // Clear existing particles
    if (filterRef.current) {
      const particles = filterRef.current.querySelectorAll('.particle');
      particles.forEach(p => filterRef.current.removeChild(p));
    }

    // Animate text
    if (textRef.current) {
      textRef.current.classList.remove('active');
      void textRef.current.offsetWidth;
      textRef.current.classList.add('active');
    }

    // Create particles
    if (filterRef.current) {
      makeParticles(filterRef.current);
    }

    // Navigate after particle animation starts
    setTimeout(() => {
      navigate(path);
    }, 100);
  };

  useEffect(() => {
    if (!navRef.current || !containerRef.current) return;

    const activeLi = navRef.current.querySelectorAll('li')[activeIndex];
    if (activeLi) {
      updateEffectPosition(activeLi);
      textRef.current?.classList.add('active');
    }

    const resizeObserver = new ResizeObserver(() => {
      const currentActiveLi = navRef.current?.querySelectorAll('li')[activeIndex];
      if (currentActiveLi) {
        updateEffectPosition(currentActiveLi);
      }
    });

    resizeObserver.observe(containerRef.current);
    return () => resizeObserver.disconnect();
  }, [activeIndex]);

  return (
    <>
      <style>{`
        :root {
          --linear-ease: linear(0, 0.068, 0.19 2.7%, 0.804 8.1%, 1.037, 1.199 13.2%, 1.245, 1.27 15.8%, 1.274, 1.272 17.4%, 1.249 19.1%, 0.996 28%, 0.949, 0.928 33.3%, 0.926, 0.933 36.8%, 1.001 45.6%, 1.013, 1.019 50.8%, 1.018 54.4%, 1 63.1%, 0.995 68%, 1.001 85%, 1);
        }

        .gooey-nav-wrapper {
          position: fixed;
          top: 1.25rem;
          left: 50%;
          transform: translateX(-50%);
          z-index: 50;
        }

        .effect {
          position: absolute;
          opacity: 1;
          pointer-events: none;
          display: grid;
          place-items: center;
          z-index: 1;
        }

        .effect.text {
          color: white;
          transition: color 0.3s ease;
          font-weight: 700;
          text-transform: uppercase;
          font-size: 0.8rem;
          letter-spacing: 0.1em;
        }

        .effect.text.active {
          color: #FFD700;
          text-shadow: 0 0 15px rgba(255, 215, 0, 0.6);
        }

        .effect.filter {
          filter: blur(7px) contrast(100) blur(0);
          mix-blend-mode: lighten;
        }

        .effect.filter::before {
          content: "";
          position: absolute;
          inset: -0.5px; /* Reduced from -75px to fit text better */
          z-index: -2;
          background: black;
        }

        .effect.filter::after {
          content: "";
          position: absolute;
          inset: 0;
          background: #FFD700;
          transform: scale(0);
          opacity: 0;
          z-index: -1;
          border-radius: 9999px;
          display: none; /* Hide only the pill background, keep particles */
        }

        .effect.active::after {
          animation: none; /* Disable pill animation */
        }

        @keyframes pill {
          to {
            transform: scale(1);
            opacity: 1;
          }
        }

        .particle,
        .point {
          display: block;
          opacity: 0;
          width: 20px;
          height: 20px;
          border-radius: 9999px;
          transform-origin: center;
        }

        .particle {
          --time: 5s;
          position: absolute;
          top: calc(50% - 8px);
          left: calc(50% - 8px);
          animation: particle calc(var(--time)) ease 1 -350ms;
        }

        .point {
          background: var(--particle-color);
          opacity: 1;
          animation: point calc(var(--time)) ease 1 -350ms;
          box-shadow: 0 0 10px var(--particle-color);
        }

        @keyframes particle {
          0% {
            transform: rotate(0deg) translate(calc(var(--start-x)), calc(var(--start-y)));
            opacity: 1;
            animation-timing-function: cubic-bezier(0.55, 0, 1, 0.45);
          }
          70% {
            transform: rotate(calc(var(--rotate) * 0.5)) translate(calc(var(--end-x) * 1.2), calc(var(--end-y) * 1.2));
            opacity: 1;
            animation-timing-function: ease;
          }
          85% {
            transform: rotate(calc(var(--rotate) * 0.66)) translate(calc(var(--end-x)), calc(var(--end-y)));
            opacity: 1;
          }
          100% {
            transform: rotate(calc(var(--rotate) * 1.2)) translate(calc(var(--end-x) * 0.5), calc(var(--end-y) * 0.5));
            opacity: 0;
          }
        }

        @keyframes point {
          0% {
            transform: scale(0);
            opacity: 0;
            animation-timing-function: cubic-bezier(0.55, 0, 1, 0.45);
          }
          25% {
            transform: scale(calc(var(--scale) * 0.25));
          }
          38% {
            opacity: 1;
          }
          65% {
            transform: scale(var(--scale));
            opacity: 1;
            animation-timing-function: ease;
          }
          85% {
            transform: scale(var(--scale));
            opacity: 1;
          }
          100% {
            transform: scale(0);
            opacity: 0;
          }
        }

        .nav-item {
          position: relative;
          cursor: pointer;
          transition: all 0.3s ease;
          color: #888;
          text-shadow: 0 1px 1px hsl(205deg 30% 10% / 0.2);
        }

        .nav-item.active {
          color: #FFD700;
          text-shadow: 0 0 15px rgba(255, 215, 0, 0.6);
        }

        .nav-link {
          outline: none;
          padding: 0.6em 1em;
          display: inline-block;
          text-decoration: none;
          color: inherit;
          font-weight: 700;
          text-transform: uppercase;
          font-size: 0.8rem;
          letter-spacing: 0.1em;
        }
      `}</style>

      <div className="gooey-nav-wrapper">
        <div className="relative" ref={containerRef}>
          <nav className="flex relative" style={{ transform: 'translate3d(0,0,0.01px)' }}>
            <ul
              ref={navRef}
              className="flex gap-8 list-none p-0 px-4 m-0 relative z-[3]"
            >
              {navItems.map((item, index) => (
                <li
                  key={index}
                  className={`nav-item rounded-full ${activeIndex === index ? 'active' : ''}`}
                >
                  <a
                    onClick={e => handleClick(e, index, item.path)}
                    href={item.path}
                    className="nav-link"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <span className="effect filter" ref={filterRef} />
          <span className="effect text" ref={textRef} />
        </div>
      </div>
    </>
  );
};
