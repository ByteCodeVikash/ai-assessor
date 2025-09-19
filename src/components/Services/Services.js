import React from 'react';

const Services = () => {
  const services = [
    {
      icon: 'fas fa-tractor',
      title: 'AB/SK/MB Crop Valuation',
      description: 'Specialized valuation services for agricultural land and crops in Alberta, Saskatchewan, and Manitoba.'
    },
    {
      icon: 'fas fa-calculator',
      title: 'AI Financial Calculator',
      description: 'Advanced financial analysis tools powered by AI to help you make informed investment decisions.'
    },
    {
      icon: 'fas fa-home',
      title: 'Real Estate Valuation',
      description: 'Accurate residential and commercial property valuations using AI and community data.'
    }
  ];

  return (
    <section className="services">
      <div className="container">
        <div className="section-title">
          <h2>Our Services</h2>
          <p>Comprehensive valuation solutions for agricultural, residential, and commercial properties</p>
        </div>
        
        <div className="services-tabs">
          <button className="tab-btn active">Crop & Land Valuator</button>
          <button className="tab-btn">Financial Calculator</button>
          <button className="tab-btn">General Valuator</button>
          <button className="tab-btn">White Label Solutions</button>
        </div>
        
        <div className="services-content">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">
                <i className={service.icon}></i>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <button className="btn btn-outline">Learn More</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;