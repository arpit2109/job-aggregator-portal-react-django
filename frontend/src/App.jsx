import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import FindJobsPage from './pages/FindJobsPage';
import SignInPage from './pages/SignInPage';
import SignUpPage from './pages/SignUpPage';
import ProfilePage from './pages/ProfilePage';
import ManageScrapesPage from './pages/ManageScrapesPage';
import AboutPage from './pages/AboutPage';
import './index.css';

export default function App() {
    const [user, setUser] = useState(null);
    const [savedJobs, setSavedJobs] = useState([]);

    const handleLogin = (userData) => {
        setUser(userData);
    };

    const handleLogout = () => {
        setUser(null);
        setSavedJobs([]);
    };

    const handleUpdateUser = (updatedUser) => {
        setUser(updatedUser);
    };

    const handleSaveJob = (job) => {
        const isAlreadySaved = savedJobs.some(
            saved => saved.job_title === job.job_title && saved.company_name === job.company_name
        );

        if (isAlreadySaved) {
            setSavedJobs(savedJobs.filter(
                saved => !(saved.job_title === job.job_title && saved.company_name === job.company_name)
            ));
        } else {
            setSavedJobs([...savedJobs, job]);
        }
    };

    return (
        <BrowserRouter>
            <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
                <Navbar user={user} onLogout={handleLogout} />

                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route
                        path="/find-jobs"
                        element={
                            <FindJobsPage
                                savedJobs={savedJobs}
                                onSaveJob={handleSaveJob}
                            />
                        }
                    />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/signin" element={<SignInPage onLogin={handleLogin} />} />
                    <Route path="/signup" element={<SignUpPage onLogin={handleLogin} />} />
                    <Route
                        path="/profile"
                        element={
                            <ProfilePage
                                user={user}
                                savedJobs={savedJobs}
                                onUpdateUser={handleUpdateUser}
                            />
                        }
                    />
                    <Route path="/manage-scrapes" element={<ManageScrapesPage />} />
                </Routes>

                <Footer />
            </div>
        </BrowserRouter>
    );
}
