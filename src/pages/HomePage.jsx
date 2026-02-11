import { DotPattern } from '../components/DotPattern';
import { ShinyText } from '../components/ShinyText';
import { ParticleCard } from '../components/ParticleCard';
import { Footer } from '../components/Footer';
import { Layout, Trophy, Brain, Smartphone, Palette, Gamepad2, Shield } from 'lucide-react';

const DomainsSection = () => {
  const domains = [
    { 
      title: "Web Development", 
      desc: "We are a team of highly skilled developers who are passionate about creating exceptional websites and web applications.", 
      Icon: Layout 
    },
    { 
      title: "Competitive Programming", 
      desc: "We train together to take our programming skills to the next level with our competitive programming domain.", 
      Icon: Trophy 
    },
    { 
      title: "AI/ML", 
      desc: "We are passionate students who are dedicated to exploring the latest AI/ML technologies and techniques, from developing custom AI models to creating intelligent chatbots.", 
      Icon: Brain 
    },
    { 
      title: "App Development", 
      desc: "Our team of talented developers specializes in creating apps for Android and iOS platforms, using the latest technologies and techniques, from developing user-friendly interfaces to building secure and scalable back-end systems.", 
      Icon: Smartphone 
    },
    { 
      title: "UI/UX", 
      desc: "Explore the world of user interface and user experience design. Gain hands-on experience in UI/UX, from designing user-friendly interfaces to creating engaging user experiences.", 
      Icon: Palette 
    },
    { 
      title: "Game Development", 
      desc: "We are dedicated to exploring the latest game development technologies and techniques. Here at Enigma, we create compelling game mechanics and build immersive game worlds.", 
      Icon: Gamepad2 
    },
    { 
      title: "Cyber Security", 
      desc: "Our community of like-minded peers supports each other's growth and development in the Cyber Security domain, by implementing secure systems to conducting ethical hacking exercies.", 
      Icon: Shield 
    }
  ];

  return (
    <div className="bg-black min-h-screen relative z-10">
      <div className="bento-section">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-[0.2em] mb-6 text-white bg-clip-text">
            What We Do
          </h2>
          <div className="h-0.5 w-32 mx-auto bg-gradient-to-r from-transparent via-gray-500 to-transparent mb-6"></div>
          <p className="text-neutral-500 max-w-2xl mx-auto font-light tracking-wide">
            Our domains of expertise.
          </p>
        </div>
        <div className="card-grid">
          {domains.map((domain, index) => (
            <div key={index} className="magic-bento-card-wrapper">
              <ParticleCard 
                title={domain.title} 
                description={domain.desc} 
                Icon={domain.Icon} 
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const HomePage = () => {
  return (
    <>
      {/* Hero Section */}
      <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
        <DotPattern 
          className="z-0"
          baseColor="#404040" 
          glowColor="#8fce00" 
          glowIntensity={1.2}
        />
        <div className="z-10 text-center px-4 relative">
          <h1 
            className="relative text-7xl md:text-9xl lg:text-[12rem] mb-6 select-none leading-none" 
            style={{ fontFamily: '"Metal Mania", cursive' }}
          >
            <span className="relative bg-clip-text text-transparent bg-gradient-to-r from-[#9cda0d] via-[#fff] via-50% to-[#9cda0d] drop-shadow-[0_5px_15px_rgba(0,0,0,0.8)]">
              ENIGMA
            </span>
          </h1>
          <div className="h-px w-32 bg-gradient-to-r from-transparent via-yellow-600 to-transparent mx-auto mb-8 opacity-50" />
          <ShinyText 
            text="The official web and coding cell of VSSUT Burla" 
            speed={3} 
            color="#71717a" 
            shineColor="#ffffff" 
            className="text-xl md:text-2xl font-light tracking-widest uppercase metal-font block"
          />
        </div>
      </div>

      {/* Domains Section */}
      <DomainsSection />

      {/* Footer */}
      <Footer />
    </>
  );
};
