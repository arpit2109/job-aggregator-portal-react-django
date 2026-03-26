import React from 'react';

export default function Header() {
    return (
        <header className="header">
            <div className="header__content">
                <div className="header__logo">
                    <div className="header__icon">💼</div>
                    <div>
                        <h1 className="header__title">Job Aggregator</h1>
                        <p className="header__subtitle">Search jobs from multiple portals</p>
                    </div>
                </div>
                <div className="results__portals">
                    <span className="portal-badge">Indeed India</span>
                    <span className="portal-badge">TimesJobs</span>
                </div>
            </div>
        </header>
    );
}
