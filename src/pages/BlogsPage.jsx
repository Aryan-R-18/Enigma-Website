import { useRef, useEffect } from 'react';
import { Footer } from '../components/Footer';
import { BookOpen, Calendar, User, ArrowRight, Clock } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const BlogsPage = () => {
  const headerRef = useRef(null);
  const cardsRef = useRef([]);

  const blogPosts = [
    {
      id: 1,
      title: "Getting Started with React and GSAP Animations",
      excerpt: "Learn how to create stunning animations in React using GSAP library. From basic tweens to complex timelines.",
      author: "John Doe",
      date: "Feb 8, 2026",
      readTime: "5 min read",
      category: "Web Development",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80"
    },
    {
      id: 2,
      title: "Mastering Competitive Programming",
      excerpt: "Tips and tricks to excel in competitive programming contests. Learn algorithmic thinking and problem-solving strategies.",
      author: "Jane Smith",
      date: "Feb 5, 2026",
      readTime: "8 min read",
      category: "Competitive Programming",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80"
    },
    {
      id: 3,
      title: "AI/ML: The Future of Technology",
      excerpt: "Explore the latest trends in artificial intelligence and machine learning. From neural networks to deep learning.",
      author: "Alex Johnson",
      date: "Feb 3, 2026",
      readTime: "10 min read",
      category: "AI/ML",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80"
    },
    {
      id: 4,
      title: "Building Scalable Mobile Apps",
      excerpt: "Best practices for developing mobile applications that scale. Learn about architecture patterns and performance optimization.",
      author: "Sarah Williams",
      date: "Jan 30, 2026",
      readTime: "7 min read",
      category: "App Development",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80"
    },
    {
      id: 5,
      title: "UI/UX Design Principles",
      excerpt: "Master the art of creating beautiful and intuitive user interfaces. Learn design thinking and user-centered design.",
      author: "Mike Brown",
      date: "Jan 28, 2026",
      readTime: "6 min read",
      category: "UI/UX",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80"
    },
    {
      id: 6,
      title: "Cybersecurity Best Practices",
      excerpt: "Protect your applications from common security threats. Learn about encryption, authentication, and secure coding.",
      author: "Emily Davis",
      date: "Jan 25, 2026",
      readTime: "9 min read",
      category: "Cyber Security",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80"
    }
  ];

  useEffect(() => {
    // Header animation
    gsap.fromTo(
      headerRef.current,
      { 
        opacity: 0, 
        y: -50 
      },
      { 
        opacity: 1, 
        y: 0, 
        duration: 1,
        ease: "power3.out"
      }
    );

    // Cards stagger animation
    cardsRef.current.forEach((card, index) => {
      if (card) {
        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 100,
            rotateX: -15,
            scale: 0.9
          },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            scale: 1,
            duration: 0.8,
            delay: index * 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              end: "top 20%",
              toggleActions: "play none none reverse"
            }
          }
        );

        // Hover animation
        card.addEventListener('mouseenter', () => {
          gsap.to(card, {
            y: -10,
            scale: 1.02,
            duration: 0.3,
            ease: "power2.out"
          });
        });

        card.addEventListener('mouseleave', () => {
          gsap.to(card, {
            y: 0,
            scale: 1,
            duration: 0.3,
            ease: "power2.out"
          });
        });
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <>
      <div className="min-h-screen bg-neutral-950 pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div ref={headerRef} className="text-center mb-20">
            <h1 className="text-6xl md:text-7xl font-black text-white mb-6 metal-font">
              BLOGS
            </h1>
            <div className="h-px w-32 bg-gradient-to-r from-transparent via-yellow-600 to-transparent mx-auto mb-8" />
            <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
              Insights, tutorials, and stories from the ENIGMA community
            </p>
          </div>

          {/* Blog Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <div
                key={post.id}
                ref={el => cardsRef.current[index] = el}
                className="blog-card group relative bg-neutral-900 rounded-2xl overflow-hidden border border-neutral-800 hover:border-yellow-600 transition-colors duration-300 cursor-pointer"
                style={{ perspective: '1000px' }}
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 to-transparent opacity-60" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-yellow-600 text-black text-xs font-bold rounded-full">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-yellow-500 transition-colors duration-300">
                    {post.title}
                  </h3>
                  <p className="text-neutral-400 text-sm mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>

                  {/* Meta Info */}
                  <div className="flex items-center gap-4 text-xs text-neutral-500 mb-4">
                    <div className="flex items-center gap-1">
                      <User className="w-3 h-3" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  {/* Read More */}
                  <div className="flex items-center gap-2 text-yellow-500 font-semibold text-sm group-hover:gap-4 transition-all duration-300">
                    <span>Read More</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>

                {/* Glow Effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="absolute inset-0 bg-gradient-to-br from-yellow-600/10 via-transparent to-transparent" />
                </div>
              </div>
            ))}
          </div>

          {/* Load More Button */}
          <div className="text-center mt-16">
            <button className="px-8 py-4 bg-yellow-600 text-black font-bold rounded-full hover:bg-yellow-500 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-yellow-600/50">
              Load More Articles
            </button>
          </div>
        </div>
      </div>
      <Footer />

      <style>{`
        .blog-card {
          transform-style: preserve-3d;
        }

        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </>
  );
};
