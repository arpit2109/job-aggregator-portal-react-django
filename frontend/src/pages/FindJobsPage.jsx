import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import FiltersSidebar from '../components/FiltersSidebar';
import JobCard from '../components/JobCard';
import JobModal from '../components/JobModal';
import { searchJobs, exportJobsJson } from '../services/api';

const JOBS_PER_PAGE = 10;

// Sample recent jobs to show by default
const SAMPLE_JOBS = [
    {
        job_title: 'Software Developer',
        company_name: 'TechFlow Solutions',
        location: 'Bangalore, India',
        salary_details: '₹8L - ₹15L',
        posted_date: 'Today',
        experience_required: '2-4 Years',
        job_portal_name: 'Indeed India',
        job_url: '#'
    },
    {
        job_title: 'Full Stack Developer',
        company_name: 'InnovateTech',
        location: 'Mumbai, India',
        salary_details: '₹10L - ₹18L',
        posted_date: 'Yesterday',
        experience_required: '3-5 Years',
        job_portal_name: 'TimesJobs',
        job_url: '#'
    },
    {
        job_title: 'Python Developer',
        company_name: 'DataDriven Inc',
        location: 'Hyderabad, India',
        salary_details: '₹6L - ₹12L',
        posted_date: '2 days ago',
        experience_required: '1-3 Years',
        job_portal_name: 'Indeed India',
        job_url: '#'
    },
    {
        job_title: 'React Developer',
        company_name: 'WebCraft Studios',
        location: 'Pune, India',
        salary_details: '₹7L - ₹14L',
        posted_date: '3 days ago',
        experience_required: '2-4 Years',
        job_portal_name: 'TimesJobs',
        job_url: '#'
    },
    {
        job_title: 'Backend Engineer',
        company_name: 'CloudScale',
        location: 'Chennai, India',
        salary_details: '₹12L - ₹20L',
        posted_date: 'This week',
        experience_required: '4-6 Years',
        job_portal_name: 'Indeed India',
        job_url: '#'
    },
    {
        job_title: 'Java Developer',
        company_name: 'Enterprise Solutions',
        location: 'Delhi, India',
        salary_details: '₹9L - ₹16L',
        posted_date: 'This week',
        experience_required: '3-5 Years',
        job_portal_name: 'TimesJobs',
        job_url: '#'
    },
    {
        job_title: 'DevOps Engineer',
        company_name: 'CloudNative Corp',
        location: 'Bangalore, India',
        salary_details: '₹15L - ₹25L',
        posted_date: 'This week',
        experience_required: '4-7 Years',
        job_portal_name: 'Indeed India',
        job_url: '#'
    },
    {
        job_title: 'Frontend Developer',
        company_name: 'PixelPerfect',
        location: 'Mumbai, India',
        salary_details: '₹6L - ₹12L',
        posted_date: 'This week',
        experience_required: '1-3 Years',
        job_portal_name: 'TimesJobs',
        job_url: '#'
    },
    {
        job_title: 'Data Scientist',
        company_name: 'AI Labs',
        location: 'Hyderabad, India',
        salary_details: '₹18L - ₹30L',
        posted_date: 'This week',
        experience_required: '3-5 Years',
        job_portal_name: 'Indeed India',
        job_url: '#'
    },
    {
        job_title: 'Mobile Developer',
        company_name: 'AppFactory',
        location: 'Pune, India',
        salary_details: '₹8L - ₹15L',
        posted_date: 'This week',
        experience_required: '2-4 Years',
        job_portal_name: 'TimesJobs',
        job_url: '#'
    },
    {
        job_title: 'Machine Learning Engineer',
        company_name: 'DeepTech AI',
        location: 'Bangalore, India',
        salary_details: '₹20L - ₹35L',
        posted_date: 'This week',
        experience_required: '4-6 Years',
        job_portal_name: 'Indeed India',
        job_url: '#'
    },
    {
        job_title: 'QA Engineer',
        company_name: 'TestFirst',
        location: 'Chennai, India',
        salary_details: '₹5L - ₹10L',
        posted_date: 'This week',
        experience_required: '1-3 Years',
        job_portal_name: 'TimesJobs',
        job_url: '#'
    }
];

export default function FindJobsPage({ savedJobs, onSaveJob }) {
    const [searchParams] = useSearchParams();
    const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
    const [location, setLocation] = useState(searchParams.get('location') || '');
    const [allJobs, setAllJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedJob, setSelectedJob] = useState(null);
    const [sortBy, setSortBy] = useState('relevance');
    const [currentPage, setCurrentPage] = useState(1);
    const [filters, setFilters] = useState({
        fullTime: false,
        contract: false,
        experience: '',
        datePosted: ''
    });

    // Fetch scraped jobs on mount
    useEffect(() => {
        fetchScrapedJobs();
    }, []);

    const fetchScrapedJobs = async () => {
        setLoading(true);
        try {
            const data = await exportJobsJson();
            if (data.jobs && data.jobs.length > 0) {
                setAllJobs(data.jobs);
            } else {
                setAllJobs(SAMPLE_JOBS);
            }
        } catch (error) {
            console.log('No scraped jobs found, showing sample jobs');
            setAllJobs(SAMPLE_JOBS);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = async (e) => {
        if (e) e.preventDefault();
        if (!searchQuery.trim()) {
            fetchScrapedJobs();
            setCurrentPage(1);
            return;
        }

        setLoading(true);
        try {
            const response = await searchJobs({
                designation: searchQuery,
                location: location,
                experience: filters.experience
            });
            const fetchedJobs = response.jobs || [];
            setAllJobs(fetchedJobs.length > 0 ? fetchedJobs : SAMPLE_JOBS);
            setCurrentPage(1);
        } catch (error) {
            console.error('Search error:', error);
            setAllJobs(SAMPLE_JOBS);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (searchParams.get('q')) {
            handleSearch();
        }
    }, []);

    const clearFilters = () => {
        setFilters({
            fullTime: false,
            contract: false,
            experience: '',
            datePosted: ''
        });
    };

    const isBookmarked = (job) => {
        return savedJobs.some(saved =>
            saved.job_title === job.job_title && saved.company_name === job.company_name
        );
    };

    // Pagination logic
    const totalPages = Math.ceil(allJobs.length / JOBS_PER_PAGE);
    const startIndex = (currentPage - 1) * JOBS_PER_PAGE;
    const endIndex = startIndex + JOBS_PER_PAGE;
    const currentJobs = allJobs.slice(startIndex, endIndex);

    const goToPage = (page) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    return (
        <div className="find-jobs">
            <div className="find-jobs__container">
                <FiltersSidebar
                    filters={filters}
                    onChange={setFilters}
                    onClear={clearFilters}
                />

                <div className="jobs-main">
                    <form className="jobs-search" onSubmit={handleSearch}>
                        <div className="jobs-search__input">
                            <span className="jobs-search__icon">🔍</span>
                            <input
                                type="text"
                                placeholder="Search title or company"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <div className="jobs-search__input">
                            <span className="jobs-search__icon">📍</span>
                            <input
                                type="text"
                                placeholder="Location"
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                            />
                        </div>
                        <button type="submit" className="btn btn--primary">
                            Search
                        </button>
                    </form>

                    <div className="jobs-header">
                        <span className="jobs-header__count">
                            Showing {startIndex + 1}-{Math.min(endIndex, allJobs.length)} of {allJobs.length} jobs
                        </span>
                        <div className="jobs-header__sort">
                            <span className="jobs-header__sort-label">Sort by:</span>
                            <select
                                className="jobs-header__sort-select"
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                            >
                                <option value="relevance">Relevance</option>
                                <option value="date">Date Posted</option>
                                <option value="salary">Salary</option>
                            </select>
                        </div>
                    </div>

                    {loading ? (
                        <div className="loading">
                            <div className="loading__spinner"></div>
                            <p className="loading__text">Loading jobs...</p>
                        </div>
                    ) : (
                        <>
                            <div className="job-list">
                                {currentJobs.map((job, index) => (
                                    <JobCard
                                        key={`${job.job_title}-${job.company_name}-${startIndex + index}`}
                                        job={job}
                                        onSelect={setSelectedJob}
                                        onBookmark={onSaveJob}
                                        isBookmarked={isBookmarked(job)}
                                    />
                                ))}
                            </div>

                            {/* Pagination */}
                            {totalPages > 1 && (
                                <div className="pagination">
                                    <button
                                        className="pagination__btn"
                                        onClick={() => goToPage(currentPage - 1)}
                                        disabled={currentPage === 1}
                                    >
                                        ← Previous
                                    </button>

                                    <div className="pagination__pages">
                                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                                            <button
                                                key={page}
                                                className={`pagination__page ${currentPage === page ? 'active' : ''}`}
                                                onClick={() => goToPage(page)}
                                            >
                                                {page}
                                            </button>
                                        ))}
                                    </div>

                                    <button
                                        className="pagination__btn"
                                        onClick={() => goToPage(currentPage + 1)}
                                        disabled={currentPage === totalPages}
                                    >
                                        Next →
                                    </button>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>

            {selectedJob && (
                <JobModal job={selectedJob} onClose={() => setSelectedJob(null)} />
            )}
        </div>
    );
}
