import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function HomePage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [location, setLocation] = useState('');
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        navigate(`/find-jobs?q=${encodeURIComponent(searchQuery)}&location=${encodeURIComponent(location)}`);
    };

    return (
        <>
            {/* Hero Section */}
            <section className="hero">
                <div className="hero__container">
                    <div className="hero__content">
                        <h1 className="hero__title">
                            Data-driven job search<br />
                            <span className="hero__title-accent">made simple.</span>
                        </h1>
                        <p className="hero__description">
                            Aggregating thousands of job listings from LinkedIn, Indeed, and Glassdoor into one unified, clean interface. Stop tab switching. Start applying.
                        </p>

                        <form className="hero__search" onSubmit={handleSearch}>
                            <div className="hero__search-input">
                                <span className="hero__search-icon">🔍</span>
                                <input
                                    type="text"
                                    placeholder="Job title, keywords..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                            <div className="hero__search-divider"></div>
                            <div className="hero__search-input">
                                <span className="hero__search-icon">📍</span>
                                <input
                                    type="text"
                                    placeholder="City or 'Remote'"
                                    value={location}
                                    onChange={(e) => setLocation(e.target.value)}
                                />
                            </div>
                            <button type="submit" className="btn btn--primary">
                                Search
                            </button>
                        </form>
                    </div>

                    <div className="hero__image">
                        <div style={{
                            width: '100%',
                            maxWidth: '480px',
                            height: '320px',
                            background: 'linear-gradient(135deg, #f0f5ff 0%, #e8eeff 100%)',
                            borderRadius: '16px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#64748b',
                            fontSize: '1rem'
                        }}>
                            <div style={{ textAlign: 'center' }}>
                                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📊</div>
                                <p>Data Dashboard Preview</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features">
                <div className="features__container">
                    <h2 className="features__title">All your jobs in one place</h2>

                    <div className="features__grid">
                        <div className="feature-card">
                            <div className="feature-card__icon">📦</div>
                            <h3 className="feature-card__title">Multi-Source Scraping</h3>
                            <p className="feature-card__description">
                                We aggregate data from top portals like Indeed and LinkedIn so you don't have to visit 10 different sites.
                            </p>
                        </div>

                        <div className="feature-card">
                            <div className="feature-card__icon">⚡</div>
                            <h3 className="feature-card__title">Real-Time Updates</h3>
                            <p className="feature-card__description">
                                Our scraper runs continuously to ensure you see the freshest listings as soon as they are posted.
                            </p>
                        </div>

                        <div className="feature-card">
                            <div className="feature-card__icon">📥</div>
                            <h3 className="feature-card__title">Export Data</h3>
                            <p className="feature-card__description">
                                Developers can access our JSON API or export search results to CSV for personal analysis.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
