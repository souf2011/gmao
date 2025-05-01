import React, { useState } from 'react';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import '../styles/login.css';
import logo from '../assets/images/logo.png';
import axios from 'axios';

const loginSchema = z.object({
  username: z.string().min(1, { message: 'Username or email is required' }).email('Please enter a valid email'),
  password: z.string().min(8, { message: 'Password must be at least 8 characters' })
});

function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema)
  });

  const [error, setError] = useState(null);

  const onSubmit = async (data) => {
    try {
      // Obtenir le cookie CSRF
      await axios.get('http://127.0.0.1:8000/sanctum/csrf-cookie', {
        withCredentials: true,
      });

      // Envoyer la requête de login
      const response = await axios.post('http://127.0.0.1:8000/login', data, {
        withCredentials: true,
      });

      console.log('Login success:', response.data);
    } catch (err) {
      console.error('Login error:', err);
      setError('Login failed. Please check your credentials.');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <img src={logo} alt="SGTM Logo" className="logo" />
        <h2 className="login-subtitle">Connexion à votre compte</h2>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="form-fields">
            <div className="form-field">
              <input
                type="text"
                className="field-input"
                {...register('username')}
                placeholder="Enter your email"
              />
              {errors.username && (
                <p className="error-message">{errors.username.message}</p>
              )}
            </div>

            <div className="form-field">
              <input
                type="password"
                className="field-input"
                {...register('password')}
                placeholder="Enter your password"
              />
              {errors.password && (
                <p className="error-message">{errors.password.message}</p>
              )}
            </div>
          </div>

          <div className="forgot-password">
            <a href="#">Mot de passe oublié ?</a>
          </div>
          <button
            type="submit"
            className="login-button"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Chargement...' : 'Se connecter'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
