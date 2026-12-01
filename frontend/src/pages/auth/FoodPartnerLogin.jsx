import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './registration-pages.css';
import './login-pages.css';

const FoodPartnerLogin = () => {

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    const response = await axios.post("http://localhost:3000/api/auth/food-partner/login", {
      email,
      password
    }, { withCredentials: true });

    console.log(response.data);

    navigate("/create-food"); // Redirect to create food page after login

  };

  return (
    <div className="registration-page login-page partner-login-page">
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
        <span className="registration-header-badge"><span /> Merchant portal</span>
      </header>

      <main className="registration-main login-main">
        <section className="registration-shell login-shell partner-login-shell" aria-label="Food partner sign in">
          <aside className="registration-showcase login-showcase partner-login-showcase">
            <div className="login-showcase-copy">
              <span className="showcase-eyebrow">✿ &nbsp; Official Merchant Network</span>
              <h2>Welcome back, Partner</h2>
              <p className="showcase-description">
                Access your dashboard, manage menu reels, and track customer orders in real-time.
              </p>
              <div className="showcase-image login-showcase-image">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7nxdQaKVySXH1qQM4BcFDUejiHHzYpKuU4uviQoInD0oazF6goaS8Wn_Yy-XLM_e_yLTKYSy1BVH0bFvLp6FMnC6xEeqBfRN1sFxTR8nc7DE5IjEiS8ONyJiSUAG-IIvuocTlk3lLwoP2Wj748MxaHBBHPDzbD_goXwYEaRxi_2IoPr3u_LJWvngvPYSW-N0t09xhVFtl4doJfO9X64bQjdcVrQ-FQ48DEFPgQC85OyJD-AOHVkBFsQ"
                  alt="Chef at The Local Fork Bistro welcoming food lovers"
                  fetchPriority="high"
                />
                <span className="showcase-image-caption">
                  <span aria-hidden="true">▣</span> The Local Fork Bistro • Verified Kitchen
                </span>
              </div>
            </div>
            <ul className="showcase-benefits login-benefits partner-login-benefits">
              <li>
                <span aria-hidden="true">▥</span>
                <div><strong>Live order &amp; revenue analytics</strong><small>Instant metrics on your kitchen's daily sales.</small></div>
              </li>
              <li>
                <span aria-hidden="true">♧</span>
                <div><strong>Direct foodie engagement</strong><small>Interact with comments, ratings, and CraveLists.</small></div>
              </li>
              <li>
                <span aria-hidden="true">▷</span>
                <div><strong>Food reels &amp; seasonal promos</strong><small>Publish your dishes to nearby hungry diners.</small></div>
              </li>
            </ul>
            <div className="partner-trust-note">
              <span>Trusted by 4,200+ Kitchens</span>
              <span>♧ &nbsp; PCI-DSS Secure</span>
            </div>
          </aside>

          <section className="registration-form-panel login-form-panel" aria-labelledby="partner-login-title">
            <div className="login-panel-content">
              <div className="registration-form-heading login-form-heading">
                <div>
                  <h1 id="partner-login-title">Partner login</h1>
                  <p>Access your dashboard and manage orders.</p>
                </div>
                <nav className="registration-switch" aria-label="Choose sign-in type">
                  <Link to="/user/login" className="registration-switch-link">User</Link>
                  <Link to="/food-partner/login" className="registration-switch-link active-partner">Food partner</Link>
                </nav>
              </div>

              <form className="registration-form login-form" onSubmit={handleSubmit} noValidate>
                <div className="registration-field">
                  <label htmlFor="email">Business Email</label>
                  <input id="email" name="email" type="email" placeholder="business@example.com" autoComplete="email" />
                </div>
                <div className="registration-field">
                  <label htmlFor="password">Password</label>
                  <input id="password" name="password" type="password" placeholder="Password" autoComplete="current-password" />
                </div>
                <button className="registration-submit" type="submit">
                  Sign In to Dashboard <span aria-hidden="true">→</span>
                </button>
              </form>

              <div className="partner-support-note">
                <span aria-hidden="true">ⓘ</span>
                <span>Need partner support?</span>
                <span className="partner-support-label">Contact your merchant helpdesk →</span>
              </div>
            </div>

            <div className="registration-signin login-create-account">
              New partner? <Link to="/food-partner/register">Create an account <span aria-hidden="true">↗</span></Link>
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

export default FoodPartnerLogin;
