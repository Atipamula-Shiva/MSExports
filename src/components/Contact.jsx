// import React, { useState } from 'react';
// import { Mail, Phone, MapPin, Send } from 'lucide-react';

// const Contact = ({ id }) => {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     phone: '',
//     message: ''
//   });

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log('Form submitted:', formData);
//     alert('Thank you for your inquiry! We will contact you soon.');
//     setFormData({ name: '', email: '', phone: '', message: '' });
//   };

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   return (
//     <section id={id} className="contact-section">
//       <div className="container">
//         <div className="section-header">
//           <h2>Contact Us</h2>
//           <p className="section-subtitle">Get in touch for your import/export needs</p>
//         </div>
        
//         <div className="contact-container">
//           <div className="contact-info">
//             <div className="info-item">
//               <div className="info-icon">
//                 <Phone size={24} />
//               </div>
//               <div>
//                 <h4>Phone</h4>
//                 <p>+1 (555) 123-4567</p>
//               </div>
//             </div>
            
//             <div className="info-item">
//               <div className="info-icon">
//                 <Mail size={24} />
//               </div>
//               <div>
//                 <h4>Email</h4>
//                 <p>info@globaltradepro.com</p>
//               </div>
//             </div>
            
//             <div className="info-item">
//               <div className="info-icon">
//                 <MapPin size={24} />
//               </div>
//               <div>
//                 <h4>Address</h4>
//                 <p>123 Trade Center, Business District</p>
//                 <p>New York, NY 10001, USA</p>
//               </div>
//             </div>
//           </div>
          
//           <form className="contact-form" onSubmit={handleSubmit}>
//             <div className="form-group">
//               <input
//                 type="text"
//                 name="name"
//                 placeholder="Your Name"
//                 value={formData.name}
//                 onChange={handleChange}
//                 required
//               />
//             </div>
            
//             <div className="form-group">
//               <input
//                 type="email"
//                 name="email"
//                 placeholder="Your Email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 required
//               />
//             </div>
            
//             <div className="form-group">
//               <input
//                 type="tel"
//                 name="phone"
//                 placeholder="Phone Number"
//                 value={formData.phone}
//                 onChange={handleChange}
//                 required
//               />
//             </div>
            
//             <div className="form-group">
//               <textarea
//                 name="message"
//                 placeholder="Your Message"
//                 rows="4"
//                 value={formData.message}
//                 onChange={handleChange}
//                 required
//               ></textarea>
//             </div>
            
//             <button type="submit" className="submit-btn">
//               <Send size={20} />
//               Send Message
//             </button>
//           </form>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Contact;

import React, { useState, useRef } from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle, User, Clock, AlertCircle, CheckCircle, X } from 'lucide-react';
import emailjs from '@emailjs/browser';

const Contact = ({ id }) => {
  const formRef = useRef();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSnackbar, setShowSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarType, setSnackbarType] = useState('success');

  // Your EmailJS credentials
  const EMAILJS_SERVICE_ID = 'service_095t4gs';
  const EMAILJS_TEMPLATE_ID = 'template_4mumm1j';
  const EMAILJS_PUBLIC_KEY = 'dBH_p6xWDI4MZ2ubI';

  // Initialize EmailJS on component mount
  React.useEffect(() => {
    if (EMAILJS_PUBLIC_KEY) {
      emailjs.init(EMAILJS_PUBLIC_KEY);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // First, log what we're about to send
      console.log('Sending email with data:', formData);
      
      // Check if all required fields are filled
      if (!formData.name || !formData.email || !formData.message) {
        throw new Error('Please fill in all required fields');
      }

      // Create template parameters directly instead of using sendForm
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        phone: formData.phone || 'Not provided',
        message: formData.message,
        to_email: 'msglobalexports1@gmail.com',
        to_name: 'MS Global Exports Team',
        reply_to: formData.email,
        date: new Date().toLocaleString()
      };

      console.log('Template params:', templateParams);

      // Send email using send method instead of sendForm
      const result = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY
      );

      console.log('Email sent successfully:', result);
      
      // Show success snackbar
      setSnackbarMessage('Message sent successfully! We will contact you within 24 hours.');
      setSnackbarType('success');
      setShowSnackbar(true);
      
      // Reset form
      setFormData({ name: '', email: '', phone: '', message: '' });
      
      // Clear form inputs
      if (formRef.current) {
        formRef.current.reset();
      }
      
    } catch (error) {
      console.error('Error sending email:', error);
      
      // Show error snackbar
      let errorMessage = 'Failed to send message. Please try again.';
      if (error.text) {
        errorMessage = error.text;
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      setSnackbarMessage(errorMessage);
      setSnackbarType('error');
      setShowSnackbar(true);
    } finally {
      setIsSubmitting(false);
      
      // Auto-hide snackbar after 5 seconds
      setTimeout(() => {
        setShowSnackbar(false);
      }, 5000);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleCloseSnackbar = () => {
    setShowSnackbar(false);
  };

  const styles = {
    section: {
      padding: '6rem 0',
      background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
      position: 'relative',
    },
    container: {
      maxWidth: '1280px',
      margin: '0 auto',
      padding: '0 1.5rem',
      position: 'relative',
      zIndex: 1,
    },
    header: {
      textAlign: 'center',
      marginBottom: '4rem',
    },
    title: {
      fontSize: 'clamp(2.5rem, 4vw, 3.5rem)',
      fontWeight: '800',
      background: 'linear-gradient(135deg, #1a365d 0%, #3182ce 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      marginBottom: '1rem',
      fontFamily: "'Poppins', sans-serif",
    },
    subtitle: {
      fontSize: '1.25rem',
      color: '#718096',
      maxWidth: '600px',
      margin: '0 auto',
    },
    contactContainer: {
      display: 'grid',
      gridTemplateColumns: '1fr 2fr',
      gap: '4rem',
      maxWidth: '1200px',
      margin: '0 auto',
    },
    infoSection: {
      display: 'flex',
      flexDirection: 'column',
      gap: '2rem',
    },
    infoCard: {
      background: 'white',
      padding: '2rem',
      borderRadius: '20px',
      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
      transition: 'all 0.3s ease',
      border: '1px solid rgba(226, 232, 240, 0.5)',
    },
    infoHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      marginBottom: '1rem',
    },
    infoIcon: {
      width: '56px',
      height: '56px',
      borderRadius: '12px',
      background: 'linear-gradient(135deg, rgba(49, 130, 206, 0.1), rgba(99, 179, 237, 0.1))',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#3182ce',
      flexShrink: 0,
    },
    infoTitle: {
      fontSize: '1.25rem',
      fontWeight: '600',
      color: '#1a365d',
      marginBottom: '0.25rem',
    },
    infoContent: {
      color: '#4a5568',
      lineHeight: 1.6,
    },
    hoursCard: {
      background: 'linear-gradient(135deg, #1a365d 0%, #2c5282 100%)',
      color: 'white',
      padding: '2rem',
      borderRadius: '20px',
      marginTop: '1rem',
    },
    hoursTitle: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      marginBottom: '1.5rem',
      fontSize: '1.1rem',
      fontWeight: '600',
    },
    hoursList: {
      listStyle: 'none',
      padding: 0,
    },
    hoursItem: {
      display: 'flex',
      justifyContent: 'space-between',
      padding: '0.5rem 0',
      borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
    },
    hoursDay: {
      opacity: 0.9,
    },
    hoursTime: {
      fontWeight: '500',
    },
    formSection: {
      background: 'white',
      padding: '3rem',
      borderRadius: '20px',
      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
    },
    formTitle: {
      fontSize: '2rem',
      fontWeight: '700',
      color: '#1a365d',
      marginBottom: '2rem',
      fontFamily: "'Poppins', sans-serif",
    },
    form: {
      display: 'flex',
      flexDirection: 'column',
      gap: '1.5rem',
    },
    formGroup: {
      position: 'relative',
    },
    input: {
      width: '100%',
      padding: '1rem 1rem 1rem 3rem',
      border: '2px solid #e2e8f0',
      borderRadius: '12px',
      fontSize: '1rem',
      fontFamily: "'Inter', sans-serif",
      transition: 'all 0.3s ease',
      background: 'white',
    },
    inputIcon: {
      position: 'absolute',
      left: '1rem',
      top: '50%',
      transform: 'translateY(-50%)',
      color: '#718096',
    },
    textarea: {
      width: '100%',
      padding: '1rem 1rem 1rem 3rem',
      border: '2px solid #e2e8f0',
      borderRadius: '12px',
      fontSize: '1rem',
      fontFamily: "'Inter', sans-serif",
      transition: 'all 0.3s ease',
      background: 'white',
      resize: 'vertical',
      minHeight: '120px',
    },
    submitButton: {
      background: 'linear-gradient(135deg, #3182ce 0%, #2c5282 100%)',
      color: 'white',
      border: 'none',
      padding: '1rem 2.5rem',
      fontSize: '1.1rem',
      fontWeight: '600',
      borderRadius: '12px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.75rem',
      transition: 'all 0.3s ease',
      marginTop: '1rem',
      fontFamily: "'Inter', sans-serif",
      position: 'relative',
      overflow: 'hidden',
    },
    buttonContent: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      position: 'relative',
      zIndex: 1,
    },
    buttonGlow: {
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      width: '0',
      height: '0',
      borderRadius: '50%',
      background: 'rgba(255, 255, 255, 0.2)',
      transition: 'all 0.6s ease',
    },
    mapSection: {
      marginTop: '4rem',
      borderRadius: '20px',
      overflow: 'hidden',
      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
      height: '300px',
      background: '#e2e8f0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#718096',
      fontSize: '1.1rem',
    },
    decorativeElement: {
      position: 'absolute',
      width: '300px',
      height: '300px',
      borderRadius: '50%',
      background: 'linear-gradient(135deg, rgba(49, 130, 206, 0.05), transparent)',
      top: '10%',
      right: '10%',
      zIndex: 0,
    },
    snackbar: {
      position: 'fixed',
      bottom: '20px',
      right: '20px',
      zIndex: 1000,
      minWidth: '300px',
      maxWidth: '400px',
      animation: 'slideIn 0.3s ease',
    },
    snackbarContent: {
      background: snackbarType === 'success' ? '#10b981' : '#ef4444',
      color: 'white',
      padding: '1rem 1.5rem',
      borderRadius: '12px',
      boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '1rem',
    },
    snackbarMessage: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      flex: 1,
    },
    closeButton: {
      background: 'transparent',
      border: 'none',
      color: 'white',
      cursor: 'pointer',
      padding: '0.25rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
    successNote: {
      backgroundColor: '#d1fae5',
      border: '1px solid #a7f3d0',
      borderRadius: '8px',
      padding: '1rem',
      marginBottom: '1.5rem',
      color: '#065f46',
      fontSize: '0.95rem',
    },
  };

  return (
    <section id={id} style={styles.section}>
      <style>{`
        .form-input:focus {
          outline: none;
          border-color: #3182ce !important;
          box-shadow: 0 0 0 4px rgba(49, 130, 206, 0.1) !important;
        }
        .submit-btn:hover .button-glow {
          width: 200% !important;
          height: 200% !important;
        }
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        @keyframes slideOut {
          from {
            transform: translateX(0);
            opacity: 1;
          }
          to {
            transform: translateX(100%);
            opacity: 0;
          }
        }
        @media (max-width: 1024px) {
          .contact-container { grid-template-columns: 1fr !important; }
          .form-section { padding: 2rem !important; }
        }
        @media (max-width: 640px) {
          .info-card { padding: 1.5rem !important; }
          .form-title { font-size: 1.75rem !important; }
          .input, .textarea { padding: 0.875rem 0.875rem 0.875rem 2.5rem !important; }
          .snackbar { 
            left: 20px;
            right: 20px;
            min-width: auto;
          }
        }
      `}</style>

      <div style={styles.decorativeElement} />
      
      <div style={styles.container}>
        <div style={styles.header}>
          <h2 style={styles.title}>Get In Touch</h2>
          <p style={styles.subtitle}>
            Have questions about our import/export services? We're here to help.
          </p>
        </div>

       

        <div style={styles.contactContainer} className="contact-container">
          {/* Contact Info */}
          <div style={styles.infoSection}>
            <div 
              style={styles.infoCard}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(49, 130, 206, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.08)';
              }}
            >
              <div style={styles.infoHeader}>
                <div style={styles.infoIcon}>
                  <Phone size={24} />
                </div>
                <div>
                  <h4 style={styles.infoTitle}>Phone</h4>
                  <p style={styles.infoContent}>+91 8500415639</p>
                </div>
              </div>
              <p style={{ color: '#718096', fontSize: '0.9rem' }}>
                Available 24/7 for urgent inquiries
              </p>
            </div>

            <div 
              style={styles.infoCard}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(49, 130, 206, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.08)';
              }}
            >
              <div style={styles.infoHeader}>
                <div style={styles.infoIcon}>
                  <Mail size={24} />
                </div>
                <div>
                  <h4 style={styles.infoTitle}>Email</h4>
                  <p style={styles.infoContent}>msglobalexports1@gmail.com</p>
                </div>
              </div>
              <p style={{ color: '#718096', fontSize: '0.9rem' }}>
                Response within 2-4 business hours
              </p>
            </div>

            <div 
              style={styles.infoCard}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(49, 130, 206, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.08)';
              }}
            >
              <div style={styles.infoHeader}>
                <div style={styles.infoIcon}>
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 style={styles.infoTitle}>Address</h4>
                  <p style={styles.infoContent}>Road No. 3, Saptagiri Colony, Vivekananda Nagar, Kukatpally</p>
                  <p style={styles.infoContent}>Hyderabad, Telangana - 500072</p>
                </div>
              </div>
              <p style={{ color: '#718096', fontSize: '0.9rem', marginTop: '0.5rem' }}>
                Main export processing facility
              </p>
            </div>

            <div style={styles.hoursCard}>
              <div style={styles.hoursTitle}>
                <Clock size={20} />
                Business Hours
              </div>
              <ul style={styles.hoursList}>
                {[
                  { day: 'Monday - Friday', time: '9:00 AM - 6:00 PM' },
                  { day: 'Saturday', time: '10:00 AM - 4:00 PM' },
                  { day: 'Sunday', time: 'Emergency Only' },
                ].map((item, index) => (
                  <li key={index} style={styles.hoursItem}>
                    <span style={styles.hoursDay}>{item.day}</span>
                    <span style={styles.hoursTime}>{item.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <div style={styles.formSection}>
            <h3 style={styles.formTitle}>Send us a message</h3>
            <form 
              ref={formRef} 
              style={styles.form} 
              onSubmit={handleSubmit}
            >
              <div style={styles.formGroup}>
                <User size={20} style={styles.inputIcon} />
                <input
                  type="text"
                  name="name"
                  placeholder="Your Full Name *"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  style={{ ...styles.input, paddingLeft: '3rem' }}
                  className="form-input"
                />
              </div>

              <div style={styles.formGroup}>
                <Mail size={20} style={styles.inputIcon} />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email Address *"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  style={{ ...styles.input, paddingLeft: '3rem' }}
                  className="form-input"
                />
              </div>

              <div style={styles.formGroup}>
                <Phone size={20} style={styles.inputIcon} />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  style={{ ...styles.input, paddingLeft: '3rem' }}
                  className="form-input"
                />
              </div>

              <div style={styles.formGroup}>
                <MessageCircle size={20} style={styles.inputIcon} />
                <textarea
                  name="message"
                  placeholder="Tell us about your requirements... *"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  style={{ ...styles.textarea, paddingLeft: '3rem' }}
                  className="form-input"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                style={{
                  ...styles.submitButton,
                  opacity: isSubmitting ? 0.8 : 1,
                  cursor: isSubmitting ? 'not-allowed' : 'pointer',
                }}
                className="submit-btn"
                onMouseEnter={(e) => {
                  if (!isSubmitting) {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 15px 30px rgba(49, 130, 206, 0.3)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isSubmitting) {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }
                }}
              >
                <div style={styles.buttonContent}>
                  {isSubmitting ? (
                    <>
                      <div style={{ width: '20px', height: '20px', border: '2px solid white', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      Send Message
                    </>
                  )}
                </div>
                <div style={styles.buttonGlow} className="button-glow" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Custom Snackbar */}
      {showSnackbar && (
        <div style={styles.snackbar}>
          <div style={styles.snackbarContent}>
            <div style={styles.snackbarMessage}>
              {snackbarType === 'success' ? (
                <CheckCircle size={20} />
              ) : (
                <AlertCircle size={20} />
              )}
              <span>{snackbarMessage}</span>
            </div>
            <button
              onClick={handleCloseSnackbar}
              style={styles.closeButton}
              aria-label="Close notification"
            >
              <X size={20} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Contact;