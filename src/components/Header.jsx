// import React, { useState } from 'react';
// import { Menu, X } from 'lucide-react';
// import msLogo from "../assets/ms_logo.png"

// const Header = ({ activeSection, scrollToSection }) => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   const navItems = [
//     { id: 'home', label: 'Home' },
//     { id: 'about', label: 'About Us' },
//     { id: 'products', label: 'Our Products' },
//     { id: 'services', label: 'Services' },
//     { id: 'contact', label: 'Contact' },
//   ];

//   return (
//     <header 
//       className="header"
//       style={{
//         backgroundColor: '#1a365d',
//         boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
//         position: 'fixed',
//         top: 0,
//         left: 0,
//         right: 0,
//         zIndex: 1000,
//         transition: 'all 0.3s ease'
//       }}
//     >
//       <div 
//         className="header-container"
//         style={{
//           display: 'flex',
//           justifyContent: 'space-between',
//           alignItems: 'center',
//           padding: '0.5rem 2rem',
//           maxWidth: '1200px',
//           margin: '0 auto'
//         }}
//       >
//         {/* Logo and Title side by side */}
//         <div 
//           style={{
//             display: 'flex',
//             alignItems: 'center',
//             gap: '1rem',
//             minWidth: '250px',
//             cursor: 'pointer'
//           }}
//           onClick={() => scrollToSection('home')}
//         >
//           {/* Logo Image */}
//           <img 
//             src={msLogo} 
//             alt="MS Exports Logo"
//             style={{
//               height: '70px',
//               width: '70px',
//               objectFit: 'contain',
//               borderRadius: '8px',
//               border: '2px solid rgba(255, 255, 255, 0.1)',
//               padding: '4px',
//               backgroundColor: 'rgba(255, 255, 255, 0.05)',
//               transition: 'all 0.3s ease'
//             }}
//             onMouseEnter={(e) => {
//               e.currentTarget.style.transform = 'scale(1.05)';
//               e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
//             }}
//             onMouseLeave={(e) => {
//               e.currentTarget.style.transform = 'scale(1)';
//               e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
//             }}
//           />
          
//           {/* Title and Tagline */}
//           <div 
//             style={{
//               display: 'flex',
//               flexDirection: 'column',
//               alignItems: 'flex-start'
//             }}
//           >
//             <h1 
//               style={{
//                 fontSize: '1.8rem',
//                 color: 'white',
//                 fontWeight: '800',
//                 margin: '0',
//                 lineHeight: '1.2',
//                 letterSpacing: '0.5px',
//                 fontFamily: "'Segoe UI', system-ui, sans-serif"
//               }}
//             >
//               MS<span style={{ color: '#63b3ed' }}>EXPORTS</span>
//             </h1>
//             <p 
//               style={{
//                 fontSize: '0.8rem',
//                 color: 'rgba(255, 255, 255, 0.8)',
//                 margin: '4px 0 0 0',
//                 fontWeight: '400',
//                 letterSpacing: '0.5px'
//               }}
//             >
//               Connecting Markets Globally
//             </p>
//           </div>
//         </div>

//         {/* Desktop Navigation */}
//         <nav 
//           className="desktop-nav"
//           style={{
//             display: 'flex',
//             gap: '2rem',
//             alignItems: 'center'
//           }}
//         >
//           {navItems.map((item) => (
//             <button
//               key={item.id}
//               onClick={() => scrollToSection(item.id)}
//               style={{
//                 background: 'none',
//                 border: 'none',
//                 color: activeSection === item.id ? '#63b3ed' : 'white',
//                 cursor: 'pointer',
//                 fontSize: '0.95rem',
//                 fontWeight: '600',
//                 padding: '0.5rem 0',
//                 position: 'relative',
//                 transition: 'all 0.3s ease',
//                 letterSpacing: '0.3px',
//                 textTransform: 'uppercase',
//                 fontFamily: "'Segoe UI', system-ui, sans-serif"
//               }}
//               onMouseEnter={(e) => {
//                 if (activeSection !== item.id) {
//                   e.currentTarget.style.color = '#90cdf4';
//                 }
//               }}
//               onMouseLeave={(e) => {
//                 if (activeSection !== item.id) {
//                   e.currentTarget.style.color = 'white';
//                 }
//               }}
//             >
//               {item.label}
//               {activeSection === item.id && (
//                 <div 
//                   style={{
//                     position: 'absolute',
//                     bottom: '0',
//                     left: '0',
//                     right: '0',
//                     height: '3px',
//                     backgroundColor: '#63b3ed',
//                     borderRadius: '2px',
//                     animation: 'slideIn 0.3s ease'
//                   }}
//                 />
//               )}
//             </button>
//           ))}
//         </nav>

//         {/* Mobile Menu Button */}
//         <button 
//           className="mobile-menu-btn"
//           onClick={() => setIsMenuOpen(!isMenuOpen)}
//           style={{
//             display: 'none',
//             background: 'none',
//             border: 'none',
//             cursor: 'pointer',
//             color: 'white',
//             padding: '0.5rem'
//           }}
//         >
//           {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
//         </button>

//         {/* Mobile Navigation */}
//         {isMenuOpen && (
//           <div 
//             className="mobile-nav"
//             style={{
//               position: 'absolute',
//               top: '100%',
//               left: 0,
//               right: 0,
//               background: '#1a365d',
//               boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
//               padding: '1rem',
//               display: 'none',
//               flexDirection: 'column',
//               gap: '0.5rem',
//               borderTop: '1px solid rgba(255, 255, 255, 0.1)'
//             }}
//           >
//             {navItems.map((item) => (
//               <button
//                 key={item.id}
//                 onClick={() => {
//                   scrollToSection(item.id);
//                   setIsMenuOpen(false);
//                 }}
//                 style={{
//                   display: 'block',
//                   width: '100%',
//                   textAlign: 'left',
//                   background: activeSection === item.id ? 'rgba(99, 179, 237, 0.1)' : 'transparent',
//                   border: 'none',
//                   padding: '1rem 1.5rem',
//                   color: activeSection === item.id ? '#63b3ed' : 'white',
//                   cursor: 'pointer',
//                   transition: 'all 0.3s ease',
//                   fontSize: '1rem',
//                   fontWeight: '500',
//                   borderRadius: '6px',
//                   fontFamily: "'Segoe UI', system-ui, sans-serif"
//                 }}
//                 onMouseEnter={(e) => {
//                   e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
//                   e.currentTarget.style.color = '#63b3ed';
//                 }}
//                 onMouseLeave={(e) => {
//                   e.currentTarget.style.background = activeSection === item.id ? 'rgba(99, 179, 237, 0.1)' : 'transparent';
//                   e.currentTarget.style.color = activeSection === item.id ? '#63b3ed' : 'white';
//                 }}
//               >
//                 {item.label}
//               </button>
//             ))}
//           </div>
//         )}
//       </div>

//       {/* Add CSS animation */}
//       <style jsx>{`
//         @keyframes slideIn {
//           from {
//             transform: scaleX(0);
//           }
//           to {
//             transform: scaleX(1);
//           }
//         }
        
//         @media (max-width: 768px) {
//           .mobile-menu-btn {
//             display: block !important;
//           }
          
//           .desktop-nav {
//             display: none !important;
//           }
          
//           .mobile-nav {
//             display: flex !important;
//           }
          
//           .header-container {
//             padding: 0.5rem 1rem !important;
//           }
          
//           h1 {
//             font-size: 1.5rem !important;
//           }
          
//           img {
//             height: 60px !important;
//             width: 60px !important;
//           }
//         }
        
//         @media (max-width: 480px) {
//           h1 {
//             font-size: 1.3rem !important;
//           }
          
//           img {
//             height: 50px !important;
//             width: 50px !important;
//           }
          
//           .header-container {
//             padding: 0.5rem !important;
//           }
//         }
//       `}</style>
//     </header>
//   );
// };

// export default Header;


import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import msLogo from "../assets/ms_logo.png"

const Header = ({ activeSection, scrollToSection }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'products', label: 'Products' },
    { id: 'services', label: 'Services' },
    { id: 'contact', label: 'Contact' },
  ];

  const styles = {
    header: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      background: scrolled 
        ? 'rgba(255, 255, 255, 0.98)' 
        : 'rgba(26, 54, 93, 0.95)',
      backdropFilter: 'blur(10px)',
      borderBottom: scrolled ? '1px solid rgba(226, 232, 240, 0.5)' : '1px solid rgba(255, 255, 255, 0.1)',
      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
      boxShadow: scrolled 
        ? '0 4px 20px rgba(0, 0, 0, 0.1)' 
        : '0 4px 20px rgba(0, 0, 0, 0.2)',
      animation: 'slideInDown 0.5s ease-out',
    },
    container: {
      maxWidth: '1280px',
      margin: '0 auto',
      padding: '0 1.5rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      height: '80px',
    },
    logoContainer: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      cursor: 'pointer',
      textDecoration: 'none',
    },
    logoImage: {
      height: '60px',
      width: '60px',
      objectFit: 'contain',
      borderRadius: '12px',
      border: scrolled ? '2px solid rgba(49, 130, 206, 0.2)' : '2px solid rgba(255, 255, 255, 0.2)',
      padding: '4px',
      background: scrolled 
        ? 'linear-gradient(135deg, rgba(49, 130, 206, 0.1) 0%, rgba(66, 153, 225, 0.05) 100%)' 
        : 'rgba(255, 255, 255, 0.05)',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
    },
    logoText: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start',
    },
    companyName: {
      fontSize: '1.8rem',
      fontWeight: '800',
      background: scrolled 
        ? 'linear-gradient(135deg, #1a365d 0%, #3182ce 100%)' 
        : 'linear-gradient(135deg, #ffffff 0%, #cbd5e0 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      color: 'transparent',
      letterSpacing: '0.5px',
      fontFamily: "'Poppins', sans-serif",
      lineHeight: 1,
      textShadow: scrolled ? 'none' : '0 1px 2px rgba(0, 0, 0, 0.1)',
    },
    companyNameFallback: {
      fontSize: '1.8rem',
      fontWeight: '800',
      color: scrolled ? '#1a365d' : '#ffffff',
      letterSpacing: '0.5px',
      fontFamily: "'Poppins', sans-serif",
      lineHeight: 1,
    },
    tagline: {
      fontSize: '0.8rem',
      color: scrolled ? '#718096' : 'rgba(255, 255, 255, 0.85)',
      marginTop: '4px',
      fontWeight: '400',
      letterSpacing: '0.5px',
    },
    desktopNav: {
      display: 'flex',
      gap: '0.5rem',
      alignItems: 'center',
    },
    navButton: {
      background: 'transparent',
      border: 'none',
      padding: '0.75rem 1.25rem',
      fontSize: '0.95rem',
      fontWeight: '500',
      color: scrolled 
        ? (activeSection === 'home' ? '#3182ce' : '#4a5568') 
        : (activeSection === 'home' ? '#63b3ed' : 'rgba(255, 255, 255, 0.9)'),
      cursor: 'pointer',
      position: 'relative',
      transition: 'all 0.3s ease',
      borderRadius: '8px',
      fontFamily: "'Inter', sans-serif",
      display: 'flex',
      alignItems: 'center',
      gap: '0.25rem',
    },
    activeIndicator: {
      position: 'absolute',
      bottom: '8px',
      left: '50%',
      transform: 'translateX(-50%)',
      width: '6px',
      height: '6px',
      backgroundColor: '#3182ce',
      borderRadius: '50%',
      animation: 'pulse 2s infinite',
    },
    mobileMenuButton: {
      display: 'none',
      background: scrolled ? 'rgba(49, 130, 206, 0.1)' : 'rgba(255, 255, 255, 0.1)',
      border: 'none',
      borderRadius: '8px',
      padding: '0.75rem',
      cursor: 'pointer',
      color: scrolled ? '#3182ce' : 'white',
      transition: 'all 0.3s ease',
    },
    mobileNav: {
      display: 'none',
      position: 'absolute',
      top: '100%',
      left: 0,
      right: 0,
      background: 'rgba(255, 255, 255, 0.98)',
      backdropFilter: 'blur(10px)',
      padding: '1rem',
      borderTop: '1px solid rgba(226, 232, 240, 0.5)',
      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
      animation: 'fadeInUp 0.3s ease-out',
    },
    mobileNavButton: {
      display: 'block',
      width: '100%',
      textAlign: 'left',
      background: 'transparent',
      border: 'none',
      padding: '1rem 1.5rem',
      fontSize: '1rem',
      fontWeight: '500',
      color: activeSection === 'home' ? '#3182ce' : '#4a5568',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      borderRadius: '8px',
      marginBottom: '0.25rem',
    },
  };

  return (
    <header style={styles.header}>
      <style>{`
        @keyframes slideInDown {
          from {
            opacity: 0;
            transform: translateY(-100%);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
            transform: translateX(-50%) scale(1);
          }
          50% {
            opacity: 0.5;
            transform: translateX(-50%) scale(0.8);
          }
        }
        @media (max-width: 1024px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
          .mobile-nav { display: ${isMenuOpen ? 'block' : 'none'} !important; }
        }
        @media (max-width: 640px) {
          .header-container { height: 70px; padding: 0 1rem; }
          .logo-image { height: 50px; width: 50px; }
          .company-name { font-size: 1.5rem; }
        }
        
        /* Ensure gradient text works in all browsers */
        .gradient-text {
          background: linear-gradient(135deg, #1a365d 0%, #3182ce 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .gradient-text-light {
          background: linear-gradient(135deg, #ffffff 0%, #cbd5e0 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
      `}</style>
      
      <div style={styles.container} className="header-container">
        {/* Logo and Company Name */}
        <div 
          style={styles.logoContainer}
          onClick={() => scrollToSection('home')}
          onMouseEnter={(e) => {
            const img = e.currentTarget.querySelector('img');
            if (img) {
              img.style.transform = 'rotate(5deg) scale(1.05)';
              img.style.boxShadow = '0 8px 24px rgba(49, 130, 206, 0.2)';
            }
          }}
          onMouseLeave={(e) => {
            const img = e.currentTarget.querySelector('img');
            if (img) {
              img.style.transform = 'rotate(0deg) scale(1)';
              img.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.05)';
            }
          }}
        >
          <img 
            src={msLogo} 
            alt="MS Exports Logo"
            style={styles.logoImage}
            className="logo-image"
          />
          <div style={styles.logoText}>
            {/* Fallback for browsers that don't support gradient text */}
            <h1 
              // style={styles.companyName} 
      
            >
              MS<span >EXPORTS</span>
            </h1>
            <p style={styles.tagline}>Connecting Markets Globally</p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav style={styles.desktopNav} className="desktop-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              style={{
                ...styles.navButton,
                background: activeSection === item.id 
                  ? (scrolled ? 'rgba(49, 130, 206, 0.1)' : 'rgba(99, 179, 237, 0.1)')
                  : 'transparent',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = scrolled 
                  ? 'rgba(49, 130, 206, 0.08)' 
                  : 'rgba(255, 255, 255, 0.1)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = activeSection === item.id 
                  ? (scrolled ? 'rgba(49, 130, 206, 0.1)' : 'rgba(99, 179, 237, 0.1)')
                  : 'transparent';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              {item.label}
              {activeSection === item.id && <div style={styles.activeIndicator} />}
            </button>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="mobile-menu-btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          style={styles.mobileMenuButton}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'rotate(90deg)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'rotate(0deg)';
          }}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Navigation */}
        <div 
          style={{
            ...styles.mobileNav,
            display: isMenuOpen ? 'block' : 'none'
          }} 
          className="mobile-nav"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                scrollToSection(item.id);
                setIsMenuOpen(false);
              }}
              style={{
                ...styles.mobileNavButton,
                background: activeSection === item.id 
                  ? 'rgba(49, 130, 206, 0.1)' 
                  : 'transparent',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(49, 130, 206, 0.08)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = activeSection === item.id 
                  ? 'rgba(49, 130, 206, 0.1)' 
                  : 'transparent';
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;