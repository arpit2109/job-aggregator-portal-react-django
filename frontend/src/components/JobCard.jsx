import React from 'react';

export default function JobCard({ job, onSelect, onBookmark, isBookmarked }) {
    const {
        job_title,
        company_name,
        location,
        salary_details,
        posted_date,
        experience_required,
        job_portal_name,
    } = job;

    // Get company initials
    const getInitials = (name) => {
        return name
            .split(' ')
            .map(word => word.charAt(0))
            .slice(0, 2)
            .join('')
            .toUpperCase();
    };

    return (
        <div className="job-card" onClick={() => onSelect(job)}>
            <div className="job-card__header">
                <div className="job-card__avatar">
                    {getInitials(company_name || 'NA')}
                </div>
                <div className="job-card__info">
                    <h3 className="job-card__title">{job_title}</h3>
                    <p className="job-card__company">{company_name}</p>
                </div>
                <button
                    className={`job-card__bookmark ${isBookmarked ? 'active' : ''}`}
                    onClick={(e) => {
                        e.stopPropagation();
                        onBookmark(job);
                    }}
                >
                    {isBookmarked ? '★' : '☆'}
                </button>
            </div>

            <div className="job-card__meta">
                <span className="job-card__meta-item">
                    📍 {location || 'Remote'}
                </span>
                <span className="job-card__meta-item">
                    💰 {salary_details || 'Not Disclosed'}
                </span>
                <span className="job-card__meta-item">
                    📅 {posted_date || 'Recently'}
                </span>
            </div>

            <div className="job-card__tags">
                {experience_required && (
                    <span className="job-card__tag">{experience_required}</span>
                )}
                <span className="job-card__tag job-card__tag--primary">
                    {job_portal_name}
                </span>
            </div>

            <p className="job-card__description">
                We are looking for a passionate individual to join our dynamic team. You will work on cutting-edge technologies to solve real-world problems...
            </p>
        </div>
    );
}
