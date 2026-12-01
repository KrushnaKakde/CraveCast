import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './registration-pages.css';
import './login-pages.css';

const UserLogin = () => {

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    const response = await axios.post("http://localhost:3000/api/auth/user/login", {
      email,
      password
    }, { withCredentials: true });

    console.log(response.data);

    navigate("/"); // Redirect to home after login

  };

  return (
    <div className="registration-page login-page user-login-page">
      <header className="registration-header">
        <Link to="/register" className="registration-back-link">← Back to options</Link>
        <Link to="/" className="registration-brand" aria-label="CraveCast home">
          <span className="registration-brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M4 3l8 8m-5-8 5 5m5-5-5 8m2-3 6 13M4 3l8 8m-8 0h8" />
            </svg>
          </span>
          <span>Crave<span className="registration-brand-accent">Cast</span></span>
          <small>Food • Reels • Community</small>
        </Link>
        <span className="registration-header-badge"><span /> Foodie community</span>
      </header>

      <main className="registration-main login-main">
        <section className="registration-shell login-shell" aria-label="Foodie sign in">
          <aside className="registration-showcase login-showcase user-login-showcase">
            <div className="login-showcase-copy">
              <span className="showcase-eyebrow">Foodie Creator Network</span>
              <h2>Welcome back, food lover!</h2>
              <p className="showcase-description">
                Sign in to crave, watch trending food reels, and discover local bites.
              </p>
              <div className="showcase-image login-showcase-image">
                <img
                  src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=85"
                  alt="Foodie creator recording appetizing dishes"
                  fetchPriority="high"
                />
                <span className="showcase-image-caption">
                  <span aria-hidden="true">♥</span> Trending Craves • 14.2k active
                </span>
              </div>
            </div>
            <ul className="showcase-benefits login-benefits">
              <li><span aria-hidden="true">▷</span>Watch personalized food reels &amp; creators</li>
              <li><span aria-hidden="true">▮</span>Save favorite restaurants &amp; recipes</li>
              <li><span aria-hidden="true">♧</span>Connect with a passionate culinary community</li>
            </ul>
          </aside>

          <section className="registration-form-panel login-form-panel" aria-labelledby="user-login-title">
            <div className="login-panel-content">
              <div className="registration-form-heading login-form-heading">
                <div>
                  <h1 id="user-login-title">Welcome back</h1>
                  <p>Sign in to continue your food journey.</p>
                </div>
                <nav className="registration-switch" aria-label="Choose sign-in type">
                  <Link to="/user/login" className="registration-switch-link active-user">User</Link>
                  <Link to="/food-partner/login" className="registration-switch-link">Food partner</Link>
                </nav>
              </div>

              <form className="registration-form login-form" onSubmit={handleSubmit} noValidate>
                <div className="registration-field">
                  <label htmlFor="email">Email Address</label>
                  <input id="email" name="email" type="email" placeholder="you@example.com" autoComplete="email" />
                </div>
                <div className="registration-field">
                  <label htmlFor="password">Password</label>
                  <input id="password" name="password" type="password" placeholder="••••••••" autoComplete="current-password" />
                </div>
                <button className="registration-submit" type="submit">
                  Sign In <span aria-hidden="true">→</span>
                </button>
              </form>
            </div>

            <div className="registration-signin login-create-account">
              New here? <Link to="/user/register">Create account <span aria-hidden="true">→</span></Link>
            </div>
          </section>
        </section>
      </main>

      <footer className="registration-footer">
        © 2025 CraveCast Inc. All rights reserved. Food • Reels • Community
      </footer>
    </div>
  );
};

export default UserLogin;
