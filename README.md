# Job Aggregator Tool

A Python-based job scraping tool that collects job listings from multiple job portals based on user-selected filters and outputs the results in JSON format. It features a complete user authentication system, allowing users to save jobs and manage their profiles.

## 🎯 Features

- **Multi-Portal Search**: Scrapes jobs from Indeed India and TimesJobs.
- **Filter Options**: Search by designation, city/location, and experience level.
- **User Authentication**: Secure Sign-Up and Sign-In functionality for personalized experiences.
- **Profile & Job Management**: Users can save jobs to their profile and manage previous scrapes.
- **Modern UI**: React frontend with responsive design and routing (Pages: Home, Find Jobs, About, Profile, Manage Scrapes).
- **JSON Export**: Download search results as a JSON file.
- **RESTful API**: Django backend with clean API endpoints.

## 🛠 Technology Stack

### Backend
- **Python 3.x**
- **Django 4.2** - Web framework
- **Django REST Framework** - API development
- **BeautifulSoup4** - Web scraping
- **Requests** - HTTP library

### Frontend
- **React 18** - UI library
- **React Router DOM** - Frontend routing
- **Vite** - Build tool
- **Vanilla CSS** - Custom styling

## 📂 Project Structure

```
JobAggregator/
├── backend/
│   ├── manage.py
│   ├── requirements.txt
│   ├── db.sqlite3
│   ├── job_aggregator/
│   │   └── settings.py, urls.py, wsgi.py
│   └── scraper/
│       ├── models.py, views.py, urls.py, serializers.py
│       └── scrapers/ (base_scraper.py, indeed_scraper.py, timesjobs_scraper.py)
├── frontend/
│   ├── package.json
│   ├── vite.config.js
│   ├── index.html
│   └── src/
│       ├── App.jsx, main.jsx, index.css
│       ├── components/ (Header.jsx, Navbar.jsx, JobCard.jsx, Footer.jsx, etc.)
│       ├── pages/ (HomePage.jsx, FindJobsPage.jsx, SignInPage.jsx, ProfilePage.jsx, etc.)
│       └── services/api.js
├── output/
│   └── jobs.json
└── README.md
```

## 🚀 How to Run

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment (optional but recommended)
python -m venv venv
venv\Scripts\activate  # Windows
# source venv/bin/activate  # Linux/Mac

# Install dependencies
pip install -r requirements.txt

# Run migrations
python manage.py migrate

# Start server
python manage.py runserver
```

Backend runs at: `http://127.0.0.1:8000`

### 2. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend runs at: `http://localhost:5173` (or as configured by Vite, commonly port 5173 or 3000)

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/search/` | Search jobs with filters |
| GET | `/api/export/json/` | Get exported JSON |
| GET | `/api/health/` | Health check |

*(Note: Additional endpoints may exist for user authentication and saved jobs management.)*

## 🌐 Selected Job Portals

1. **Indeed India** (https://in.indeed.com) - Primary portal
2. **TimesJobs** (https://www.timesjobs.com) - Secondary portal

## ⚠️ Challenges & Solutions

1. **Anti-Scraping Measures**: Job portals may block requests. Solution: Added proper headers, delays, and fallback sample data.
2. **Dynamic Content**: Some portals use JavaScript. Solution: Used BeautifulSoup with multiple selector fallbacks.
3. **Rate Limiting**: Portals may rate limit. Solution: Added random delays between requests.

## 📄 License

This project is for educational purposes only.
