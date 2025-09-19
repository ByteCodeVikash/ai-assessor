import React, { useState } from 'react';

const Footer = ({ setCurrentPage }) => {
  const [emailSubscription, setEmailSubscription] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const footerSections = [
    {
      title: 'Platform',
      icon: 'fas fa-cogs',
      links: [
        { label: 'Crop & Land Valuation', page: 'services', icon: 'fas fa-seedling' },
        { label: 'Real Estate Valuation', page: 'services', icon: 'fas fa-home' },
        { label: 'Financial Calculator', page: 'services', icon: 'fas fa-calculator' },
        { label: 'White Label Solutions', page: 'services', icon: 'fas fa-tag' },
        { label: 'API Documentation', page: 'services', icon: 'fas fa-code' },
        { label: 'Community Platform', page: 'community', icon: 'fas fa-users' }
      ]
    },
    {
      title: 'Company',
      icon: 'fas fa-building',
      links: [
        { label: 'About Us', page: 'about', icon: 'fas fa-info-circle' },
        { label: 'Our Team', page: 'about', icon: 'fas fa-user-friends' },
        { label: 'Careers', page: 'contact', icon: 'fas fa-briefcase', badge: '3 Open' },
        { label: 'Press & Media', page: 'about', icon: 'fas fa-newspaper' },
        { label: 'Investor Relations', page: 'contact', icon: 'fas fa-chart-line' },
        { label: 'Partner Program', page: 'contact', icon: 'fas fa-handshake' }
      ]
    },
    {
      title: 'Resources',
      icon: 'fas fa-book',
      links: [
        { label: 'Help Center', href: '#', icon: 'fas fa-question-circle' },
        { label: 'Video Tutorials', href: '#', icon: 'fas fa-play-circle' },
        { label: 'Webinars', href: '#', icon: 'fas fa-video' },
        { label: 'Case Studies', href: '#', icon: 'fas fa-file-alt' },
        { label: 'Market Reports', href: '#', icon: 'fas fa-chart-bar' },
        { label: 'Developer Docs', href: '#', icon: 'fas fa-code' }
      ]
    },
    {
      title: 'Legal',
      icon: 'fas fa-balance-scale',
      links: [
        { label: 'Privacy Policy', href: '#', icon: 'fas fa-shield-alt' },
        { label: 'Terms of Service', href: '#', icon: 'fas fa-file-contract' },
        { label: 'Cookie Policy', href: '#', icon: 'fas fa-cookie-bite' },
        { label: 'Data Security', href: '#', icon: 'fas fa-lock' },
        { label: 'Compliance', href: '#', icon: 'fas fa-clipboard-check' },
        { label: 'Accessibility', href: '#', icon: 'fas fa-universal-access' }
      ]
    }
  ];

  const socialLinks = [
    { 
      icon: 'fab fa-facebook-f', 
      href: '#', 
      label: 'Facebook',
      color: '#1877f2',
      followers: '12.5K'
    },
    { 
      icon: 'fab fa-twitter', 
      href: '#', 
      label: 'Twitter',
      color: '#1da1f2',
      followers: '8.2K'
    },
    { 
      icon: 'fab fa-linkedin-in', 
      href: '#', 
      label: 'LinkedIn',
      color: '#0a66c2',
      followers: '15.7K'
    },
    { 
      icon: 'fab fa-instagram', 
      href: '#', 
      label: 'Instagram',
      color: '#e4405f',
      followers: '6.9K'
    },
    { 
      icon: 'fab fa-youtube', 
      href: '#', 
      label: 'YouTube',
      color: '#ff0000',
      followers: '4.1K'
    },
    { 
      icon: 'fab fa-github', 
      href: '#', 
      label: 'GitHub',
      color: '#333',
      followers: '2.8K'
    }
  ];

  const contactInfo = [
    {
      icon: 'fas fa-map-marker-alt',
      title: 'Head Office',
      content: ['123 Innovation Drive', 'Toronto, ON M5V 2T6', 'Canada'],
      color: '#e74c3c'
    },
    {
      icon: 'fas fa-phone',
      title: 'Phone Support',
      content: ['+1 (800) 123-4567', 'Mon - Fri: 9AM - 6PM EST'],
      color: '#27ae60'
    },
    {
      icon: 'fas fa-envelope',
      title: 'Email Us',
      content: ['info@aiassessor.ca', 'support@aiassessor.ca'],
      color: '#3498db'
    }
  ];

  const achievements = [
    { number: '50K+', label: 'Properties Valued', icon: 'fas fa-home' },
    { number: '2.5M+', label: 'Crop Assessments', icon: 'fas fa-seedling' },
    { number: '1,200+', label: 'Active Users', icon: 'fas fa-users' },
    { number: '99.8%', label: 'Accuracy Rate', icon: 'fas fa-bullseye' }
  ];

  const handleEmailSubscription = (e) => {
    e.preventDefault();
    if (emailSubscription) {
      setIsSubscribed(true);
      setEmailSubscription('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  return (
    <footer className="enhanced-footer">
      {/* Newsletter Section */}
      <div className="newsletter-section">
        <div className="container">
          <div className="newsletter-content">
            <div className="newsletter-text">
              <h3>Stay Updated with Market Insights</h3>
              <p>Get the latest agricultural market data, real estate trends, and AI-powered insights delivered to your inbox.</p>
            </div>
            <form className="newsletter-form" onSubmit={handleEmailSubscription}>
              <div className="email-input-container">
                <i className="fas fa-envelope"></i>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={emailSubscription}
                  onChange={(e) => setEmailSubscription(e.target.value)}
                  required
                />
                <button type="submit" className="subscribe-btn">
                  <i className="fas fa-paper-plane"></i>
                  Subscribe
                </button>
              </div>
              {isSubscribed && (
                <div className="subscription-success">
                  <i className="fas fa-check-circle"></i>
                  Successfully subscribed! Welcome to our community.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">
            {/* Company Info Column */}
            <div className="footer-column company-column">
              <div className="footer-logo">
                <div className="footer-logo-icon">
                  <i className="fas fa-robot"></i>
                </div>
                <div className="footer-logo-text">
                  <h3>AI Assessor</h3>
                  <span>Valuation Platform</span>
                </div>
              </div>
              
              <p className="company-description">
                Canada's pioneering real estate community-driven valuation platform, powered by advanced AI and collective intelligence to deliver unprecedented accuracy in property and crop assessments.
              </p>

              {/* Achievements */}
              <div className="achievements-grid">
                {achievements.map((achievement, index) => (
                  <div key={index} className="achievement-item">
                    <i className={achievement.icon}></i>
                    <div className="achievement-content">
                      <span className="achievement-number">{achievement.number}</span>
                      <span className="achievement-label">{achievement.label}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Links */}
              <div className="social-section">
                <h4>Follow Our Journey</h4>
                <div className="social-links">
                  {socialLinks.map((social, index) => (
                    <a 
                      key={index} 
                      href={social.href} 
                      className="social-link"
                      title={`${social.label} - ${social.followers} followers`}
                      style={{ '--hover-color': social.color }}
                    >
                      <i className={social.icon}></i>
                      <span className="social-followers">{social.followers}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Links Columns */}
            {footerSections.map((section, index) => (
              <div key={index} className="footer-column links-column">
                <div className="section-header">
                  <i className={section.icon}></i>
                  <h4>{section.title}</h4>
                </div>
                <ul className="footer-links">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <button
                        onClick={() => link.page && setCurrentPage(link.page)}
                        className="footer-link"
                      >
                        <i className={link.icon}></i>
                        <span>{link.label}</span>
                        {link.badge && <span className="link-badge">{link.badge}</span>}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="contact-section">
        <div className="container">
          <div className="contact-grid">
            {contactInfo.map((contact, index) => (
              <div key={index} className="contact-item">
                <div className="contact-icon" style={{ '--icon-color': contact.color }}>
                  <i className={contact.icon}></i>
                </div>
                <div className="contact-content">
                  <h5>{contact.title}</h5>
                  {contact.content.map((line, lineIndex) => (
                    <p key={lineIndex}>{line}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <div className="copyright">
              <p>© 2024 AI Assessor Inc. All rights reserved.</p>
              <p className="tagline">Empowering informed decisions through intelligent valuations.</p>
            </div>
            
            <div className="footer-certifications">
              <div className="certification-item">
                <i className="fas fa-shield-alt"></i>
                <span>SOC 2 Certified</span>
              </div>
              <div className="certification-item">
                <i className="fas fa-lock"></i>
                <span>256-bit SSL</span>
              </div>
              <div className="certification-item">
                <i className="fas fa-globe-americas"></i>
                <span>ISO 27001</span>
              </div>
            </div>

            <div className="footer-actions">
              <button className="footer-action-btn" onClick={() => window.scrollTo(0, 0)}>
                <i className="fas fa-arrow-up"></i>
                Back to Top
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;