import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar({ user, onLogout }) {
    const location = useLocation();
    const [showDropdown, setShowDropdown] = useState(false);

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="navbar">
            <div className="navbar__container">
                <Link to="/" className="navbar__logo">
                    <span className="navbar__logo-icon">💼</span>
                    <span>JobFlow</span>
                </Link>

                <div className="navbar__nav">
                    <Link
                        to="/"
                        className={`navbar__link ${isActive('/') ? 'active' : ''}`}
                    >
                        Home
                    </Link>
                    <Link
                        to="/find-jobs"
                        className={`navbar__link ${isActive('/find-jobs') ? 'active' : ''}`}
                    >
                        Find Jobs
                    </Link>
                    <Link
                        to="/about"
                        className={`navbar__link ${isActive('/about') ? 'active' : ''}`}
                    >
                        About
                    </Link>
                </div>

                <div className="navbar__actions">
                    {user ? (
                        <div
                            className="navbar__user"
                            onClick={() => setShowDropdown(!showDropdown)}
                        >
                            <span className="navbar__avatar">
                                {user.name.charAt(0).toUpperCase()}
                            </span>
                            <span className="navbar__username">{user.name}</span>

                            {showDropdown && (
                                <div className="navbar__dropdown">
                                    <Link
                                        to="/profile"
                                        className="navbar__dropdown-item"
                                        onClick={() => setShowDropdown(false)}
                                    >
                                        My Profile
                                    </Link>
                                    <Link
                                        to="/manage-scrapes"
                                        className="navbar__dropdown-item"
                                        onClick={() => setShowDropdown(false)}
                                    >
                                        Manage Scrapes
                                    </Link>
                                    <button
                                        className="navbar__dropdown-item navbar__dropdown-item--danger"
                                        onClick={() => {
                                            onLogout();
                                            setShowDropdown(false);
                                        }}
                                    >
                                        Sign out
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <>
                            <Link to="/signin" className="btn btn--text">
                                Sign in
                            </Link>
                            <Link to="/signup" className="btn btn--primary">
                                Sign up
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}
