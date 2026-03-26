const API_BASE_URL = '/api';

/**
 * Search for jobs based on criteria
 */
export async function searchJobs(criteria) {
    const response = await fetch(`${API_BASE_URL}/search/`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(criteria),
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to search jobs');
    }

    return response.json();
}

/**
 * Export jobs as JSON
 */
export async function exportJobsJson() {
    const response = await fetch(`${API_BASE_URL}/export/json/`, {
        method: 'GET',
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to export jobs');
    }

    return response.json();
}

/**
 * Health check
 */
export async function healthCheck() {
    const response = await fetch(`${API_BASE_URL}/health/`, {
        method: 'GET',
    });

    return response.json();
}

/**
 * Get dashboard statistics
 */
export async function getDashboardStats() {
    const response = await fetch(`${API_BASE_URL}/dashboard/stats/`, {
        method: 'GET',
    });

    if (!response.ok) {
        throw new Error('Failed to fetch dashboard stats');
    }

    return response.json();
}

/**
 * Get scrape logs
 */
export async function getScrapeLogs() {
    const response = await fetch(`${API_BASE_URL}/dashboard/logs/`, {
        method: 'GET',
    });

    if (!response.ok) {
        throw new Error('Failed to fetch scrape logs');
    }

    return response.json();
}

/**
 * Trigger a manual scrape
 */
export async function triggerScrape(designation = 'Software Developer', location = '') {
    const response = await fetch(`${API_BASE_URL}/dashboard/trigger/`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ designation, location }),
    });

    if (!response.ok) {
        throw new Error('Failed to trigger scrape');
    }

    return response.json();
}

// ===== Authentication API =====

/**
 * Register a new user
 */
export async function registerUser(fullName, email, password) {
    const response = await fetch(`${API_BASE_URL}/auth/register/`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            full_name: fullName,
            email: email,
            password: password
        }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || 'Registration failed');
    }

    return data;
}

/**
 * Login user
 */
export async function loginUser(email, password) {
    const response = await fetch(`${API_BASE_URL}/auth/login/`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            email: email,
            password: password
        }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || 'Login failed');
    }

    return data;
}

/**
 * Update user profile
 */
export async function updateProfile(userId, fullName, email) {
    const response = await fetch(`${API_BASE_URL}/auth/profile/`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            user_id: userId,
            full_name: fullName,
            email: email
        }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || 'Profile update failed');
    }

    return data;
}

/**
 * Get user profile
 */
export async function getProfile(userId) {
    const response = await fetch(`${API_BASE_URL}/auth/profile/${userId}/`, {
        method: 'GET',
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || 'Failed to get profile');
    }

    return data;
}
