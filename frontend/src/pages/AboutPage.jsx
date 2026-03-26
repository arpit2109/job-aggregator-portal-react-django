import React from 'react';

export default function AboutPage() {
    return (
        <div className="profile-page">
            <div className="profile-page__container">
                <div className="profile-page__header">
                    <h1 className="profile-page__title">About JobFlow</h1>
                    <p className="profile-page__subtitle">Your one-stop job aggregation platform.</p>
                </div>

                <div className="profile-card">
                    <h2 className="profile-card__title">Our Mission</h2>
                    <p style={{ color: '#64748b', lineHeight: 1.8 }}>
                        JobFlow aggregates job listings from multiple sources including Indeed India,
                        TimesJobs, and more. Our goal is to simplify your job search by bringing
                        all opportunities to one unified platform.
                    </p>
                </div>

                <div className="profile-card">
                    <h2 className="profile-card__title">Technology Stack</h2>
                    <div className="profile-card__grid">
                        <div>
                            <p className="profile-card__field-label">Frontend</p>
                            <p className="profile-card__field-value">React + Vite</p>
                        </div>
                        <div>
                            <p className="profile-card__field-label">Backend</p>
                            <p className="profile-card__field-value">Django + DRF</p>
                        </div>
                        <div>
                            <p className="profile-card__field-label">Scraping</p>
                            <p className="profile-card__field-value">BeautifulSoup</p>
                        </div>
                        <div>
                            <p className="profile-card__field-label">Output Format</p>
                            <p className="profile-card__field-value">JSON</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
