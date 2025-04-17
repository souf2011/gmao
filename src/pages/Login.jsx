import React, { useState } from 'react';
import '../styles/login.css';
import logo from '../assets/images/logo.png';

function Login() {
  const [activeField, setActiveField] = useState(null);

  return (
    <div className="login-container">
      <div className="login-card">
        <img src={logo} alt="SGTM Logo" className="logo" />
        <h2 className="login-subtitle">Connexion à votre compte</h2>
        
        <div className="form-fields">
          <div 
            className={`form-field ${activeField === 'username' ? 'active' : ''}`}
            onClick={() => setActiveField('username')}
          >
            <input 
              type="text" 
              className="field-input" 
              onFocus={() => setActiveField('username')}
              onBlur={() => setActiveField(null)}
            />
            <span className="field-label">Username, email</span>
          </div>

          <div 
            className={`form-field ${activeField === 'password' ? 'active' : ''}`}
            onClick={() => setActiveField('password')}
          >
            <input 
              type="password" 
              className="field-input" 
              onFocus={() => setActiveField('password')}
              onBlur={() => setActiveField(null)}
            />
            <span className="field-label">Password</span>
          </div>
        </div>

        <div className="forgot-password">
          <a href="#">Mot de passe oublié ?</a>
        </div>
        <button className="login-button">
          Se connecter
        </button>
      </div>
    </div>
  );
}

export default Login;