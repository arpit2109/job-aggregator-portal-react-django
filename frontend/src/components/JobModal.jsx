import React from 'react';

export default function JobModal({ job, onClose }) {
    if (!job) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <div className="modal__header">
                    <h2 className="modal__title">{job.job_title}</h2>
                    <button className="modal__close" onClick={onClose}>×</button>
                </div>

                <div className="modal__content">
                    <div className="modal__section">
                        <h3 className="modal__section-title">Responsibilities</h3>
                        <ul className="modal__list">
                            <li>Develop high-quality software design and architecture.</li>
                            <li>Identify, prioritize and execute tasks in the software development life cycle.</li>
                            <li>Develop tools and applications by producing clean, efficient code.</li>
                            <li>Automate tasks through appropriate tools and scripting.</li>
                        </ul>
                    </div>

                    <div className="modal__section">
                        <h3 className="modal__section-title">Requirements</h3>
                        <ul className="modal__list">
                            <li>Proven experience as a Software Engineer or similar role.</li>
                            <li>Experience with cloud computing (AWS, Azure, or GCP).</li>
                            <li>Excellent communication skills and teamwork abilities.</li>
                            <li>BSc/BA in Computer Science, Engineering or a related field.</li>
                        </ul>
                    </div>
                </div>

                <div className="modal__actions">
                    <a
                        href={job.job_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--primary btn--lg"
                        style={{ flex: 1 }}
                    >
                        Apply on {job.job_portal_name} ↗
                    </a>
                    <button className="btn btn--secondary btn--lg" style={{ flex: 1 }}>
                        Save for Later
                    </button>
                </div>
            </div>
        </div>
    );
}
