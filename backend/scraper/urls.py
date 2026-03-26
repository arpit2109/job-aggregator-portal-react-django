"""
URL configuration for the scraper app.
"""
from django.urls import path
from .views import (
    JobSearchView, JobExportView, HealthCheckView,
    DashboardStatsView, ScrapeLogsView, TriggerScrapeView
)
from .auth_views import (
    RegisterView, LoginView, UpdateProfileView, GetProfileView
)

urlpatterns = [
    # Job scraping endpoints
    path('search/', JobSearchView.as_view(), name='job-search'),
    path('export/json/', JobExportView.as_view(), name='job-export'),
    path('health/', HealthCheckView.as_view(), name='health-check'),
    path('dashboard/stats/', DashboardStatsView.as_view(), name='dashboard-stats'),
    path('dashboard/logs/', ScrapeLogsView.as_view(), name='scrape-logs'),
    path('dashboard/trigger/', TriggerScrapeView.as_view(), name='trigger-scrape'),
    
    # Authentication endpoints
    path('auth/register/', RegisterView.as_view(), name='register'),
    path('auth/login/', LoginView.as_view(), name='login'),
    path('auth/profile/', UpdateProfileView.as_view(), name='update-profile'),
    path('auth/profile/<int:user_id>/', GetProfileView.as_view(), name='get-profile'),
]
