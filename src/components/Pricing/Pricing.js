import React from 'react';

const Pricing = () => {
  const plans = [
    {
      name: 'Starter',
      price: 29,
      period: 'month',
      description: 'Perfect for individual farmers and property owners',
      features: [
        'Up to 5 valuations per month',
        'Basic crop & land reports',
        'Email support',
        'Community access'
      ],
      featured: false
    },
    {
      name: 'Professional',
      price: 79,
      period: 'month',
      description: 'Ideal for real estate agents and small businesses',
      features: [
        'Unlimited valuations',
        'Detailed reports with analytics',
        'Priority email & chat support',
        'Advanced financial tools',
        'Custom data exports'
      ],
      featured: true
    },
    {
      name: 'Enterprise',
      price: 199,
      period: 'month',
      description: 'For large organizations and government agencies',
      features: [
        'Unlimited everything',
        'White label solutions',
        'API access',
        '24/7 dedicated support',
        'Custom AI model training',
        'Onboarding assistance'
      ],
      featured: false
    }
  ];

  return (
    <section className="pricing">
      <div className="container">
        <div className="section-title">
          <h2>Pricing Plans</h2>
          <p>Flexible pricing options for individuals, businesses, and enterprises</p>
        </div>
        
        <div className="pricing-plans">
          {plans.map((plan, index) => (
            <div key={index} className={`pricing-card ${plan.featured ? 'featured' : ''}`}>
              <h3>{plan.name}</h3>
              <div className="price">${plan.price}<span>/{plan.period}</span></div>
              <p>{plan.description}</p>
              <ul className="pricing-features">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex}>{feature}</li>
                ))}
              </ul>
              <button className={plan.featured ? 'btn' : 'btn btn-outline'}>
                {plan.name === 'Enterprise' ? 'Contact Sales' : 'Get Started'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;