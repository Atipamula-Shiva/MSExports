import React from 'react';
import { Ship, FileText, Globe, Headphones, Lock, Clock } from 'lucide-react';

const Services = ({ id }) => {
  const services = [
    {
      icon: <Ship size={32} />,
      title: "Shipping & Logistics",
      description: "End-to-end logistics solutions including sea, air, and land freight"
    },
    {
      icon: <FileText size={32} />,
      title: "Customs Clearance",
      description: "Expert handling of all customs documentation and compliance"
    },
    {
      icon: <Globe size={32} />,
      title: "Market Research",
      description: "Comprehensive analysis of international markets and trends"
    },
    {
      icon: <Headphones size={32} />,
      title: "24/7 Support",
      description: "Round-the-clock customer support for all your trade needs"
    },
    {
      icon: <Lock size={32} />,
      title: "Risk Management",
      description: "Comprehensive insurance and risk assessment services"
    },
    {
      icon: <Clock size={32} />,
      title: "Express Services",
      description: "Priority handling for time-sensitive shipments"
    }
  ];

  return (
    <section id={id} className="services-section">
      <div className="container">
        <div className="section-header">
          <h2>Our Services</h2>
          <p className="section-subtitle">Comprehensive trade solutions for your business</p>
        </div>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">
                {service.icon}
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;