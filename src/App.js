import React, { useState } from 'react';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Features from './components/Features/Features';
import Services from './components/Services/Services';
import Pricing from './components/Pricing/Pricing';
import Testimonials from './components/Testimonials/Testimonials';
import Footer from './components/Footer/Footer';
import ThemeProvider from './context/ThemeContext';
import LanguageProvider from './context/LanguageContext';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <>
            <Hero setCurrentPage={setCurrentPage} />
            <Features />
            <Services />
            <Pricing />
            <Testimonials />
          </>
        );
      case 'about':
        return (
          <section className="page-content">
            <div className="container">
              <div className="section-title">
                <h2>About AI Assessor</h2>
                <p>Learn about our mission, vision, and the team behind Canada's first community-driven valuation platform</p>
              </div>
              <div className="about-content">
                <div className="about-grid">
                  <div className="about-card">
                    <div className="about-icon">
                      <i className="fas fa-bullseye"></i>
                    </div>
                    <h3>Our Mission</h3>
                    <p>To revolutionize property and agricultural valuations through AI technology and community intelligence, making accurate assessments accessible to everyone across Canada.</p>
                  </div>
                  <div className="about-card">
                    <div className="about-icon">
                      <i className="fas fa-eye"></i>
                    </div>
                    <h3>Our Vision</h3>
                    <p>To become the most trusted and comprehensive valuation platform in North America, setting new standards for accuracy and transparency in real estate and agricultural assessments.</p>
                  </div>
                  <div className="about-card">
                    <div className="about-icon">
                      <i className="fas fa-handshake"></i>
                    </div>
                    <h3>Our Values</h3>
                    <p>Transparency, accuracy, community collaboration, and innovation drive everything we do. We believe in empowering users with data-driven insights.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      case 'services':
        return (
          <section className="page-content">
            <div className="container">
              <div className="section-title">
                <h2>Our AI-Powered Services</h2>
                <p>Comprehensive valuation solutions powered by artificial intelligence and community intelligence</p>
              </div>
              <div className="services-detailed">
                <div className="service-detail-card">
                  <div className="service-detail-icon">
                    <i className="fas fa-home"></i>
                  </div>
                  <h3>Residential Property Valuation</h3>
                  <p>AI-powered residential property assessments with 95%+ accuracy. Get instant valuations for homes, condos, and townhouses across Canada.</p>
                  <ul>
                    <li>Instant AI valuations</li>
                    <li>Comparative market analysis</li>
                    <li>Neighborhood insights</li>
                    <li>Price trend predictions</li>
                  </ul>
                </div>
                <div className="service-detail-card">
                  <div className="service-detail-icon">
                    <i className="fas fa-seedling"></i>
                  </div>
                  <h3>Agricultural Land Assessment</h3>
                  <p>Specialized valuations for farmland, considering soil quality, crop yields, irrigation systems, and commodity prices.</p>
                  <ul>
                    <li>Soil classification analysis</li>
                    <li>Crop yield predictions</li>
                    <li>Irrigation system valuations</li>
                    <li>Water rights assessment</li>
                  </ul>
                </div>
                <div className="service-detail-card">
                  <div className="service-detail-icon">
                    <i className="fas fa-building"></i>
                  </div>
                  <h3>Commercial Real Estate</h3>
                  <p>Advanced valuations for office buildings, retail spaces, warehouses, and mixed-use developments.</p>
                  <ul>
                    <li>Cash flow analysis</li>
                    <li>Cap rate calculations</li>
                    <li>Market rent analysis</li>
                    <li>Investment projections</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>
        );
      case 'pricing':
        return (
          <section className="page-content">
            <div className="container">
              <div className="section-title">
                <h2>Transparent Pricing Plans</h2>
                <p>Choose the perfect plan for your valuation needs</p>
              </div>
            </div>
          </section>
        );
      case 'community':
        return (
          <section className="page-content">
            <div className="container">
              <div className="section-title">
                <h2>Join Our Community Network</h2>
                <p>Connect with real estate professionals, farmers, and property enthusiasts across Canada</p>
              </div>
              <div className="community-features">
                <div className="community-card">
                  <div className="community-icon">
                    <i className="fas fa-users"></i>
                  </div>
                  <h3>Expert Network</h3>
                  <p>Connect with certified appraisers, real estate agents, agricultural specialists, and property investors.</p>
                </div>
                <div className="community-card">
                  <div className="community-icon">
                    <i className="fas fa-database"></i>
                  </div>
                  <h3>Data Contribution</h3>
                  <p>Contribute market data and insights to help improve our AI models and earn rewards for your participation.</p>
                </div>
                <div className="community-card">
                  <div className="community-icon">
                    <i className="fas fa-chart-line"></i>
                  </div>
                  <h3>Market Insights</h3>
                  <p>Access exclusive market reports, trend analysis, and early insights from our community network.</p>
                </div>
              </div>
            </div>
          </section>
        );
      case 'contact':
        return (
          <section className="page-content">
            <div className="container">
              <div className="section-title">
                <h2>Contact Our Expert Team</h2>
                <p>Get in touch with our valuation specialists and technical support team</p>
              </div>
              <div className="contact-grid">
                <div className="contact-method">
                  <div className="contact-method-icon">
                    <i className="fas fa-phone"></i>
                  </div>
                  <h3>Phone Support</h3>
                  <p>Speak directly with our valuation experts</p>
                  <a href="tel:+18001234567" className="contact-link">+1 (800) 123-4567</a>
                  <span className="contact-hours">Mon-Fri: 9AM-6PM EST</span>
                </div>
                <div className="contact-method">
                  <div className="contact-method-icon">
                    <i className="fas fa-envelope"></i>
                  </div>
                  <h3>Email Support</h3>
                  <p>Send us your questions and we'll respond within 24 hours</p>
                  <a href="mailto:support@aiassessor.ca" className="contact-link">support@aiassessor.ca</a>
                  <span className="contact-hours">24/7 Response</span>
                </div>
                <div className="contact-method">
                  <div className="contact-method-icon">
                    <i className="fas fa-map-marker-alt"></i>
                  </div>
                  <h3>Head Office</h3>
                  <p>Visit our headquarters in Toronto</p>
                  <address className="contact-address">
                    123 Innovation Drive<br/>
                    Toronto, ON M5V 2T6<br/>
                    Canada
                  </address>
                </div>
              </div>
            </div>
          </section>
        );
      default:
        return (
          <>
            <Hero setCurrentPage={setCurrentPage} />
            <Features />
            <Services />
            <Pricing />
            <Testimonials />
          </>
        );
    }
  };

  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="App">
          <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
          <main>
            {renderPage()}
          </main>
          <Footer setCurrentPage={setCurrentPage} />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;