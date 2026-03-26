import React, { useState, useEffect } from 'react';
import { updateProfile } from '../services/api';

export default function ProfilePage({ user, savedJobs, onUpdateUser }) {
    const [isEditingName, setIsEditingName] = useState(false);
    const [editName, setEditName] = useState('');
    const [isEditingEmail, setIsEditingEmail] = useState(false);
    const [editEmail, setEditEmail] = useState('');
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState('');

    // Sync local state when user changes
    useEffect(() => {
        setEditName(user?.name || '');
        setEditEmail(user?.email || '');
    }, [user]);

    const handleSaveName = async () => {
        if (!editName.trim()) return;
        setSaving(true);
        setMessage('');

        try {
            const response = await updateProfile(user.id, editName.trim(), user.email);
            onUpdateUser({
                ...user,
                name: response.user.full_name
            });
            setMessage('Name updated successfully!');
            setIsEditingName(false);
        } catch (err) {
            setMessage('Failed to update name: ' + err.message);
        } finally {
            setSaving(false);
        }
    };

    const handleSaveEmail = async () => {
        if (!editEmail.trim()) return;
        setSaving(true);
        setMessage('');

        try {
            const response = await updateProfile(user.id, user.name, editEmail.trim());
            onUpdateUser({
                ...user,
                email: response.user.email
            });
            setMessage('Email updated successfully!');
            setIsEditingEmail(false);
        } catch (err) {
            setMessage('Failed to update email: ' + err.message);
        } finally {
            setSaving(false);
        }
    };

    const handleCancelName = () => {
        setEditName(user?.name || '');
        setIsEditingName(false);
    };

    const handleCancelEmail = () => {
        setEditEmail(user?.email || '');
        setIsEditingEmail(false);
    };

    if (!user) {
        return (
            <div className="profile-page">
                <div className="profile-page__container">
                    <div className="profile-card" style={{ textAlign: 'center', padding: '3rem' }}>
                        <p style={{ color: '#64748b', marginBottom: '1rem' }}>
                            Please sign in to view your profile.
                        </p>
                        <a href="/signin" className="btn btn--primary">Sign In</a>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="profile-page">
            <div className="profile-page__container">
                <div className="profile-page__header">
                    <h1 className="profile-page__title">My Profile</h1>
                    <p className="profile-page__subtitle">Manage your saved jobs and account settings.</p>
                </div>

                {message && (
                    <div style={{
                        background: message.includes('Failed') ? '#fee2e2' : '#dcfce7',
                        color: message.includes('Failed') ? '#dc2626' : '#16a34a',
                        padding: '0.75rem 1rem',
                        borderRadius: '8px',
                        marginBottom: '1rem',
                        fontSize: '0.875rem'
                    }}>
                        {message}
                    </div>
                )}

                <div className="profile-card">
                    <h2 className="profile-card__title">User Information</h2>
                    <div className="profile-card__grid">
                        {/* Full Name Field */}
                        <div>
                            <p className="profile-card__field-label">Full name</p>
                            {isEditingName ? (
                                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
                                    <input
                                        type="text"
                                        className="form-input"
                                        value={editName}
                                        onChange={(e) => setEditName(e.target.value)}
                                        style={{ flex: 1, minWidth: '150px', maxWidth: '250px' }}
                                        autoFocus
                                    />
                                    <button
                                        className="btn btn--primary"
                                        onClick={handleSaveName}
                                        disabled={saving}
                                    >
                                        {saving ? 'Saving...' : 'Save'}
                                    </button>
                                    <button className="btn btn--secondary" onClick={handleCancelName}>
                                        Cancel
                                    </button>
                                </div>
                            ) : (
                                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                                    <p className="profile-card__field-value">{user.name}</p>
                                    <button
                                        className="btn btn--text"
                                        onClick={() => setIsEditingName(true)}
                                        style={{ color: '#4A7CFF', fontSize: '0.875rem' }}
                                    >
                                        Edit
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Email Field */}
                        <div>
                            <p className="profile-card__field-label">Email address</p>
                            {isEditingEmail ? (
                                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
                                    <input
                                        type="email"
                                        className="form-input"
                                        value={editEmail}
                                        onChange={(e) => setEditEmail(e.target.value)}
                                        style={{ flex: 1, minWidth: '150px', maxWidth: '250px' }}
                                        autoFocus
                                    />
                                    <button
                                        className="btn btn--primary"
                                        onClick={handleSaveEmail}
                                        disabled={saving}
                                    >
                                        {saving ? 'Saving...' : 'Save'}
                                    </button>
                                    <button className="btn btn--secondary" onClick={handleCancelEmail}>
                                        Cancel
                                    </button>
                                </div>
                            ) : (
                                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                                    <p className="profile-card__field-value">{user.email}</p>
                                    <button
                                        className="btn btn--text"
                                        onClick={() => setIsEditingEmail(true)}
                                        style={{ color: '#4A7CFF', fontSize: '0.875rem' }}
                                    >
                                        Edit
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="profile-card">
                    <h2 className="profile-card__title">Saved Jobs ({savedJobs.length})</h2>
                    {savedJobs.length > 0 ? (
                        <div className="job-list">
                            {savedJobs.map((job, index) => (
                                <div key={index} style={{ padding: '1rem 0', borderBottom: '1px solid #e2e8f0' }}>
                                    <h3 style={{ color: '#4A7CFF', marginBottom: '0.25rem', fontSize: '1rem' }}>{job.job_title}</h3>
                                    <p style={{ color: '#64748b', fontSize: '0.875rem' }}>{job.company_name} • {job.location}</p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="saved-jobs__empty">No saved jobs yet. Go find some work!</p>
                    )}
                </div>
            </div>
        </div>
    );
}
