import React, { useState, useEffect } from 'react';
import { getDashboardStats, triggerScrape, exportJobsJson } from '../services/api';

// Fixed portal list - only update status, don't add new entries
const PORTALS = [
    { id: 'indeed', name: 'Indeed India', status: 'pending', jobs_found: 0, last_run: 'Never' },
    { id: 'timesjobs', name: 'TimesJobs', status: 'pending', jobs_found: 0, last_run: 'Never' },
];

export default function ManageScrapesPage() {
    const [stats, setStats] = useState({
        total_jobs_scraped: 0,
        last_scrape_run: 'Never',
        active_portals: '0/2'
    });
    const [portals, setPortals] = useState(PORTALS);
    const [loading, setLoading] = useState(true);
    const [triggering, setTriggering] = useState(false);

    // Fetch data on mount
    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        try {
            const statsRes = await getDashboardStats();
            setStats(statsRes);
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleTriggerScrape = async () => {
        setTriggering(true);

        // Reset portals to pending state
        setPortals(portals.map(p => ({ ...p, status: 'pending' })));

        try {
            const result = await triggerScrape('Software Developer', '');
            console.log('Scrape triggered:', result);

            // Update portal statuses based on results
            if (result.results) {
                const updatedPortals = portals.map(portal => {
                    const matchingResult = result.results.find(r =>
                        r.portal.toLowerCase().includes(portal.id.toLowerCase()) ||
                        portal.name.toLowerCase().includes(r.portal.toLowerCase())
                    );

                    if (matchingResult) {
                        return {
                            ...portal,
                            status: matchingResult.status,
                            jobs_found: matchingResult.jobs_found,
                            last_run: matchingResult.date
                        };
                    }
                    return portal;
                });
                setPortals(updatedPortals);
            }

            // Refresh stats
            await fetchData();
        } catch (error) {
            console.error('Error triggering scrape:', error);
            // Mark all as failed on error
            setPortals(portals.map(p => ({ ...p, status: 'blocked' })));
        } finally {
            setTriggering(false);
        }
    };

    const handleDownloadJson = async () => {
        try {
            const data = await exportJobsJson();
            const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'jobs.json';
            a.click();
            URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Error downloading JSON:', error);
            alert('No job data available. Please trigger a scrape first.');
        }
    };

    if (loading) {
        return (
            <div className="dashboard-page">
                <div className="loading">
                    <div className="loading__spinner"></div>
                    <p className="loading__text">Loading dashboard...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="dashboard-page">
            <div className="dashboard-page__container">
                <div className="dashboard-page__header">
                    <h1 className="dashboard-page__title">Admin Dashboard</h1>
                    <button
                        className="btn btn--primary"
                        onClick={handleTriggerScrape}
                        disabled={triggering}
                    >
                        {triggering ? '⏳ Scraping...' : '🔄 Trigger Scrape'}
                    </button>
                </div>

                <div className="stats-grid">
                    <div className="stat-card">
                        <p className="stat-card__label">Total Jobs Scraped</p>
                        <p className="stat-card__value">{stats.total_jobs_scraped.toLocaleString()}</p>
                    </div>
                    <div className="stat-card">
                        <p className="stat-card__label">Last Scrape Run</p>
                        <p className="stat-card__value">{stats.last_scrape_run}</p>
                    </div>
                    <div className="stat-card">
                        <p className="stat-card__label">Active Portals</p>
                        <p className="stat-card__value stat-card__value--blue">{stats.active_portals}</p>
                    </div>
                </div>

                <div className="logs-card">
                    <div className="logs-card__header">
                        <h2 className="logs-card__title">Portal Status</h2>
                        <button className="logs-card__download" onClick={handleDownloadJson}>
                            Download JSON
                        </button>
                    </div>

                    <table className="logs-table">
                        <thead>
                            <tr>
                                <th>Portal</th>
                                <th>Last Run</th>
                                <th>Jobs Found</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {portals.map((portal) => (
                                <tr key={portal.id}>
                                    <td>{portal.name}</td>
                                    <td style={{ color: '#64748b' }}>{portal.last_run}</td>
                                    <td>{portal.jobs_found}</td>
                                    <td>
                                        <span className={`status-badge status-badge--${portal.status === 'success' ? 'success' : portal.status === 'blocked' ? 'error' : 'pending'}`}>
                                            {portal.status === 'success' ? 'Success' : portal.status === 'blocked' ? 'Failed' : 'Pending'}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
