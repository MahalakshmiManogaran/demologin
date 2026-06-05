import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Folder, Code, MessageSquare, Settings, LayoutGrid, CheckCircle } from 'lucide-react';
import logoImg from './assets/logo.png';

export default function Dashboard() {
  const navigate = useNavigate();

  const handleSignOut = () => {
    navigate('/login');
  };

  const APPS = [
    { name: 'Documents Drive', desc: 'Manage file assets & documentation', icon: <Folder size={20} color="#0f172a" /> },
    { name: 'Developer Tools', desc: 'Access workspaces and IDE consoles', icon: <Code size={20} color="#0f172a" /> },
    { name: 'Team Channels', desc: 'Message boards and chats', icon: <MessageSquare size={20} color="#0f172a" /> },
    { name: 'System Settings', desc: 'Configure accounts & access keys', icon: <Settings size={20} color="#0f172a" /> },
  ];

  return (
    <div className="login-card" style={{ maxWidth: '480px' }}>
      {/* Header Section */}
      <div className="login-header" style={{ marginBottom: '1.75rem' }}>
        <img src={logoImg} alt="Mind Bridges Logo" className="brand-logo" style={{ maxHeight: '64px' }} />
        <div className="brand-title-small">MIND BRIDGES</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', background: '#ecfdf5', border: '1px solid #10b981', borderRadius: '9999px', padding: '0.25rem 0.75rem', marginTop: '0.5rem' }}>
          <CheckCircle size={14} color="#10b981" />
          <span style={{ fontSize: '0.7rem', color: '#065f46', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Secure Connected</span>
        </div>
      </div>

      <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
        <h2 style={{ fontSize: '1.15rem', fontWeight: '700', marginBottom: '0.5rem' }}>Welcome to your Space</h2>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
          Access your active tools, repositories, and directories below.
        </p>
      </div>

      {/* Grid of Apps */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.75rem' }}>
        {APPS.map((app, idx) => (
          <div 
            key={idx} 
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '1rem', 
              background: '#f8fafc', 
              border: '1px solid #e2e8f0', 
              borderRadius: '8px', 
              padding: '0.85rem 1rem', 
              cursor: 'pointer',
              transition: 'var(--transition-smooth)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--accent-color)';
              e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.02)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#e2e8f0';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <div style={{ background: '#f1f5f9', padding: '0.5rem', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {app.icon}
            </div>
            <div style={{ textAlign: 'left', flex: 1 }}>
              <div style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-primary)' }}>{app.name}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{app.desc}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Sign Out Button */}
      <button 
        type="button" 
        className="submit-btn" 
        onClick={handleSignOut}
        style={{ 
          background: 'transparent', 
          border: '1px solid #d1d5db', 
          color: 'var(--text-primary)', 
          boxShadow: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.5rem',
          margin: 0
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = '#f1f5f9';
          e.currentTarget.style.borderColor = 'var(--accent-color)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'transparent';
          e.currentTarget.style.borderColor = '#d1d5db';
        }}
      >
        <LogOut size={16} />
        <span>Sign Out</span>
      </button>
    </div>
  );
}
