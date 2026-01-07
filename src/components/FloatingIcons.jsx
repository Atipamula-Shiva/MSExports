// import React, { useState, useEffect } from 'react';
// import { MessageCircle, ArrowUp } from 'lucide-react';

// const FloatingIcons = () => {
//   const [showScrollTop, setShowScrollTop] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       setShowScrollTop(window.scrollY > 300);
//     };

//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   const scrollToTop = () => {
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   const whatsappNumber = "+1234567890";
//   const whatsappMessage = "Hello! I'm interested in your import/export services.";
//   const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

//   return (
//     <div className="floating-icons">
//       {/* WhatsApp Icon */}
//       <a
//         href={whatsappUrl}
//         target="_blank"
//         rel="noopener noreferrer"
//         className="whatsapp-icon"
//         aria-label="Contact on WhatsApp"
//       >
//         <MessageCircle size={28} />
//       </a>

//       {/* Scroll to Top Icon */}
//       {showScrollTop && (
//         <button
//           onClick={scrollToTop}
//           className="scroll-top-btn"
//           aria-label="Scroll to top"
//         >
//           <ArrowUp size={24} />
//         </button>
//       )}
//     </div>
//   );
// };

// export default FloatingIcons;

import React, { useState, useEffect } from 'react';
import { MessageCircle, ArrowUp, Phone, Mail } from 'lucide-react';

const FloatingIcons = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showContactOptions, setShowContactOptions] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const contactOptions = [
    { icon: <Phone size={20} />, label: 'Call', action: 'tel:+919876543210', color: '#3182ce' },
    { icon: <MessageCircle size={20} />, label: 'WhatsApp', action: 'https://wa.me/919876543210', color: '#25D366' },
    { icon: <Mail size={20} />, label: 'Email', action: 'mailto:info@msexports.com', color: '#718096' },
  ];

  const styles = {
    container: {
      position: 'fixed',
      bottom: '2rem',
      right: '2rem',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-end',
      gap: '1rem',
      zIndex: 9999,
    },
    mainButton: {
      background: 'linear-gradient(135deg, #3182ce 0%, #2c5282 100%)',
      color: 'white',
      width: '60px',
      height: '60px',
      borderRadius: '30px',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 10px 30px rgba(49, 130, 206, 0.4)',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      position: 'relative',
      zIndex: 2,
    },
    contactMenu: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-end',
      gap: '1rem',
      marginBottom: '1rem',
      transition: 'all 0.3s ease',
    },
    contactOption: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      background: 'white',
      padding: '0.75rem 1.5rem 0.75rem 1rem',
      borderRadius: '30px',
      textDecoration: 'none',
      color: '#2d3748',
      boxShadow: '0 8px 25px rgba(0, 0, 0, 0.15)',
      transform: 'translateX(20px)',
      opacity: 0,
      transition: 'all 0.3s ease',
      animation: 'slideInLeft 0.3s ease-out forwards',
    },
    optionIcon: {
      width: '36px',
      height: '36px',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      flexShrink: 0,
    },
    optionLabel: {
      fontSize: '0.9rem',
      fontWeight: '500',
      whiteSpace: 'nowrap',
    },
    scrollTopButton: {
      background: 'linear-gradient(135deg, #1a365d 0%, #2c5282 100%)',
      color: 'white',
      width: '50px',
      height: '50px',
      borderRadius: '25px',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 8px 25px rgba(26, 54, 93, 0.3)',
      transition: 'all 0.3s ease',
      opacity: showScrollTop ? 1 : 0,
      transform: showScrollTop ? 'scale(1)' : 'scale(0.5)',
      pointerEvents: showScrollTop ? 'auto' : 'none',
    },
    pulseEffect: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      borderRadius: '30px',
      border: '2px solid rgba(49, 130, 206, 0.4)',
      animation: 'pulse 2s infinite',
    },
    tooltip: {
      position: 'absolute',
      right: '70px',
      background: '#1a365d',
      color: 'white',
      padding: '0.5rem 1rem',
      borderRadius: '8px',
      fontSize: '0.875rem',
      whiteSpace: 'nowrap',
      opacity: 0,
      transform: 'translateX(-10px)',
      transition: 'all 0.3s ease',
      pointerEvents: 'none',
    },
  };

  return (
    <div style={styles.container}>
      <style>{`
        @keyframes slideInLeft {
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        @keyframes pulse {
          0% {
            transform: scale(1);
            opacity: 1;
          }
          100% {
            transform: scale(1.3);
            opacity: 0;
          }
        }
        .contact-option:nth-child(1) { animation-delay: 0.1s; }
        .contact-option:nth-child(2) { animation-delay: 0.2s; }
        .contact-option:nth-child(3) { animation-delay: 0.3s; }
        @media (max-width: 768px) {
          .floating-container {
            bottom: 1rem;
            right: 1rem;
          }
        }
      `}</style>

      {/* Contact Options Menu */}
      {showContactOptions && (
        <div style={styles.contactMenu}>
          {contactOptions.map((option, index) => (
            <a
              key={index}
              href={option.action}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                ...styles.contactOption,
                animationDelay: `${index * 0.1}s`,
              }}
              className="contact-option"
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateX(-5px)';
                e.currentTarget.style.boxShadow = '0 12px 30px rgba(0, 0, 0, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateX(0)';
                e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.15)';
              }}
            >
              <div style={{ ...styles.optionIcon, background: option.color }}>
                {option.icon}
              </div>
              <span style={styles.optionLabel}>{option.label}</span>
            </a>
          ))}
        </div>
      )}

      {/* Main Contact Button */}
      <button
        style={styles.mainButton}
        onClick={() => setShowContactOptions(!showContactOptions)}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.1) rotate(5deg)';
          e.currentTarget.style.boxShadow = '0 15px 40px rgba(49, 130, 206, 0.5)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1) rotate(0deg)';
          e.currentTarget.style.boxShadow = '0 10px 30px rgba(49, 130, 206, 0.4)';
        }}
        aria-label="Contact options"
      >
        <MessageCircle size={24} />
        <div style={styles.pulseEffect} />
      </button>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          style={styles.scrollTopButton}
          onClick={scrollToTop}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-5px) scale(1.1)';
            e.currentTarget.style.boxShadow = '0 12px 35px rgba(26, 54, 93, 0.4)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0) scale(1)';
            e.currentTarget.style.boxShadow = '0 8px 25px rgba(26, 54, 93, 0.3)';
          }}
          aria-label="Scroll to top"
        >
          <ArrowUp size={24} />
        </button>
      )}
    </div>
  );
};

export default FloatingIcons;