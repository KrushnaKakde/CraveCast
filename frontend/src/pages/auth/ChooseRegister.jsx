import React from 'react';
import { Link } from 'react-router-dom';
import './choose-register.css';

const foodieFeatures = [
  ['🔥', 'Watch Food Reels'],
  ['📍', 'Discover Local Gems'],
  ['⭐', 'Share Reviews'],
];

const partnerFeatures = [
  ['📈', 'Reach Hungry Foodies'],
  ['🎥', 'Video Storytelling'],
  ['💼', 'Zero Setup Fees'],
];

const ArrowIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="register-arrow">
    <path d="M5 12h14m-6-6 6 6-6 6" />
  </svg>
);

const ChooseRegister = () => {
  return (
    <div className="register-page">
      <div className="register-glow register-glow-warm" aria-hidden="true" />
      <div className="register-glow register-glow-green" aria-hidden="true" />
      <div className="register-glow register-glow-bottom" aria-hidden="true" />

      <div className="register-food-doodles" aria-hidden="true">
        <span className="food-doodle doodle-pizza">🍕</span>
        <span className="food-doodle doodle-burger">🍔</span>
        <span className="food-doodle doodle-bread">🥐</span>
        <span className="food-doodle doodle-fork">🍴</span>
        <span className="food-doodle doodle-noodles">🍜</span>
        <span className="food-doodle doodle-sparkle">✦</span>
      </div>

      <main className="register-main">
        <header className="register-header">
          <div className="register-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32">
              <path d="M8 15h17v7a3 3 0 0 1-3 3h-8a6 6 0 0 1-6-6v-4Z" />
              <path d="M25 17h2a3 3 0 0 0 3-3v-1M11 10c0-2-2-2-2-5m7 5c0-2-2-2-2-5m7 5c0-2-2-2-2-5" />
            </svg>
          </div>
          <Link to="/" className="register-brand" aria-label="CraveCast home">
            Crave<span>Cast</span>
          </Link>
          <p className="register-tagline">Food • Reels • Community</p>
          <h1>Register</h1>
          <p className="register-intro">Pick how you want to join the platform.</p>
        </header>

        <section className="register-options" aria-label="Choose an account type">
          <article className="register-card foodie-card">
            <div className="register-card-topline" aria-hidden="true" />
            <div className="register-card-badges">
              <span className="register-badge foodie-badge">
                <span className="badge-dot" />
                <span aria-hidden="true">☻</span>
                For food lovers
              </span>
              <span className="register-portal-label">Free member</span>
            </div>

            <div className="register-image-frame">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDnC1KTZAtZiviAZUpTXw7BCCEjS5JqqpVRsKMQCOHuT3G97OTEkxxwOl8ctZ5WU-wcH9Nj1pju4_n6SXyzSHNZ6GD37JjwaId7rLN78uYY2ytyr0Ct9R1VlpFzrQ0OMV-GSZ_AbN7GBbZmxwp-SkWAqbwDaPjjUvBon_7qu91pMo5IAQwvb4rgwduI8YB4KfCAx6EG07S6zNvU-KMweRczofNq8JDxY1ayXybsem3ikLwKV_Q5ZJcWUQ"
                alt="Foodie creator recording appetizing dishes"
                fetchPriority="high"
              />
              <span className="register-image-tag foodie-image-tag">
                <span aria-hidden="true">♥</span> Trending Craves
              </span>
            </div>

            <div className="register-card-content">
              <div>
                <h2>I'm a Foodie</h2>
                <p className="register-description">
                  Discover delicious food reels, explore new places and share your favourite food moments.
                </p>
                <ul className="register-features foodie-features">
                  {foodieFeatures.map(([icon, label]) => (
                    <li key={label}><span aria-hidden="true">{icon}</span>{label}</li>
                  ))}
                </ul>
              </div>
              <Link to="/user/register" className="register-cta foodie-cta">
                Create user account <ArrowIcon />
              </Link>
            </div>
          </article>

          <article className="register-card partner-card">
            <div className="register-card-topline" aria-hidden="true" />
            <div className="register-card-badges">
              <span className="register-badge partner-badge">
                <span className="badge-dot" />
                <span aria-hidden="true">▣</span>
                For food businesses
              </span>
              <span className="register-portal-label">Creator portal</span>
            </div>

            <div className="register-image-frame">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDS-a8D_ztSiTT_D63OAnh2lrX6SaCEF3jwkerJV0QQsaoYRPGD8FM07srkfHtrUMFcRvTyS9cPlYGtlAt4YEZTsd55RCfVGLeT7EF6wkySImN8YtzMV6j5qFCyu7c8qGHl6HzW-FWQOocCDBVJk6M73LofWauxKqjhZLNYAT_SHGXWJ0vAZ0NO6ZqBiTQVkDJ94r3_4KNND0_UPmlL4Z45ympifDuusBzYJqdsXOYbiuw4aRnhAiWOCQ"
                alt="Artisan bistro chef serving freshly prepared dishes"
                loading="lazy"
              />
              <span className="register-image-tag partner-image-tag">
                <span aria-hidden="true">✿</span> Verified Partners
              </span>
            </div>

            <div className="register-card-content">
              <div>
                <h2>I'm a Food Partner</h2>
                <p className="register-description">
                  Showcase your dishes, attract customers and grow your food business.
                </p>
                <ul className="register-features partner-features">
                  {partnerFeatures.map(([icon, label]) => (
                    <li key={label}><span aria-hidden="true">{icon}</span>{label}</li>
                  ))}
                </ul>
              </div>
              <Link to="/food-partner/register" className="register-cta partner-cta">
                Register your business <ArrowIcon />
              </Link>
            </div>
          </article>
        </section>

        <div className="register-signin">
          <div className="register-divider"><span>Quick access</span></div>
          <p className="register-signin-prompt">Already have an account?</p>
          <nav className="register-signin-links" aria-label="Sign in by account type">
            <Link to="/user/login" className="register-signin-link foodie-signin">
              <span className="register-signin-icon" aria-hidden="true">☺</span>
              Foodie sign in
              <span className="register-signin-arrow" aria-hidden="true">›</span>
            </Link>
            <Link to="/food-partner/login" className="register-signin-link partner-signin">
              <span className="register-signin-icon" aria-hidden="true">▣</span>
              Partner sign in
              <span className="register-signin-arrow" aria-hidden="true">›</span>
            </Link>
          </nav>
        </div>
      </main>

      <footer className="register-footer">
        <p>© 2025 CraveCast Inc. All rights reserved. Food • Reels • Community</p>
        <nav aria-label="Footer links">
          <a href="#privacy">Privacy Policy</a>
          <span aria-hidden="true">•</span>
          <a href="#terms">Terms of Service</a>
          <span aria-hidden="true">•</span>
          <a href="#help">Help</a>
        </nav>
      </footer>
    </div>
  );
};

export default ChooseRegister;
