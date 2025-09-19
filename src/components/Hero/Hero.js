import React, { useState, useEffect } from 'react';

const Hero = ({ setCurrentPage }) => {
  const [cropPrices, setCropPrices] = useState([]);
  const [propertyValue, setPropertyValue] = useState('');
  const [location, setLocation] = useState('');
  const [propertyType, setPropertyType] = useState('residential');
  const [isCalculating, setIsCalculating] = useState(false);
  const [valuationResult, setValuationResult] = useState(null);

  // Crop data for agricultural properties
  const cropTypes = [
    { name: 'Wheat', price: (Math.random() * 10 + 5).toFixed(2), change: (Math.random() * 4 - 2).toFixed(2) },
    { name: 'Canola', price: (Math.random() * 15 + 20).toFixed(2), change: (Math.random() * 4 - 2).toFixed(2) },
    { name: 'Barley', price: (Math.random() * 8 + 4).toFixed(2), change: (Math.random() * 4 - 2).toFixed(2) },
    { name: 'Oats', price: (Math.random() * 6 + 3).toFixed(2), change: (Math.random() * 4 - 2).toFixed(2) },
    { name: 'Corn', price: (Math.random() * 12 + 8).toFixed(2), change: (Math.random() * 4 - 2).toFixed(2) },
    { name: 'Soybeans', price: (Math.random() * 18 + 12).toFixed(2), change: (Math.random() * 4 - 2).toFixed(2) }
  ];

  useEffect(() => {
    setCropPrices(cropTypes);
    const interval = setInterval(() => {
      setCropPrices(cropTypes.map(crop => ({
        ...crop,
        price: (Math.random() * 10 + 5).toFixed(2),
        change: (Math.random() * 4 - 2).toFixed(2)
      })));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // AI-Powered Property Valuation Simulation
  const handlePropertyValuation = async (e) => {
    e.preventDefault();
    if (!location) return;

    setIsCalculating(true);
    
    // Simulate AI calculation delay
    setTimeout(() => {
      const baseValue = Math.floor(Math.random() * 500000) + 200000;
      const confidence = (Math.random() * 10 + 90).toFixed(1);
      
      setValuationResult({
        estimatedValue: baseValue.toLocaleString(),
        confidence: confidence,
        pricePerSqft: Math.floor(baseValue / (Math.random() * 1000 + 1000)),
        marketTrend: Math.random() > 0.5 ? 'increasing' : 'stable',
        lastUpdated: new Date().toLocaleDateString()
      });
      setIsCalculating(false);
    }, 2000);
  };

  return (
    <section className="hero enhanced-hero">
      <div className="hero-bg"></div>
      
      {/* Floating AI Indicators */}
      <div className="ai-indicators">
        <div className="ai-indicator">
          <i className="fas fa-brain"></i>
          <span>AI Engine Active</span>
        </div>
        <div className="ai-indicator">
          <i className="fas fa-database"></i>
          <span>Real-time Data</span>
        </div>
        <div className="ai-indicator">
          <i className="fas fa-shield-alt"></i>
          <span>95%+ Accuracy</span>
        </div>
      </div>

      <div className="container">
        <div className="hero-content">
          <div className="hero-main">
            <h1>Canada's First Real Estate Community Driven Valuation Platform</h1>
            <p>Leveraging AI and community intelligence to provide accurate property and crop valuations across Canada</p>
            
            {/* AI Property Valuation Tool */}
            <div className="property-valuation-tool">
              <h3><i className="fas fa-calculator"></i> Get Instant AI Property Valuation</h3>
              <form onSubmit={handlePropertyValuation} className="valuation-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Property Type</label>
                    <select 
                      value={propertyType} 
                      onChange={(e) => setPropertyType(e.target.value)}
                      className="form-select"
                    >
                      <option value="residential">Residential</option>
                      <option value="commercial">Commercial</option>
                      <option value="agricultural">Agricultural</option>
                      <option value="industrial">Industrial</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Location</label>
                    <input
                      type="text"
                      placeholder="Enter address or postal code"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="form-input"
                      required
                    />
                  </div>
                  <button 
                    type="submit" 
                    className="valuation-btn"
                    disabled={isCalculating}
                  >
                    {isCalculating ? (
                      <>
                        <i className="fas fa-spinner fa-spin"></i>
                        AI Calculating...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-magic"></i>
                        Get AI Valuation
                      </>
                    )}
                  </button>
                </div>
              </form>

              {/* Valuation Result */}
              {valuationResult && (
                <div className="valuation-result">
                  <div className="result-header">
                    <h4><i className="fas fa-check-circle"></i> AI Valuation Complete</h4>
                    <span className="confidence-badge">{valuationResult.confidence}% Confidence</span>
                  </div>
                  <div className="result-details">
                    <div className="main-value">
                      <span className="currency">CAD</span>
                      <span className="amount">${valuationResult.estimatedValue}</span>
                    </div>
                    <div className="result-metrics">
                      <div className="metric">
                        <i className="fas fa-chart-line"></i>
                        <span>Market Trend: {valuationResult.marketTrend}</span>
                      </div>
                      <div className="metric">
                        <i className="fas fa-calendar"></i>
                        <span>Updated: {valuationResult.lastUpdated}</span>
                      </div>
                    </div>
                  </div>
                  <button className="detailed-report-btn" onClick={() => setCurrentPage('services')}>
                    <i className="fas fa-file-alt"></i>
                    Get Detailed Report
                  </button>
                </div>
              )}
            </div>

            <div className="hero-buttons">
              <button 
                className="btn btn-primary" 
                onClick={() => setCurrentPage('services')}
              >
                <i className="fas fa-rocket"></i>
                Explore AI Services
              </button>
              <button 
                className="btn btn-outline" 
                onClick={() => setCurrentPage('pricing')}
              >
                <i className="fas fa-dollar-sign"></i>
                View Pricing
              </button>
            </div>
          </div>

          {/* Live Market Data */}
          <div className="market-data-section">
            {/* Live Crop Prices for Agricultural */}
            {propertyType === 'agricultural' && cropPrices.length > 0 && (
              <div className="crop-prices">
                <h3><i className="fas fa-seedling"></i> Live Agricultural Prices (CAD/bushel)</h3>
                <div className="crop-prices-grid">
                  {cropPrices.map((crop, index) => (
                    <div key={crop.name} className="crop-price-card">
                      <div className="crop-name">{crop.name}</div>
                      <div className="crop-price">${crop.price}</div>
                      <div className={`crop-change ${parseFloat(crop.change) >= 0 ? 'positive' : 'negative'}`}>
                        {parseFloat(crop.change) >= 0 ? '+' : ''}{crop.change}%
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Market Statistics */}
            <div className="market-stats">
              <h3><i className="fas fa-chart-bar"></i> Market Statistics</h3>
              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-number">50K+</div>
                  <div className="stat-label">Properties Valued</div>
                  <div className="stat-icon"><i className="fas fa-home"></i></div>
                </div>
                <div className="stat-card">
                  <div className="stat-number">2.5M+</div>
                  <div className="stat-label">Acres Assessed</div>
                  <div className="stat-icon"><i className="fas fa-map"></i></div>
                </div>
                <div className="stat-card">
                  <div className="stat-number">1,200+</div>
                  <div className="stat-label">Active Users</div>
                  <div className="stat-icon"><i className="fas fa-users"></i></div>
                </div>
                <div className="stat-card">
                  <div className="stat-number">99.8%</div>
                  <div className="stat-label">Accuracy Rate</div>
                  <div className="stat-icon"><i className="fas fa-bullseye"></i></div>
                </div>
              </div>
            </div>

            {/* Community Network Display */}
            <div className="community-network">
              <h3><i className="fas fa-network-wired"></i> Community Network</h3>
              <div className="network-info">
                <div className="network-stat">
                  <span className="network-number">1,247</span>
                  <span className="network-label">Active Contributors</span>
                </div>
                <div className="network-stat">
                  <span className="network-number">15,892</span>
                  <span className="network-label">Data Points Shared</span>
                </div>
                <div className="network-rewards">
                  <i className="fas fa-gift"></i>
                  <span>Earn rewards by contributing market data</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;