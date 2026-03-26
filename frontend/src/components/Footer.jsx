import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer__container">
                <div className="footer__grid">
                    <div className="footer__brand">
                        <div className="footer__logo">
                            <span className="footer__logo-icon">💼</span>
                            <span>JobFlow</span>
                        </div>
                        <p className="footer__description">
                            Aggregating the best opportunities from across the web into one simple interface.
                        </p>
                    </div>

                    <div className="footer__column">
                        <h4 className="footer__column-title">Product</h4>
                        <div className="footer__links">
                            <Link to="/find-jobs" className="footer__link">Search Jobs</Link>
                            <Link to="/" className="footer__link">Features</Link>
                            <Link to="/" className="footer__link">Pricing</Link>
                        </div>
                    </div>

                    <div className="footer__column">
                        <h4 className="footer__column-title">Company</h4>
                        <div className="footer__links">
                            <Link to="/about" className="footer__link">About</Link>
                            <Link to="/" className="footer__link">Blog</Link>
                            <Link to="/" className="footer__link">Careers</Link>
                        </div>
                    </div>

                    <div className="footer__column">
                        <h4 className="footer__column-title">Developer</h4>
                        <div className="footer__links">
                            <Link to="/" className="footer__link">API Docs</Link>
                            <Link to="/" className="footer__link">Integration Guide</Link>
                        </div>
                    </div>
                </div>

                <div className="footer__bottom">
                    <p className="footer__copyright">
                        © 2025 JobFlow Aggregator. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
