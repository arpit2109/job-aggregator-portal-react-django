"""
Views for the job scraper API.
"""
import json
import os
from datetime import datetime
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.conf import settings

from .serializers import JobSearchSerializer, JobListingSerializer
from .scrapers.indeed_scraper import IndeedScraper
from .scrapers.timesjobs_scraper import TimesJobsScraper

import logging

logger = logging.getLogger(__name__)

# In-memory storage for scrape logs (in production, use database)
SCRAPE_LOGS = []
TOTAL_JOBS_SCRAPED = 0


class JobSearchView(APIView):
    """API endpoint to search jobs across multiple portals."""
    
    def post(self, request):
        """
        Search for jobs based on designation, location, and experience.
        
        Request body:
        {
            "designation": "Python Developer",
            "location": "Ahmedabad",
            "experience": "1-3 Years"
        }
        """
        serializer = JobSearchSerializer(data=request.data)
        
        if not serializer.is_valid():
            return Response({
                'error': 'Invalid input',
                'details': serializer.errors
            }, status=status.HTTP_400_BAD_REQUEST)
        
        designation = serializer.validated_data['designation']
        location = serializer.validated_data.get('location', '')
        experience = serializer.validated_data.get('experience', '')
        
        # Print to console for verification
        print("=" * 60)
        print(f"[JOB SEARCH REQUEST]")
        print(f"  Designation: {designation}")
        print(f"  Location: {location}")
        print(f"  Experience: {experience}")
        print(f"  Timestamp: {datetime.now().isoformat()}")
        print("=" * 60)
        
        logger.info(f"Searching jobs - Designation: {designation}, Location: {location}, Experience: {experience}")
        
        # Initialize scrapers
        scrapers = [
            IndeedScraper(),
            TimesJobsScraper(),
        ]
        
        all_jobs = []
        errors = []
        global TOTAL_JOBS_SCRAPED
        
        # Scrape from all portals
        for scraper in scrapers:
            try:
                jobs = scraper.scrape(designation, location, experience)
                all_jobs.extend(jobs)
                TOTAL_JOBS_SCRAPED += len(jobs)
                
                # Print scrape result to console
                print(f"[SCRAPE RESULT] {scraper.get_portal_name()}: Found {len(jobs)} jobs")
                
                # Add to scrape logs
                SCRAPE_LOGS.insert(0, {
                    'date': datetime.now().strftime('%Y-%m-%d %H:%M'),
                    'portal': scraper.get_portal_name(),
                    'jobs_found': len(jobs),
                    'status': 'success',
                    'search_query': designation
                })
                
                logger.info(f"Scraped {len(jobs)} jobs from {scraper.get_portal_name()}")
            except Exception as e:
                error_msg = f"Error scraping {scraper.get_portal_name()}: {str(e)}"
                print(f"[SCRAPE ERROR] {scraper.get_portal_name()}: {str(e)}")
                
                # Add failed log
                SCRAPE_LOGS.insert(0, {
                    'date': datetime.now().strftime('%Y-%m-%d %H:%M'),
                    'portal': scraper.get_portal_name(),
                    'jobs_found': 0,
                    'status': 'blocked',
                    'search_query': designation
                })
                
                logger.error(error_msg)
                errors.append(error_msg)
        
        # Keep only last 20 logs
        while len(SCRAPE_LOGS) > 20:
            SCRAPE_LOGS.pop()
        
        # Save results to JSON file
        self._save_to_json(all_jobs, designation, location, experience)
        
        print(f"[TOTAL] Found {len(all_jobs)} jobs across all portals")
        print("=" * 60)
        
        response_data = {
            'success': True,
            'total_jobs': len(all_jobs),
            'search_criteria': {
                'designation': designation,
                'location': location,
                'experience': experience,
            },
            'jobs': all_jobs,
            'portals_scraped': [s.get_portal_name() for s in scrapers],
        }
        
        if errors:
            response_data['warnings'] = errors
        
        return Response(response_data, status=status.HTTP_200_OK)
    
    def _save_to_json(self, jobs: list, designation: str, location: str, experience: str):
        """Save scraped jobs to JSON file."""
        try:
            output_dir = os.path.join(settings.BASE_DIR.parent, 'output')
            os.makedirs(output_dir, exist_ok=True)
            
            output_data = {
                'scraped_at': datetime.now().isoformat(),
                'search_criteria': {
                    'designation': designation,
                    'location': location,
                    'experience': experience,
                },
                'total_jobs': len(jobs),
                'jobs': jobs,
            }
            
            output_path = os.path.join(output_dir, 'jobs.json')
            with open(output_path, 'w', encoding='utf-8') as f:
                json.dump(output_data, f, indent=2, ensure_ascii=False)
            
            print(f"[FILE SAVED] {output_path}")
            logger.info(f"Saved {len(jobs)} jobs to {output_path}")
        except Exception as e:
            logger.error(f"Error saving jobs to JSON: {e}")


class JobExportView(APIView):
    """API endpoint to export jobs as JSON."""
    
    def get(self, request):
        """Get the latest exported jobs JSON file."""
        print("[EXPORT REQUEST] Getting jobs.json")
        try:
            output_path = os.path.join(settings.BASE_DIR.parent, 'output', 'jobs.json')
            
            if not os.path.exists(output_path):
                return Response({
                    'error': 'No jobs data found. Please perform a search first.'
                }, status=status.HTTP_404_NOT_FOUND)
            
            with open(output_path, 'r', encoding='utf-8') as f:
                data = json.load(f)
            
            print(f"[EXPORT SUCCESS] Returned {data.get('total_jobs', 0)} jobs")
            return Response(data, status=status.HTTP_200_OK)
        
        except Exception as e:
            logger.error(f"Error reading jobs JSON: {e}")
            return Response({
                'error': 'Error reading jobs data'
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


class HealthCheckView(APIView):
    """Health check endpoint."""
    
    def get(self, request):
        return Response({
            'status': 'healthy',
            'service': 'Job Aggregator API',
            'timestamp': datetime.now().isoformat(),
        }, status=status.HTTP_200_OK)


class DashboardStatsView(APIView):
    """API endpoint for dashboard statistics."""
    
    def get(self, request):
        print("=" * 60)
        print("[DASHBOARD STATS REQUEST]")
        print(f"  Total Jobs Scraped: {TOTAL_JOBS_SCRAPED}")
        print(f"  Total Logs: {len(SCRAPE_LOGS)}")
        print("=" * 60)
        
        # Calculate stats
        last_scrape = SCRAPE_LOGS[0]['date'] if SCRAPE_LOGS else 'Never'
        active_portals = len(set(log['portal'] for log in SCRAPE_LOGS if log['status'] == 'success'))
        total_portals = 2  # Indeed + TimesJobs
        
        return Response({
            'total_jobs_scraped': TOTAL_JOBS_SCRAPED,
            'last_scrape_run': last_scrape,
            'active_portals': f"{active_portals}/{total_portals}",
        }, status=status.HTTP_200_OK)


class ScrapeLogsView(APIView):
    """API endpoint to get scrape logs."""
    
    def get(self, request):
        print("=" * 60)
        print("[SCRAPE LOGS REQUEST]")
        print(f"  Returning {len(SCRAPE_LOGS)} logs")
        for log in SCRAPE_LOGS[:5]:
            print(f"    - {log['date']} | {log['portal']} | {log['jobs_found']} jobs | {log['status']}")
        print("=" * 60)
        
        return Response({
            'logs': SCRAPE_LOGS
        }, status=status.HTTP_200_OK)


class TriggerScrapeView(APIView):
    """API endpoint to manually trigger a scrape."""
    
    def post(self, request):
        designation = request.data.get('designation', 'Software Developer')
        location = request.data.get('location', '')
        
        print("=" * 60)
        print("[MANUAL SCRAPE TRIGGERED]")
        print(f"  Designation: {designation}")
        print(f"  Location: {location}")
        print(f"  Timestamp: {datetime.now().isoformat()}")
        print("=" * 60)
        
        global TOTAL_JOBS_SCRAPED
        
        scrapers = [
            IndeedScraper(),
            TimesJobsScraper(),
        ]
        
        results = []
        
        for scraper in scrapers:
            try:
                jobs = scraper.scrape(designation, location, '')
                job_count = len(jobs)
                TOTAL_JOBS_SCRAPED += job_count
                
                log_entry = {
                    'date': datetime.now().strftime('%Y-%m-%d %H:%M'),
                    'portal': scraper.get_portal_name(),
                    'jobs_found': job_count,
                    'status': 'success',
                    'search_query': designation
                }
                SCRAPE_LOGS.insert(0, log_entry)
                results.append(log_entry)
                
                print(f"[SCRAPE SUCCESS] {scraper.get_portal_name()}: {job_count} jobs")
                
            except Exception as e:
                log_entry = {
                    'date': datetime.now().strftime('%Y-%m-%d %H:%M'),
                    'portal': scraper.get_portal_name(),
                    'jobs_found': 0,
                    'status': 'blocked',
                    'search_query': designation
                }
                SCRAPE_LOGS.insert(0, log_entry)
                results.append(log_entry)
                
                print(f"[SCRAPE FAILED] {scraper.get_portal_name()}: {str(e)}")
        
        # Keep only last 20 logs
        while len(SCRAPE_LOGS) > 20:
            SCRAPE_LOGS.pop()
        
        print(f"[TRIGGER COMPLETE] Scraped from {len(scrapers)} portals")
        print("=" * 60)
        
        return Response({
            'success': True,
            'message': 'Scrape triggered successfully',
            'results': results
        }, status=status.HTTP_200_OK)

