import React, { useState, useEffect } from 'react';

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: 'John Smith',
      role: 'Farm Owner, Alberta',
      avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
      content: 'AI Assessor has revolutionized how we value our crops. The AI predictions are incredibly accurate and have helped us maximize our profits.'
    },
    {
      name: 'Sarah Johnson',
      role: 'Real Estate Agent, Toronto',
      avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
      content: 'The community-driven approach gives me insights I never had before. My clients trust the valuations completely.'
    },
    {
      name: 'Mike Chen',
      role: 'Investment Firm, Vancouver',
      avatar: 'https://randomuser.me/api/portraits/men/25.jpg',
      content: 'The real-time data and analytics have been game-changing for our investment decisions. ROI improved significantly.'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <section className="testimonials">
      <div className="container">
        <div className="section-title">
          <h2>What Our Clients Say</h2>
          <p>Hear from farmers, real estate professionals, and businesses using our platform</p>
        </div>
        
        <div className="testimonials-container">
          <div className="testimonials-slider">
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"{testimonials[currentTestimonial].content}"</p>
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">
                  <img src={testimonials[currentTestimonial].avatar} alt={testimonials[currentTestimonial].name} />
                </div>
                <div className="author-info">
                  <h4>{testimonials[currentTestimonial].name}</h4>
                  <p>{testimonials[currentTestimonial].role}</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="testimonial-nav">
            {testimonials.map((_, index) => (
              <div
                key={index}
                className={`testimonial-dot ${index === currentTestimonial ? 'active' : ''}`}
                onClick={() => setCurrentTestimonial(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;