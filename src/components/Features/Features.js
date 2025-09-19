import React from 'react';

const Features = () => {
  const features = [
    {
      icon: 'fas fa-brain',
      title: 'AI-Powered Valuations',
      description: 'Our advanced ML models analyze thousands of data points to provide accurate property and crop valuations.'
    },
    {
      icon: 'fas fa-users',
      title: 'Community Driven',
      description: 'Benefit from the collective intelligence of farmers, real estate experts, and local community members.'
    },
    {
      icon: 'fas fa-chart-line',
      title: 'Real-Time Data',
      description: 'Get access to real-time market data and price fluctuations for informed decision making.'
    }
  ];

  return (
    <section className="features">
      <div className="container">
        <div className="section-title">
          <h2>Why Choose AI Assessor</h2>
          <p>Our platform combines cutting-edge AI technology with community insights to deliver the most accurate valuations</p>
        </div>
        
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">
                <i className={feature.icon}></i>
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;