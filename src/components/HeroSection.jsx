// import React, { useState, useEffect } from 'react';
// import { ChevronLeft, ChevronRight } from 'lucide-react';

// const HeroSection = ({ id }) => {
//   const [currentSlide, setCurrentSlide] = useState(0);

// const slides = [
//   {
//     image: "https://static.vecteezy.com/system/resources/previews/021/868/983/large_2x/container-ship-on-ocean-business-logistic-import-export-transport-front-view-in-sunset-generative-ai-free-photo.JPG",
//     title: "Global Import & Export Services",
//     description: "Reliable international shipping and logistics solutions for businesses worldwide"
//   },
//   {
//     image: "https://5.imimg.com/data5/AN/BX/MY-29089558/organic-seasoning-spices-to-kuwait.jpg",
//     title: "Premium Organic Spices",
//     description: "Exporting high-quality organic spices sourced from India's finest farms"
//   },
//   {
//     image: "https://img.freepik.com/premium-photo/colorful-assortment-fresh-vegetables-neatly-organized_230068-7688.jpg",
//     title: "Fresh Agricultural Produce",
//     description: "Exporting fresh vegetables and farm produce to global markets"
//   }
// ];

//   const nextSlide = () => {
//     setCurrentSlide((prev) => (prev + 1) % slides.length);
//   };

//   const prevSlide = () => {
//     setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
//   };

//   useEffect(() => {
//     const interval = setInterval(nextSlide, 5000);
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <section id={id} className="hero-section">
//       <div className="carousel-container">
//         {slides.map((slide, index) => (
//           <div
//             key={index}
//             className={`carousel-slide ${index === currentSlide ? 'active' : ''}`}
//             style={{ backgroundImage: `url(${slide.image})` }}
//           >
//             <div className="slide-overlay">
//               <div className="slide-content">
//                 <h2>{slide.title}</h2>
//                 <p>{slide.description}</p>
//               </div>
//             </div>
//           </div>
//         ))}
        
//         <button className="carousel-btn prev" onClick={prevSlide}>
//           <ChevronLeft size={24} />
//         </button>
//         <button className="carousel-btn next" onClick={nextSlide}>
//           <ChevronRight size={24} />
//         </button>
        
//         <div className="carousel-dots">
//           {slides.map((_, index) => (
//             <button
//               key={index}
//               className={`dot ${index === currentSlide ? 'active' : ''}`}
//               onClick={() => setCurrentSlide(index)}
//             />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default HeroSection;


import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight, Globe } from 'lucide-react';

const HeroSection = ({ id }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: "https://static.vecteezy.com/system/resources/previews/021/868/983/large_2x/container-ship-on-ocean-business-logistic-import-export-transport-front-view-in-sunset-generative-ai-free-photo.JPG",
      title: "Global Import & Export Excellence",
      description: "Connecting markets worldwide with reliable shipping and logistics solutions"
    },
    {
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1974",
      title: "Premium Organic Spices Export",
      description: "Exporting high-quality organic spices from India's finest farms"
    },
    {
      image: "https://img.freepik.com/free-photo/heap-turmeric-haldi-red-chilli-mirchi-powder-ceramic-bowl-white-black-surface_466689-23280.jpg?size=626&ext=jpg",
      title: "Fresh Agricultural Produce",
      description: "World-class fresh vegetables and farm produce for global markets"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  const styles = {
    section: {
      position: 'relative',
      height: '100vh',
      minHeight: '700px',
      marginTop: '80px',
      overflow: 'hidden',
    },
    carouselContainer: {
      position: 'relative',
      width: '100%',
      height: '100%',
    },
    slide: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      opacity: 0,
      transform: 'scale(1.1)',
      transition: 'opacity 1s ease-in-out, transform 8s ease-in-out',
      filter: 'brightness(0.7)',
    },
    activeSlide: {
      opacity: 1,
      transform: 'scale(1)',
      filter: 'brightness(1)',
    },
    overlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'linear-gradient(135deg, rgba(26, 54, 93, 0.7) 0%, rgba(26, 32, 44, 0.5) 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
    },
    content: {
      maxWidth: '800px',
      textAlign: 'center',
      color: 'white',
      animation: 'fadeInUp 0.8s ease-out',
    },
    title: {
      fontSize: 'clamp(2.5rem, 5vw, 4rem)',
      fontWeight: '800',
      marginBottom: '1.5rem',
      fontFamily: "'Poppins', sans-serif",
      textShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
      lineHeight: 1.2,
      background: 'linear-gradient(135deg, #ffffff 0%, #cbd5e0 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
    },
    description: {
      fontSize: 'clamp(1.1rem, 2vw, 1.5rem)',
      marginBottom: '2.5rem',
      opacity: 0.9,
      maxWidth: '600px',
      marginLeft: 'auto',
      marginRight: 'auto',
      textShadow: '0 2px 4px rgba(0, 0, 0, 0.2)',
    },
    ctaContainer: {
      display: 'flex',
      gap: '1rem',
      justifyContent: 'center',
      flexWrap: 'wrap',
    },
    primaryButton: {
      background: 'linear-gradient(135deg, #3182ce 0%, #2c5282 100%)',
      color: 'white',
      border: 'none',
      padding: '1rem 2.5rem',
      fontSize: '1.1rem',
      fontWeight: '600',
      borderRadius: '50px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      transition: 'all 0.3s ease',
      boxShadow: '0 8px 25px rgba(49, 130, 206, 0.4)',
      fontFamily: "'Inter', sans-serif",
    },
    secondaryButton: {
      background: 'rgba(255, 255, 255, 0.15)',
      backdropFilter: 'blur(10px)',
      color: 'white',
      border: '2px solid rgba(255, 255, 255, 0.3)',
      padding: '1rem 2.5rem',
      fontSize: '1.1rem',
      fontWeight: '600',
      borderRadius: '50px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      transition: 'all 0.3s ease',
      fontFamily: "'Inter', sans-serif",
    },
    statsContainer: {
      position: 'absolute',
      bottom: '3rem',
      left: 0,
      right: 0,
      display: 'flex',
      justifyContent: 'center',
      gap: '3rem',
      flexWrap: 'wrap',
    },
    statItem: {
      textAlign: 'center',
      background: 'rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(10px)',
      padding: '1.5rem 2rem',
      borderRadius: '16px',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      minWidth: '180px',
      transition: 'all 0.3s ease',
    },
    statNumber: {
      fontSize: '2.5rem',
      fontWeight: '700',
      background: 'linear-gradient(135deg, #ffffff 0%, #63b3ed 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      fontFamily: "'Poppins', sans-serif'",
    },
    statLabel: {
      fontSize: '0.9rem',
      opacity: 0.8,
      marginTop: '0.5rem',
      textTransform: 'uppercase',
      letterSpacing: '1px',
    },
    carouselButton: {
      position: 'absolute',
      top: '50%',
      transform: 'translateY(-50%)',
      background: 'rgba(255, 255, 255, 0.15)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.3)',
      color: 'white',
      width: '56px',
      height: '56px',
      borderRadius: '50%',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'all 0.3s ease',
      zIndex: 2,
    },
    prevButton: {
      left: '2rem',
    },
    nextButton: {
      right: '2rem',
    },
    dotsContainer: {
      position: 'absolute',
      bottom: '1.5rem',
      left: 0,
      right: 0,
      display: 'flex',
      justifyContent: 'center',
      gap: '0.75rem',
      zIndex: 2,
    },
    dot: {
      width: '12px',
      height: '12px',
      borderRadius: '50%',
      border: '2px solid rgba(255, 255, 255, 0.5)',
      background: 'transparent',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      padding: 0,
    },
    activeDot: {
      background: 'white',
      borderColor: 'white',
      transform: 'scale(1.2)',
    },
  };

  return (
    <section id={id} style={styles.section}>
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @media (max-width: 768px) {
          .stats-container {
            bottom: 1rem !important;
            gap: 1rem !important;
          }
          .stat-item {
            padding: 1rem !important;
            min-width: 140px !important;
          }
          .carousel-btn {
            width: 48px !important;
            height: 48px !important;
          }
          .prev-btn { left: 1rem !important; }
          .next-btn { right: 1rem !important; }
        }
        @media (max-width: 480px) {
          .cta-container { flex-direction: column; align-items: center; }
          .stat-item { min-width: 120px !important; padding: 0.75rem !important; }
          .stat-number { font-size: 2rem !important; }
        }
      `}</style>

      <div style={styles.carouselContainer}>
        {slides.map((slide, index) => (
          <div
            key={index}
            style={{
              ...styles.slide,
              ...(index === currentSlide ? styles.activeSlide : {}),
              backgroundImage: `url(${slide.image})`,
            }}
          >
            <div style={styles.overlay}>
              <div style={styles.content}>
                <h2 style={styles.title}>{slide.title}</h2>
                <p style={styles.description}>{slide.description}</p>
                <div style={styles.ctaContainer}>
                  <button
                    style={styles.primaryButton}
                    onClick={() => window.location.hash = '#contact'}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-3px) scale(1.05)';
                      e.currentTarget.style.boxShadow = '0 12px 30px rgba(49, 130, 206, 0.5)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0) scale(1)';
                      e.currentTarget.style.boxShadow = '0 8px 25px rgba(49, 130, 206, 0.4)';
                    }}
                  >
                    Get Started <ArrowRight size={20} />
                  </button>
                  <button
                    style={styles.secondaryButton}
                    onClick={() => window.location.hash = '#products'}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.25)';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.5)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
                    }}
                  >
                    View Products <Globe size={20} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        <button
          className="carousel-btn prev-btn"
          onClick={prevSlide}
          style={{ ...styles.carouselButton, ...styles.prevButton }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.25)';
            e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
            e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
          }}
        >
          <ChevronLeft size={24} />
        </button>

        <button
          className="carousel-btn next-btn"
          onClick={nextSlide}
          style={{ ...styles.carouselButton, ...styles.nextButton }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.25)';
            e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
            e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
          }}
        >
          <ChevronRight size={24} />
        </button>

        <div style={styles.dotsContainer}>
          {slides.map((_, index) => (
            <button
              key={index}
              className="dot"
              onClick={() => setCurrentSlide(index)}
              style={{
                ...styles.dot,
                ...(index === currentSlide ? styles.activeDot : {}),
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.5)';
                e.currentTarget.style.transform = 'scale(1.1)';
              }}
              onMouseLeave={(e) => {
                if (index !== currentSlide) {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.transform = 'scale(1)';
                }
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;