import React, { useState } from 'react';
import { PERSONAS } from '../constants/roles';
import { ArrowRight, Truck } from 'lucide-react';
import clientLogo from '../assets/client-logo.png';
import './Login.css';

const Login = ({ onLogin }) => {
  const [selectedPersona, setSelectedPersona] = useState(PERSONAS[0]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [username, setUsername] = useState(PERSONAS[0].id + '@loadsmart.com');
  const [password, setPassword] = useState('password123');

  const handleTabChange = (persona) => {
    setSelectedPersona(persona);
    setUsername(persona.id + '@loadsmart.com');
    setPassword('password123');
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setIsAnimating(true);
    setTimeout(() => {
      onLogin(selectedPersona);
    }, 600);
  };

  return (
    <div className="login-container flex-center">
      <div className="login-background">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
      </div>
      
      <div className={`login-card glass-panel animate-fade-in ${isAnimating ? 'slide-out' : ''}`}>
        <div className="login-header">
          <img src={clientLogo} alt="Loadsmart Client Logo" style={{ height: '60px', marginBottom: '16px', maxWidth: '100%', objectFit: 'contain' }} />
          <h1 className="gradient-text">Loadsmart Platform</h1>
          <p>Transportation Operations System</p>
        </div>

        <div className="login-tabs">
          {PERSONAS.map(persona => (
            <button
              key={persona.id}
              type="button"
              className={`login-tab ${selectedPersona.id === persona.id ? 'active' : ''}`}
              onClick={() => handleTabChange(persona)}
            >
              {persona.name}
            </button>
          ))}
        </div>

        <form onSubmit={handleLoginSubmit} className="login-form">
          <div className="form-info-box">
            <p><strong>Persona Selected:</strong> {selectedPersona.name}</p>
            <p className="text-muted text-sm">{selectedPersona.description}</p>
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              className="input-field" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required 
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              className="input-field" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary login-btn">
              <span>Sign In as {selectedPersona.name}</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
