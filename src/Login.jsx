import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, Check, ArrowRight, CheckCircle2 } from 'lucide-react';
import logoImg from './assets/logo.png';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  
  // Validation and process states
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Auto-fill demo credentials helper
  const handleAutoFill = () => {
    setEmail('admin@mindbridges.com');
    setPassword('password123');
    setErrors({});
  };

  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) {
      newErrors.email = 'Email address is required';
    } else if (!emailRegex.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters long';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate API authorization round-trip
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  const handleProceed = () => {
    setIsSuccess(false);
    navigate('/dashboard'); // Navigate to dashboard route
  };

  return (
    <>
      <div className="login-card">
        {/* Header Title Section */}
        <div className="login-header">
          <img src={logoImg} alt="Mind Bridges Logo" className="brand-logo" />
          <div className="brand-title-small">MIND BRIDGES</div>
          <p className="brand-subtitle">Enter your credentials to sign in</p>
        </div>

        {/* Login form */}
        <form onSubmit={handleSubmit} noValidate>
          {/* Email Form Field */}
          <div className="form-group">
            <label className="form-label" htmlFor="email-input">Email Address</label>
            <div className="input-wrapper">
              <Mail className="input-icon" size={16} />
              <input
                id="email-input"
                type="email"
                className="login-input"
                placeholder="you@mindbridges.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors(prev => ({ ...prev, email: '' }));
                }}
              />
            </div>
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>

          {/* Password Form Field */}
          <div className="form-group">
            <label className="form-label" htmlFor="password-input">Password</label>
            <div className="input-wrapper">
              <Lock className="input-icon" size={16} />
              <input
                id="password-input"
                type={showPassword ? 'text' : 'password'}
                className="login-input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) setErrors(prev => ({ ...prev, password: '' }));
                }}
              />
              <button
                type="button"
                className="password-toggle-btn"
                onClick={() => setShowPassword(!showPassword)}
                title={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.password && <span className="error-text">{errors.password}</span>}
          </div>

          {/* Remember Me and Forgot Password links */}
          <div className="helper-row">
            <div className="remember-me" onClick={() => setRememberMe(!rememberMe)}>
              <div className={`checkbox-custom ${rememberMe ? 'checked' : ''}`}>
                {rememberMe && <Check size={12} color="#fff" strokeWidth={3} />}
              </div>
              <span>Remember me</span>
            </div>
            <a href="#forgot" className="forgot-link" onClick={(e) => e.preventDefault()}>
              Forgot Password?
            </a>
          </div>

          {/* Submit Sign In button */}
          <button type="submit" className="submit-btn" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <div className="spinner" />
                <span>Signing In...</span>
              </>
            ) : (
              <>
                <span>Sign In</span>
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </form>

        {/* Footer info links */}
        <div className="login-footer">
          Don't have an account? 
          <a href="#signup" className="signup-link" onClick={(e) => e.preventDefault()}>
            Sign up
          </a>
        </div>

        {/* Helper note for demo */}
        <div style={{ marginTop: '1.5rem', textAlign: 'center', borderTop: '1px solid #f1f5f9', paddingTop: '1rem' }}>
          <button 
            onClick={handleAutoFill} 
            style={{ 
              background: 'transparent', 
              border: 'none', 
              color: 'var(--text-secondary)', 
              fontSize: '0.75rem', 
              textDecoration: 'underline', 
              cursor: 'pointer',
              fontWeight: '500'
            }}
          >
            Click here to auto-fill demo credentials
          </button>
        </div>
      </div>

      {/* Success Modal Notification */}
      {isSuccess && (
        <div className="success-overlay">
          <div className="success-modal">
            <div className="success-icon-container">
              <CheckCircle2 size={28} />
            </div>
            <h3 className="success-title">Login Successful</h3>
            <p className="success-desc">
              Welcome back to <strong>Mind Bridges</strong>! You have successfully signed into your workspace.
            </p>
            <button className="close-btn" onClick={handleProceed}>
              Proceed to Space
            </button>
          </div>
        </div>
      )}
    </>
  );
}
