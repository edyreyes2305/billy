import { useState } from 'react'
import './App.css'

function App() {
  const [copied, setCopied] = useState(false)
  
  const copyAddress = () => {
    navigator.clipboard.writeText('J7Dx5yPbPD5e5BmrSvJyi4n4XRUR2kWqWYaxaSWdpump')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">
            <img src="/images/billy.jpg" alt="Billy Coin" className="logo-img" />
            <span className="logo-text">BILLY</span>
          </div>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#tokenomics">Tokenomics</a>
            <a href="#rewards">Rewards</a>
            <a href="#roadmap">Roadmap</a>
            <a href="#community">Community</a>
            <button className="cta-button"><a href="https://pump.fun/coin/J7Dx5yPbPD5e5BmrSvJyi4n4XRUR2kWqWYaxaSWdpump">Buy Now!</a></button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-image-container">
            <img src="/images/billy.jpg" alt="Billy Coin - Tribute to Shibetoshi Nakamoto" className="hero-image" />
          </div>
          <div className="hero-text">
            <h1 className="hero-title">
              <span className="gradient-text">$BILLY</span>
            </h1>
            <p className="hero-subtitle">
              A tribute to <strong>Shibetoshi Nakamoto</strong>
            </p>
            <p className="hero-description">
              Billy Coin is a memecoin created as a tribute to Shibetoshi Nakamoto, the creator of Dogecoin. 
              When he created Dogecoin, he didn't make much and could have become a millionaire. 
              We paid tribute with this coin, and Shibetoshi himself responded with gratitude! 🐕
            </p>
            <div className="hero-buttons">
              <button className="btn-primary"> <a href="https://pump.fun/coin/J7Dx5yPbPD5e5BmrSvJyi4n4XRUR2kWqWYaxaSWdpump">Buy Billy</a></button>
              <button className="btn-secondary"> <a href="https://x.com/i/communities/1993120687393751229">Join Comunnity</a></button>
            </div>
            <div className="contract-address">
              <p className="contract-label">Contract Address:</p>
              <div className="address-container">
                <code className="contract-code">J7Dx5yPbPD5e5BmrSvJyi4n4XRUR2kWqWYaxaSWdpump</code>
                <button className={`copy-button ${copied ? 'copied' : ''}`} onClick={copyAddress}>
                  {copied ? '✓ Copied!' : 'Copy'}
                </button>
              </div>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <div className="stat-value">$BILLY</div>
                <div className="stat-label">Token Symbol</div>
              </div>
              <div className="stat">
                <div className="stat-value">Burned</div>
                <div className="stat-label">Supply given to Shibetoshi</div>
              </div>
              <div className="stat">
                <div className="stat-value">Solana</div>
                <div className="stat-label">Network</div>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-decoration">
          <div className="floating-coin coin-1">🐕</div>
          <div className="floating-coin coin-2">💎</div>
          <div className="floating-coin coin-3">🚀</div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section about-section">
        <div className="container">
          <h2 className="section-title">About Billy Coin</h2>
          <div className="about-content">
            <div className="about-text">
              <p className="about-paragraph">
                Billy Coin was born from a powerful story. When <strong>Shibetoshi Nakamoto</strong> 
                created Dogecoin, he didn't profit much from it and could have become a millionaire. 
                His creation revolutionized the crypto space, yet he remained humble and true to the 
                "Do Only Good Everyday" philosophy.
              </p>
              <p className="about-paragraph">
                We created Billy Coin as a tribute to honor his legacy. The community reached out to 
                him on X (Twitter), and to our amazement, <strong>Shibetoshi Nakamoto himself responded</strong>, 
                expressing his gratitude for the tribute. Not only that, but he also <strong>burned the supply</strong> 
                of coins we sent him, showing his commitment to the community and the spirit of Dogecoin.
              </p>
              <p className="about-paragraph">
                This isn't just another memecoin—it's a story of recognition, gratitude, and the power 
                of community. Billy Coin represents our way of saying "thank you" to the man who gave 
                us Dogecoin, and his response made this project truly special.
              </p>
              <div className="about-features">
                <div className="feature">
                  <div className="feature-icon">🎯</div>
                  <div className="feature-text">
                    <h3>Community First</h3>
                    <p>Built by and for the community</p>
                  </div>
                </div>
                <div className="feature">
                  <div className="feature-icon">🔒</div>
                  <div className="feature-text">
                    <h3>Transparent</h3>
                    <p>Fully transparent and verifiable</p>
                  </div>
                </div>
                <div className="feature">
                  <div className="feature-icon">🚀</div>
                  <div className="feature-text">
                    <h3>To The Moon</h3>
                    <p>Mission: reach the moon together</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tokenomics Section */}
      <section id="tokenomics" className="section tokenomics-section">
        <div className="container">
          <h2 className="section-title">Tokenomics</h2>
          <div className="tokenomics-grid">
            <div className="tokenomics-card">
              <div className="card-icon">📊</div>
              <h3>Distribution</h3>
              <p>100% distributed to the community from day one. No pre-sale, no team reserves.</p>
            </div>
            <div className="tokenomics-card">
              <div className="card-icon">💎</div>
              <h3>Supply</h3>
              <p>Unlimited supply, following Dogecoin's original philosophy. Inflation is a feature, not a bug.</p>
            </div>
            <div className="tokenomics-card">
              <div className="card-icon">🔄</div>
              <h3>Liquidity</h3>
              <p>Locked and verified liquidity. The community can verify all transactions on the blockchain.</p>
            </div>
            <div className="tokenomics-card">
              <div className="card-icon">🎁</div>
              <h3>Rewards</h3>
              <p>Rewards for holders and active community participants. Much rewards, very nice!</p>
            </div>
          </div>
        </div>
      </section>

      {/* Rewards Section */}
      <section id="rewards" className="section rewards-section">
        <div className="container">
          <h2 className="section-title">🏆 Epic Rewards Program</h2>
          <p className="section-subtitle">
            Hold $BILLY tokens and compete for incredible prizes!
          </p>
          
          <div className="rewards-content">
            <div className="rewards-main-prize">
              <div className="prize-image-container">
                <img 
                  src="/images/honda.png" 
                  alt="Honda Civic 2016 - Grand Prize" 
                  className="prize-image"
                />
                <div className="prize-badge">GRAND PRIZE</div>
              </div>
              
              <div className="prize-details">
                <div className="prize-icon">🚗</div>
                <h3 className="prize-title">2016 Honda Civic</h3>
                <p className="prize-description">
                  The ultimate prize awaits! Accumulate enough $BILLY tokens and you could win 
                  a pristine 2016 Honda Civic. This isn't just a meme coin—it's your chance 
                  to drive away with a legendary ride!
                </p>
                
                <div className="prize-features">
                  <div className="prize-feature-item">
                    <span className="feature-check">✓</span>
                    <span>Reliable and fuel-efficient</span>
                  </div>
                  <div className="prize-feature-item">
                    <span className="feature-check">✓</span>
                    <span>Low mileage, excellent condition</span>
                  </div>
                  <div className="prize-feature-item">
                    <span className="feature-check">✓</span>
                    <span>Fully inspected and ready to drive</span>
                  </div>
                </div>
                
                <div className="prize-cta">
                  <p className="prize-cta-text">
                    <strong>Start stacking $BILLY now!</strong><br />
                    The more tokens you hold, the better your chances to win this amazing prize.
                  </p>
                  <button className="btn-primary">
                    <a href="https://pump.fun/coin/J7Dx5yPbPD5e5BmrSvJyi4n4XRUR2kWqWYaxaSWdpump">Buy $BILLY</a>
                  </button>
                </div>
              </div>
            </div>
            
            <div className="rewards-info-grid">
              <div className="rewards-info-card">
                <div className="info-icon">📊</div>
                <h4>How It Works</h4>
                <p>Hold a certain amount of $BILLY tokens to qualify for the drawing. More tokens = better odds!</p>
              </div>
              <div className="rewards-info-card">
                <div className="info-icon">🎯</div>
                <h4>Fair & Transparent</h4>
                <p>All winners are selected through a verifiable, on-chain random selection process.</p>
              </div>
              <div className="rewards-info-card">
                <div className="info-icon">🏅</div>
                <h4>More Prizes Coming</h4>
                <p>This is just the beginning! We have more epic rewards planned for our community.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap Section */}
      <section id="roadmap" className="section roadmap-section">
        <div className="container">
          <h2 className="section-title">Roadmap</h2>
          <div className="roadmap-timeline">
            <div className="roadmap-item">
              <div className="roadmap-phase">Phase 1</div>
              <h3>Launch</h3>
              <ul>
                <li>✅ Billy Coin launch</li>
                <li>✅ Community creation</li>
                <li>✅ DEX listings</li>
                <li>✅ Reached out to Shibetoshi on X</li>
              </ul>
            </div>
            <div className="roadmap-item">
              <div className="roadmap-phase">Phase 2</div>
              <h3>The Response</h3>
              <ul>
                <li>✅ Shibetoshi Nakamoto responded!</li>
                <li>✅ Expressed gratitude for the tribute</li>
                <li>✅ Burned the supply we sent him</li>
                <li>✅ Official recognition from the Dogecoin creator</li>
              </ul>
            </div>
            <div className="roadmap-item">
              <div className="roadmap-phase">Phase 3</div>
              <h3>Growth</h3>
              <ul>
                <li>🔜 Community expansion</li>
                <li>🔜 Strategic partnerships</li>
                <li>🔜 Marketing and awareness</li>
              </ul>
            </div>
            <div className="roadmap-item">
              <div className="roadmap-phase">Phase 4</div>
              <h3>To The Moon</h3>
              <ul>
                <li>🌙 Major exchange listings</li>
                <li>🌙 Global recognition</li>
                <li>🌙 Much wow, such moon!</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section id="community" className="section community-section">
        <div className="container">
          <h2 className="section-title">Join The Community</h2>
          <p className="section-subtitle">
            Join the Billy family and be part of this amazing community
          </p>
          <div className="community-links">
            <a href="#" className="community-link">
              <div className="community-icon">🐦</div>
              <span>Twitter</span>
            </a>
            <a href="#" className="community-link">
              <div className="community-icon">💬</div>
              <span>Telegram</span>
            </a>
            <a href="#" className="community-link">
              <div className="community-icon">📸</div>
              <span>Instagram</span>
            </a>
            <a href="#" className="community-link">
              <div className="community-icon">📘</div>
              <span>Discord</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <img src="/images/billy.jpg" alt="Billy Coin" className="footer-logo" />
              <span className="footer-logo-text">BILLY COIN</span>
              <p className="footer-tagline">
                Tribute to Shibetoshi Nakamoto
              </p>
            </div>
            <div className="footer-links">
              <div className="footer-column">
                <h4>Links</h4>
                <a href="#about">About</a>
                <a href="#tokenomics">Tokenomics</a>
                <a href="#rewards">Rewards</a>
                <a href="#roadmap">Roadmap</a>
              </div>
              <div className="footer-column">
                <h4>Community</h4>
                <a href="#community">Join Us</a>
                <a href="#">Telegram</a>
                <a href="#">Twitter</a>
              </div>
              <div className="footer-column">
                <h4>Legal</h4>
                <a href="#">Privacy Policy</a>
                <a href="#">Terms of Service</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2025 Billy Coin. Much love, very community, such honor. 🐕</p>
            <p className="disclaimer">
              *Billy Coin is a memecoin. Invest responsibly. Do Only Good Everyday.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
