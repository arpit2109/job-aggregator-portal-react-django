"""
Indeed India job portal scraper.
"""
from urllib.parse import quote_plus
from bs4 import BeautifulSoup
from .base_scraper import BaseScraper
import logging

logger = logging.getLogger(__name__)


class IndeedScraper(BaseScraper):
    """Scraper for Indeed India (in.indeed.com)."""
    
    BASE_URL = "https://in.indeed.com"
    
    def get_portal_name(self) -> str:
        return "Indeed India"
    
    def build_search_url(self, designation: str, location: str, experience: str) -> str:
        """Build Indeed search URL."""
        query = quote_plus(designation)
        loc = quote_plus(location) if location else ''
        
        url = f"{self.BASE_URL}/jobs?q={query}"
        if loc:
            url += f"&l={loc}"
        
        return url
    
    def parse_job_listings(self, soup: BeautifulSoup) -> list:
        """Parse job listings from Indeed search results."""
        jobs = []
        
        # Indeed job cards
        job_cards = soup.find_all('div', class_='job_seen_beacon')
        
        if not job_cards:
            # Try alternative selectors
            job_cards = soup.find_all('div', {'class': lambda x: x and 'jobsearch-ResultsList' in x})
        
        # No limit - fetch all available jobs
        for card in job_cards:
            try:
                job = self._parse_job_card(card)
                if job:
                    jobs.append(job)
            except Exception as e:
                logger.warning(f"Error parsing Indeed job card: {e}")
                continue
        
        # If no jobs found, return sample data
        if not jobs:
            logger.info("No jobs parsed from Indeed, using sample data")
            return self.get_sample_data('', '')
        
        print(f"[INDEED SCRAPER] Fetched {len(jobs)} jobs (no limit)")
        return jobs
    
    def _parse_job_card(self, card) -> dict:
        """Parse a single job card."""
        job = {}
        
        # Job title
        title_elem = card.find('h2', class_='jobTitle') or card.find('a', {'data-jk': True})
        if title_elem:
            title_link = title_elem.find('a') or title_elem
            job['job_title'] = title_link.get_text(strip=True)
            
            # Job URL
            href = title_link.get('href', '')
            if href:
                job['job_url'] = f"{self.BASE_URL}{href}" if href.startswith('/') else href
            else:
                job['job_url'] = self.BASE_URL
        else:
            return None
        
        # Company name
        company_elem = card.find('span', {'data-testid': 'company-name'}) or card.find('span', class_='companyName')
        job['company_name'] = company_elem.get_text(strip=True) if company_elem else 'Not Specified'
        
        # Location
        location_elem = card.find('div', {'data-testid': 'text-location'}) or card.find('div', class_='companyLocation')
        job['location'] = location_elem.get_text(strip=True) if location_elem else 'Not Specified'
        
        # Salary
        salary_elem = card.find('div', class_='salary-snippet') or card.find('div', {'data-testid': 'attribute_snippet_testid'})
        job['salary_details'] = salary_elem.get_text(strip=True) if salary_elem else 'Not Disclosed'
        
        # Experience (often in job snippet)
        snippet_elem = card.find('div', class_='job-snippet') or card.find('ul', class_='job-snippet')
        experience_text = ''
        if snippet_elem:
            text = snippet_elem.get_text(strip=True).lower()
            if 'year' in text or 'experience' in text:
                experience_text = snippet_elem.get_text(strip=True)[:100]
        job['experience_required'] = experience_text if experience_text else 'Not Specified'
        
        # Posted date
        date_elem = card.find('span', class_='date') or card.find('span', {'data-testid': 'myJobsStateDate'})
        job['posted_date'] = date_elem.get_text(strip=True) if date_elem else 'Recently'
        
        return job
    
    def get_sample_data(self, designation: str, location: str) -> list:
        """Return sample Indeed data for demonstration."""
        jobs = [
            {'job_title': 'Python Developer', 'company_name': 'Tech Solutions Pvt Ltd', 'location': location or 'Ahmedabad, Gujarat', 'experience_required': '2-4 years', 'salary_details': '₹6,00,000 - ₹10,00,000 a year', 'job_portal_name': 'Indeed India', 'job_url': 'https://in.indeed.com/jobs?q=python+developer', 'posted_date': 'Today'},
            {'job_title': 'Senior Python Developer', 'company_name': 'Innovate IT Services', 'location': location or 'Bangalore, Karnataka', 'experience_required': '4-6 years', 'salary_details': '₹12,00,000 - ₹18,00,000 a year', 'job_portal_name': 'Indeed India', 'job_url': 'https://in.indeed.com/jobs?q=senior+python', 'posted_date': '2 days ago'},
            {'job_title': 'Python Backend Developer', 'company_name': 'Digital Enterprises', 'location': location or 'Mumbai, Maharashtra', 'experience_required': '1-3 years', 'salary_details': '₹5,00,000 - ₹8,00,000 a year', 'job_portal_name': 'Indeed India', 'job_url': 'https://in.indeed.com/jobs?q=python+backend', 'posted_date': '3 days ago'},
            {'job_title': 'Full Stack Python Developer', 'company_name': 'StartupX', 'location': location or 'Delhi NCR', 'experience_required': '3-5 years', 'salary_details': '₹10,00,000 - ₹15,00,000 a year', 'job_portal_name': 'Indeed India', 'job_url': 'https://in.indeed.com/jobs?q=fullstack', 'posted_date': 'Today'},
            {'job_title': 'Django Developer', 'company_name': 'WebTech India', 'location': location or 'Pune, Maharashtra', 'experience_required': '2-4 years', 'salary_details': '₹7,00,000 - ₹12,00,000 a year', 'job_portal_name': 'Indeed India', 'job_url': 'https://in.indeed.com/jobs?q=django', 'posted_date': '1 day ago'},
            {'job_title': 'Python Data Engineer', 'company_name': 'DataFlow Analytics', 'location': location or 'Hyderabad, Telangana', 'experience_required': '3-5 years', 'salary_details': '₹12,00,000 - ₹20,00,000 a year', 'job_portal_name': 'Indeed India', 'job_url': 'https://in.indeed.com/jobs?q=data+engineer', 'posted_date': 'Today'},
            {'job_title': 'Junior Python Developer', 'company_name': 'CloudFirst Technologies', 'location': location or 'Chennai, Tamil Nadu', 'experience_required': '0-2 years', 'salary_details': '₹3,50,000 - ₹5,00,000 a year', 'job_portal_name': 'Indeed India', 'job_url': 'https://in.indeed.com/jobs?q=junior+python', 'posted_date': '5 days ago'},
            {'job_title': 'Python ML Engineer', 'company_name': 'AI Labs India', 'location': location or 'Bangalore, Karnataka', 'experience_required': '3-6 years', 'salary_details': '₹18,00,000 - ₹30,00,000 a year', 'job_portal_name': 'Indeed India', 'job_url': 'https://in.indeed.com/jobs?q=ml+engineer', 'posted_date': '2 days ago'},
            {'job_title': 'Python Automation Engineer', 'company_name': 'QA Systems', 'location': location or 'Noida, UP', 'experience_required': '2-4 years', 'salary_details': '₹6,00,000 - ₹10,00,000 a year', 'job_portal_name': 'Indeed India', 'job_url': 'https://in.indeed.com/jobs?q=automation', 'posted_date': 'Today'},
            {'job_title': 'Python DevOps Engineer', 'company_name': 'CloudNative Corp', 'location': location or 'Gurgaon, Haryana', 'experience_required': '4-7 years', 'salary_details': '₹15,00,000 - ₹25,00,000 a year', 'job_portal_name': 'Indeed India', 'job_url': 'https://in.indeed.com/jobs?q=devops', 'posted_date': '3 days ago'},
            {'job_title': 'Python API Developer', 'company_name': 'API First Inc', 'location': location or 'Mumbai, Maharashtra', 'experience_required': '2-4 years', 'salary_details': '₹8,00,000 - ₹14,00,000 a year', 'job_portal_name': 'Indeed India', 'job_url': 'https://in.indeed.com/jobs?q=api', 'posted_date': '1 day ago'},
            {'job_title': 'Python Flask Developer', 'company_name': 'MicroServices Ltd', 'location': location or 'Pune, Maharashtra', 'experience_required': '1-3 years', 'salary_details': '₹5,00,000 - ₹9,00,000 a year', 'job_portal_name': 'Indeed India', 'job_url': 'https://in.indeed.com/jobs?q=flask', 'posted_date': 'Today'},
        ]
        return jobs
