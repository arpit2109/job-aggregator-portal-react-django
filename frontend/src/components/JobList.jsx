import React from 'react';
import JobCard from './JobCard';

export default function JobList({ jobs, searchCriteria, portalsScraped, onExport }) {
    if (!jobs || jobs.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-state__icon">🔍</div>
                <h3 className="empty-state__title">No jobs found</h3>
                <p className="empty-state__description">
                    Try adjusting your search criteria or try a different designation.
                </p>
            </div>
        );
    }

    const handleExport = () => {
        const exportData = {
            scraped_at: new Date().toISOString(),
            search_criteria: searchCriteria,
            total_jobs: jobs.length,
            jobs: jobs,
        };

        const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'jobs.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    return (
        <section className="results">
            <div className="results__header">
                <div>
                    <h2 className="results__title">Search Results</h2>
                    <p className="results__count">
                        Found {jobs.length} jobs for "{searchCriteria?.designation}"
                        {searchCriteria?.location && ` in ${searchCriteria.location}`}
                    </p>
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
                    {portalsScraped && (
                        <div className="results__portals">
                            {portalsScraped.map(portal => (
                                <span key={portal} className="portal-badge">{portal}</span>
                            ))}
                        </div>
                    )}

                    <button className="btn btn--secondary" onClick={handleExport}>
                        📥 Export JSON
                    </button>
                </div>
            </div>

            <div className="job-list">
                {jobs.map((job, index) => (
                    <JobCard key={`${job.job_title}-${job.company_name}-${index}`} job={job} />
                ))}
            </div>
        </section>
    );
}
