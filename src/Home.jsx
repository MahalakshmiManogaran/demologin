import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowRight, Layers, Cpu, Shield, Globe, Terminal, Users, Key } from 'lucide-react';
import logoImg from './assets/logo.png';

export default function Home() {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate('/login');
  };

  const FEATURES = [
    { title: 'Integrated Ideation', desc: 'Bridge documentation and coding pipelines in one single workspace.', icon: <Layers size={18} color="#0f172a" /> },
    { title: 'Secure Environments', desc: 'Secure enterprise cloud protocols shield directory keys and databases.', icon: <Shield size={18} color="#0f172a" /> },
    { title: 'Distributed Access', desc: 'Collaborate with teams globally with zero-latency synchronization.', icon: <Globe size={18} color="#0f172a" /> }
  ];

  return (
    <div className="landing-glow-container">
      {/* Outer wrapper to center content and match layout constraint */}
      <div style={{ width: '100%', maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
        
        {/* Top Navigation Bar */}
        <header className="landing-header" style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          padding: '1.5rem 0',
          borderBottom: '1px solid #f1f5f9'
        }}>
          {/* Logo on Left */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '700', fontSize: '1.1rem', letterSpacing: '-0.02em', color: '#0f172a' }}>
            <img src={logoImg} alt="Mind Bridges Logo" style={{ height: '28px', width: 'auto', objectFit: 'contain' }} />
            MIND BRIDGES
          </div>

          {/* Center Navigation Links (Highnote visual aesthetic) */}
          <nav style={{ display: 'flex', gap: '2rem', alignItems: 'center' }} className="desktop-only-nav">
            <span style={{ fontSize: '0.85rem', fontWeight: '500', color: '#64748b', cursor: 'pointer' }}>Platform</span>
            <span style={{ fontSize: '0.85rem', fontWeight: '500', color: '#64748b', cursor: 'pointer' }}>Solutions</span>
            <span style={{ fontSize: '0.85rem', fontWeight: '500', color: '#64748b', cursor: 'pointer' }}>Pricing</span>
            <span style={{ fontSize: '0.85rem', fontWeight: '500', color: '#64748b', cursor: 'pointer' }}>Documentation</span>
          </nav>

          {/* Pill Sign In Button on Right */}
          <Link to="/login" className="nav-pill-btn">
            Sign In
          </Link>
        </header>

        {/* Hero Section Grid */}
        <section className="landing-hero hero-layout-grid">
          {/* Left Column: Core Heading, Desc & Action buttons */}
          <div className="hero-info-section">
            <h1 className="hero-title-main">
              Connecting Minds.<br />
              Building Secure Futures.
            </h1>
            
            <p className="hero-desc-main">
              Mind Bridges delivers enterprise-grade workspaces that sync your documentation, developer tools, and communication channels under a single secure gateway.
            </p>

            {/* CTA Pill Buttons */}
            <div className="hero-actions-left">
              <button 
                onClick={handleGetStarted}
                className="pill-btn-primary"
              >
                <span>Get Started Now</span>
                <ArrowRight size={16} />
              </button>
              <a 
                href="#features" 
                className="pill-btn-secondary"
              >
                Learn More
              </a>
            </div>
          </div>

          {/* Right Column: Floating Mock UI Dashboard panel */}
          <div className="hero-mockup-section">
            {/* The mock browser dashboard mockup */}
            <div className="mock-dashboard-panel">
              {/* Left sidebar */}
              <div className="mock-sidebar">
                <div className="mock-logo-dot">MB</div>
                <div className="mock-nav-item active" style={{ width: '80%', height: '8px' }} />
                <div className="mock-nav-item" style={{ width: '60%', height: '8px' }} />
                <div className="mock-nav-item" style={{ width: '70%', height: '8px' }} />
                <div className="mock-nav-item" style={{ width: '50%', height: '8px' }} />
              </div>
              
              {/* Right content view */}
              <div className="mock-main-content">
                <div className="mock-header-line" />
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {/* Mock Workspace items */}
                  <div className="mock-list-row">
                    <div className="mock-app-icon" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Terminal size={12} color="#94a3b8" />
                    </div>
                    <div className="mock-text-line-main">
                      <div className="mock-text-line-main" style={{ width: '80%' }} />
                      <div className="mock-text-line-sub" />
                    </div>
                    <div className="mock-badge-pill" style={{ background: '#ecfdf5' }} />
                  </div>
                  <div className="mock-list-row">
                    <div className="mock-app-icon" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Users size={12} color="#94a3b8" />
                    </div>
                    <div className="mock-text-line-main">
                      <div className="mock-text-line-main" style={{ width: '60%' }} />
                      <div className="mock-text-line-sub" />
                    </div>
                    <div className="mock-badge-pill" style={{ background: '#ecfdf5' }} />
                  </div>
                  <div className="mock-list-row">
                    <div className="mock-app-icon" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Key size={12} color="#94a3b8" />
                    </div>
                    <div className="mock-text-line-main">
                      <div className="mock-text-line-main" style={{ width: '75%' }} />
                      <div className="mock-text-line-sub" />
                    </div>
                    <div className="mock-badge-pill" style={{ background: '#e0f2fe' }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Mock overlay floating card (mimicking the credit card overlay) */}
            <div className="mock-overlay-card">
              <div className="mock-card-glow-dot" />
              <div className="mock-card-details">
                <span className="mock-card-title">Active Directory</span>
                <span className="mock-card-sub">Secure Connected</span>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section Grid */}
        <section id="features" className="landing-features features-layout-grid">
          {FEATURES.map((feat, idx) => (
            <div key={idx} className="feature-item-card">
              <div className="feature-icon-wrapper">
                {feat.icon}
              </div>
              <h3 className="feature-card-title">{feat.title}</h3>
              <p className="feature-card-desc">{feat.desc}</p>
            </div>
          ))}
        </section>

        {/* Clean Landing Footer */}
        <footer className="landing-footer landing-footer-main">
          Mind Bridges Technologies • All rights reserved
        </footer>
      </div>
    </div>
  );
}
