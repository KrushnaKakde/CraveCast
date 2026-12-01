import React from 'react';
import { Link } from 'react-router-dom';
import './registration-pages.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const UserRegister = () => {

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        const firstName = e.target.firstName.value;
        const lastName = e.target.lastName.value;
        const email = e.target.email.value;
        const password = e.target.password.value;


        const response = await axios.post("http://localhost:3000/api/auth/user/register", {
            fullName: firstName + " " + lastName,
            email,
            password
        },
        {
            withCredentials: true
        })

        console.log(response.data);

        navigate("/")

    };

    return (
        <div className="registration-page user-registration-page">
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

            <main className="registration-main">
                <section className="registration-shell" aria-label="Foodie account registration">
                    <aside className="registration-showcase user-showcase">
                        <span className="showcase-eyebrow">Foodie Creator Network</span>
                        <h2>Satisfy your deepest cravings in motion.</h2>
                        <p className="showcase-description">
                            Discover delicious food reels, secret local bites, and share your culinary journey.
                        </p>
                        <div className="showcase-image user-showcase-image">
                            <img
                                src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=85"
                                alt="Foodie enthusiast sharing delicious food reels"
                                fetchPriority="high"
                            />
                            <span className="showcase-image-caption"><span aria-hidden="true">♥</span> Foodie Spotlight • 14.2k Craves</span>
                        </div>
                        <ul className="showcase-benefits">
                            <li><span aria-hidden="true">▷</span>Watch trending food reels &amp; recipes</li>
                            <li><span aria-hidden="true">⌖</span>Discover secret local bites &amp; hidden gems</li>
                            <li><span aria-hidden="true">▧</span>Share mouth-watering photos &amp; reviews</li>
                            <li><span aria-hidden="true">♧</span>Follow your favorite chefs &amp; creators</li>
                        </ul>
                    </aside>

                    <section className="registration-form-panel" aria-labelledby="user-register-title">
                        <div className="registration-form-heading">
                            <div>
                                <h1 id="user-register-title">Create your account</h1>
                                <p>Join to explore and enjoy delicious meals.</p>
                            </div>
                            <nav className="registration-switch" aria-label="Choose account type">
                                <span>Switch:</span>
                                <Link to="/user/register" className="registration-switch-link active-user">User</Link>
                                <Link to="/food-partner/register" className="registration-switch-link">▣ Food partner</Link>
                            </nav>
                        </div>

                        <form className="registration-form" onSubmit={handleSubmit} noValidate>
                            <div className="registration-fields-row">
                                <div className="registration-field">
                                    <label htmlFor="firstName">First Name</label>
                                    <input id="firstName" name="firstName" placeholder="Jane" autoComplete="given-name" />
                                </div>
                                <div className="registration-field">
                                    <label htmlFor="lastName">Last Name</label>
                                    <input id="lastName" name="lastName" placeholder="Doe" autoComplete="family-name" />
                                </div>
                            </div>
                            <div className="registration-field">
                                <label htmlFor="email">Email Address</label>
                                <input id="email" name="email" type="email" placeholder="you@example.com" autoComplete="email" />
                            </div>
                            <div className="registration-field">
                                <label htmlFor="password">Password</label>
                                <input id="password" name="password" type="password" placeholder="Create a secure password" autoComplete="new-password" />
                            </div>
                            <button className="registration-submit" type="submit">
                                Create Foodie Account <span aria-hidden="true">→</span>
                            </button>
                        </form>

                        <div className="registration-signin">
                            Already have an account? <Link to="/user/login">Sign in <span aria-hidden="true">→</span></Link>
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

export default UserRegister;
