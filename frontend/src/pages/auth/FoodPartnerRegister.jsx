import React from 'react';
import { Link } from 'react-router-dom';
import './registration-pages.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const FoodPartnerRegister = () => {

  const navigate = useNavigate();
  
  const handleSubmit = (e) => { 
    e.preventDefault();

    const businessName = e.target.businessName.value;
    const contactName = e.target.contactName.value;
    const phone = e.target.phone.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const address = e.target.address.value;

    axios.post("http://localhost:3000/api/auth/food-partner/register", {
      name:businessName,
      contactName,
      phone,
      email,
      password,
      address
    }, { withCredentials: true })
      .then(response => {
        console.log(response.data);
        navigate("/create-food"); // Redirect to create food page after successful registration
      })
      .catch(error => {
        console.error("There was an error registering!", error);
      });
  };

  return (
    <div className="registration-page partner-registration-page">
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

      <main className="registration-main">
        <section className="registration-shell" aria-label="Food partner account registration">
          <aside className="registration-showcase partner-showcase">
            <span className="showcase-eyebrow">✿ &nbsp; Official Merchant Network</span>
            <h2>Partner with CraveCast</h2>
            <p className="showcase-description">
              Bring your culinary creations to thousands of local foodies through high-impact, sensory food reels.
            </p>
            <div className="showcase-image partner-showcase-image">
              <img
                src="https://lh3.googleusercontent.com/aida/AEtjO1V86bmKR3w-KGuOc1Q5T7A74wQVcCE5hIRrbfX_2M9E2uCtzwlWyijzKSc7cNbhpTPY2_oDNCDMJqU0-UlhjvEW1EVBgrglITuriOJOFZwfffDQSLMSStGrboh0eWgZTK5T6Yv6bdf_SB0zUR0oOaiPKg_L2aZolkV0tfCDoym-oZBmTP82ZmnMET7oU137VRXB9495zrRhRfm1yGRpgPHc7CD8RmieHYz_bgICfH--QsRpyplnFChAwfKd"
                alt="Artisan bistro chef serving freshly prepared dishes"
                fetchPriority="high"
              />
              <span className="showcase-image-caption"><span aria-hidden="true">▣</span> The Local Fork Bistro • Verified Kitchen</span>
            </div>
            <ul className="showcase-benefits">
              <li><span aria-hidden="true">♧</span>Reach hungry foodies daily</li>
              <li><span aria-hidden="true">▣</span>Zero setup fees</li>
              <li><span aria-hidden="true">▷</span>Interactive food video reels</li>
              <li><span aria-hidden="true">✓</span>Verified partner badge</li>
            </ul>
          </aside>

          <section className="registration-form-panel" aria-labelledby="partner-register-title">
            <div className="registration-form-heading">
              <div>
                <h1 id="partner-register-title">Partner sign up</h1>
                <p>Grow your business with our platform.</p>
              </div>
              <nav className="registration-switch" aria-label="Choose account type">
                <span>Switch:</span>
                <Link to="/user/register" className="registration-switch-link">User</Link>
                <Link to="/food-partner/register" className="registration-switch-link active-partner">▣ Food partner</Link>
              </nav>
            </div>

            <form className="registration-form partner-registration-form" onSubmit={handleSubmit} noValidate>
              <div className="registration-field">
                <label htmlFor="businessName">Business Name</label>
                <input id="businessName" name="businessName" placeholder="Tasty Bites" autoComplete="organization" />
              </div>
              <div className="registration-fields-row">
                <div className="registration-field">
                  <label htmlFor="contactName">Contact Name</label>
                  <input id="contactName" name="contactName" placeholder="Jane Doe" autoComplete="name" />
                </div>
                <div className="registration-field">
                  <label htmlFor="phone">Phone</label>
                  <input id="phone" name="phone" placeholder="+1 555 123 4567" autoComplete="tel" />
                </div>
              </div>
              <div className="registration-field">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" placeholder="business@example.com" autoComplete="email" />
              </div>
              <div className="registration-field">
                <label htmlFor="password">Password</label>
                <input id="password" name="password" type="password" placeholder="Create password" autoComplete="new-password" />
              </div>
              <div className="registration-field">
                <label htmlFor="address">Address</label>
                <input id="address" name="address" placeholder="123 Market Street" autoComplete="street-address" />
                <p className="registration-field-note">ⓘ &nbsp; Full address helps customers find you faster.</p>
              </div>
              <button className="registration-submit" type="submit">
                Create Partner Account <span aria-hidden="true">→</span>
              </button>
            </form>

            <div className="registration-signin">
              Already a partner? <Link to="/food-partner/login">Sign in <span aria-hidden="true">↗</span></Link>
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

export default FoodPartnerRegister;
