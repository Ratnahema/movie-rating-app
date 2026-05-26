import React, { useState, useEffect } from 'react';

import {
  FaEye,
  FaEyeSlash,
  FaFilm,
  FaGoogle
} from 'react-icons/fa';

import './Login.css';

import {
  signInWithPopup
} from 'firebase/auth';

import {
  auth,
  provider
} from '../firebase';

const Login = ({ onLogin }) => {

  const [email, setEmail] = useState('');

  const [password, setPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);

  const [error, setError] = useState('');

  const [loading, setLoading] = useState(false);

  const [stars, setStars] = useState([]);

  // Generate stars
  useEffect(() => {

    const generated = Array.from(
      { length: 120 },
      (_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100 + 100,
        size: Math.random() * 3 + 1,
        duration: Math.random() * 8 + 4,
        delay: Math.random() * 6,
      })
    );

    setStars(generated);

  }, []);

  // Normal Login
  const handleSubmit = (e) => {

    e.preventDefault();

    setError('');

    if (!email.trim() || !password.trim()) {

      setError(
        'Please enter both email and password.'
      );

      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {

      setError(
        'Please enter a valid email address.'
      );

      return;
    }

    if (password.length < 4) {

      setError(
        'Password must be at least 4 characters.'
      );

      return;
    }

    setLoading(true);

    setTimeout(() => {

      setLoading(false);

      onLogin(email);

    }, 1200);
  };


const handleGoogleLogin = async () => {

  try {

    const result = await signInWithPopup(
      auth,
      provider
    );

    const user = result.user;

    console.log("Google User:", user);

    onLogin(user.email);

  } catch (error) {

    console.log("Google Error:", error);

    alert(error.message);

    setError("Google Sign In Failed");
  }
};

  return (

    <div className="login-wrapper">

      {/* Animated stars */}
      <div className="login-stars">

        {stars.map((s) => (

          <div
            key={s.id}
            className="login-star"
            style={{
              left: `${s.left}vw`,
              top: `${s.top}vh`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              animationDuration: `${s.duration}s`,
              animationDelay: `${s.delay}s`,
            }}
          />

        ))}

      </div>

      {/* Login Card */}
      <div className="login-card">

        {/* Logo */}
        <div className="login-logo">
          <FaFilm />
        </div>

        <h1 className="login-title">
          Trailer Watcher
        </h1>

        <p className="login-subtitle">
          Sign in to explore movies & trailers
        </p>

        {/* Form */}
        <form
          className="login-form"
          onSubmit={handleSubmit}
        >

          {/* Email */}
          <div className="input-group">

            <label htmlFor="email">
              Email
            </label>

            <input
              id="email"
              type="text"
              placeholder="you@example.com"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              autoComplete="email"
            />

          </div>

          {/* Password */}
          <div className="input-group">

            <label htmlFor="password">
              Password
            </label>

            <div className="password-wrapper">

              <input
                id="password"
                type={
                  showPassword
                    ? 'text'
                    : 'password'
                }
                placeholder="••••••••"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                autoComplete="current-password"
              />

              <button
                type="button"
                className="toggle-pw"
                onClick={() =>
                  setShowPassword((v) => !v)
                }
              >

                {showPassword
                  ? <FaEyeSlash />
                  : <FaEye />
                }

              </button>

            </div>

          </div>

          {/* Error */}
          {error && (
            <div className="login-error">
              {error}
            </div>
          )}

          {/* Normal Login Button */}
          <button
            type="submit"
            className="login-btn"
            disabled={loading}
          >

            {loading ? (

              <span className="btn-loading">

                <span className="spinner" />

                Signing In...

              </span>

            ) : (

              'Sign In'

            )}

          </button>

          {/* Google Login Button */}
          <button
            type="button"
            className="google-btn"
            onClick={handleGoogleLogin}
          >

            <FaGoogle />

            Continue with Google

          </button>

        </form>

        {/* Hint */}
        <p className="login-hint">

          Enter any valid email & password
          (4+ chars) to continue

        </p>

      </div>

    </div>
  );
};

export default Login;
