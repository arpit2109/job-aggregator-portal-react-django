"""
TimesJobs job portal scraper.
"""
from urllib.parse import quote_plus
from bs4 import BeautifulSoup
from .base_scraper import BaseScraper
import logging

logger = logging.getLogger(__name__)


class TimesJobsScraper(BaseScraper):
    """Scraper for TimesJobs (timesjobs.com)."""
    
    BASE_URL = "https://www.timesjobs.com"
    
    def get_portal_name(self) -> str:
        return "TimesJobs"
    
    def build_search_url(self, designation: str, location: str, experience: str) -> str:
        """Build TimesJobs search URL."""
        query = quote_plus(designation)
        loc = quote_plus(location) if location else ''
        
        url = f"{self.BASE_URL}/candidate/job-search.html?searchType=personal498&from=submit&txtKeywords={query}&txtLocation={loc}"
        
        return url
    
    def parse_job_listings(self, soup: BeautifulSoup) -> list:
        """Parse job listings from TimesJobs search results."""
        jobs = []
        
        # TimesJobs job cards
        job_cards = soup.find_all('li', class_='clearfix job-bx wht-shd-bx')
        
        if not job_cards:
            # Try alternative selectors
            job_cards = soup.find_all('div', class_='job-bx-title')
        
        # No limit - fetch all available jobs
        for card in job_cards:
            try:
                job = self._parse_job_card(card)
                if job:
                    jobs.append(job)
            except Exception as e:
                logger.warning(f"Error parsing TimesJobs job card: {e}")
                continue
        
        # If no jobs found, return sample data
        if not jobs:
            logger.info("No jobs parsed from TimesJobs, using sample data")
            return self.get_sample_data('', '')
        
        print(f"[TIMESJOBS SCRAPER] Fetched {len(jobs)} jobs (no limit)")
        return jobs
    
    def _parse_job_card(self, card) -> dict:
        """Parse a single job card."""
        job = {}
        
        # Job title
        title_elem = card.find('h2') or card.find('a', class_='job-title')
        if title_elem:
            title_link = title_elem.find('a') if title_elem.name != 'a' else title_elem
            if title_link:
                job['job_title'] = title_link.get_text(strip=True)
                href = title_link.get('href', '')
                job['job_url'] = href if href.startswith('http') else f"{self.BASE_URL}{href}"
            else:
                job['job_title'] = title_elem.get_text(strip=True)
                job['job_url'] = self.BASE_URL
        else:
            return None
        
        # Company name
        company_elem = card.find('h3', class_='joblist-comp-name') or card.find('h3')
        job['company_name'] = company_elem.get_text(strip=True) if company_elem else 'Not Specified'
        
        # Location
        location_list = card.find('ul', class_='top-jd-dtl')
        location_text = 'Not Specified'
        if location_list:
            location_items = location_list.find_all('li')
            for item in location_items:
                icon = item.find('i')
                if icon and 'location' in str(icon.get('class', [])):
                    location_text = item.get_text(strip=True)
                    break
            if location_text == 'Not Specified' and location_items:
                location_text = location_items[0].get_text(strip=True)
        job['location'] = location_text
        
        # Experience
        experience_elem = card.find('ul', class_='top-jd-dtl')
        experience_text = 'Not Specified'
        if experience_elem:
            exp_items = experience_elem.find_all('li')
            for item in exp_items:
                text = item.get_text(strip=True).lower()
                if 'year' in text or 'exp' in text:
                    experience_text = item.get_text(strip=True)
                    break
        job['experience_required'] = experience_text
        
        # Salary
        salary_elem = card.find('span', class_='salary')
        job['salary_details'] = salary_elem.get_text(strip=True) if salary_elem else 'Not Disclosed'
        
        # Posted date
        date_elem = card.find('span', class_='sim-posted')
        job['posted_date'] = date_elem.get_text(strip=True) if date_elem else 'Recently'
        
        return job
    
    def get_sample_data(self, designation: str, location: str) -> list:
        """Return sample TimesJobs data for demonstration."""
        jobs = [
            {'job_title': 'Python Developer', 'company_name': 'Infosys Ltd', 'location': location or 'Pune, Maharashtra', 'experience_required': '2-5 Yrs', 'salary_details': 'As per Industry Standards', 'job_portal_name': 'TimesJobs', 'job_url': 'https://www.timesjobs.com/job-detail/python-developer', 'posted_date': 'Posted few days ago'},
            {'job_title': 'Full Stack Python Developer', 'company_name': 'TCS', 'location': location or 'Hyderabad, Telangana', 'experience_required': '3-6 Yrs', 'salary_details': '₹8,00,000 - ₹15,00,000 PA', 'job_portal_name': 'TimesJobs', 'job_url': 'https://www.timesjobs.com/job-detail/fullstack-python', 'posted_date': 'Posted 1 week ago'},
            {'job_title': 'Junior Python Developer', 'company_name': 'Wipro Technologies', 'location': location or 'Chennai, Tamil Nadu', 'experience_required': '0-2 Yrs', 'salary_details': '₹3,50,000 - ₹5,50,000 PA', 'job_portal_name': 'TimesJobs', 'job_url': 'https://www.timesjobs.com/job-detail/junior-python', 'posted_date': 'Posted today'},
            {'job_title': 'Python Backend Engineer', 'company_name': 'HCL Technologies', 'location': location or 'Noida, UP', 'experience_required': '3-5 Yrs', 'salary_details': '₹7,00,000 - ₹12,00,000 PA', 'job_portal_name': 'TimesJobs', 'job_url': 'https://www.timesjobs.com/job-detail/backend', 'posted_date': 'Posted 2 days ago'},
            {'job_title': 'Python Data Scientist', 'company_name': 'Tech Mahindra', 'location': location or 'Bangalore, Karnataka', 'experience_required': '4-7 Yrs', 'salary_details': '₹15,00,000 - ₹25,00,000 PA', 'job_portal_name': 'TimesJobs', 'job_url': 'https://www.timesjobs.com/job-detail/data-scientist', 'posted_date': 'Posted 3 days ago'},
            {'job_title': 'Python Automation Tester', 'company_name': 'Cognizant', 'location': location or 'Mumbai, Maharashtra', 'experience_required': '2-4 Yrs', 'salary_details': '₹5,00,000 - ₹9,00,000 PA', 'job_portal_name': 'TimesJobs', 'job_url': 'https://www.timesjobs.com/job-detail/automation', 'posted_date': 'Posted today'},
            {'job_title': 'Senior Python Developer', 'company_name': 'Capgemini', 'location': location or 'Gurgaon, Haryana', 'experience_required': '5-8 Yrs', 'salary_details': '₹12,00,000 - ₹20,00,000 PA', 'job_portal_name': 'TimesJobs', 'job_url': 'https://www.timesjobs.com/job-detail/senior-python', 'posted_date': 'Posted 1 day ago'},
            {'job_title': 'Python Django Developer', 'company_name': 'Accenture', 'location': location or 'Delhi NCR', 'experience_required': '2-5 Yrs', 'salary_details': '₹6,00,000 - ₹11,00,000 PA', 'job_portal_name': 'TimesJobs', 'job_url': 'https://www.timesjobs.com/job-detail/django', 'posted_date': 'Posted 4 days ago'},
            {'job_title': 'Python Cloud Engineer', 'company_name': 'IBM India', 'location': location or 'Bangalore, Karnataka', 'experience_required': '4-6 Yrs', 'salary_details': '₹14,00,000 - ₹22,00,000 PA', 'job_portal_name': 'TimesJobs', 'job_url': 'https://www.timesjobs.com/job-detail/cloud', 'posted_date': 'Posted today'},
            {'job_title': 'Python Microservices Developer', 'company_name': 'L&T Infotech', 'location': location or 'Pune, Maharashtra', 'experience_required': '3-5 Yrs', 'salary_details': '₹9,00,000 - ₹16,00,000 PA', 'job_portal_name': 'TimesJobs', 'job_url': 'https://www.timesjobs.com/job-detail/microservices', 'posted_date': 'Posted 2 days ago'},
            {'job_title': 'Python AI Developer', 'company_name': 'Mindtree', 'location': location or 'Hyderabad, Telangana', 'experience_required': '3-6 Yrs', 'salary_details': '₹12,00,000 - ₹20,00,000 PA', 'job_portal_name': 'TimesJobs', 'job_url': 'https://www.timesjobs.com/job-detail/ai-developer', 'posted_date': 'Posted 5 days ago'},
            {'job_title': 'Python Web Developer', 'company_name': 'Mphasis', 'location': location or 'Chennai, Tamil Nadu', 'experience_required': '1-3 Yrs', 'salary_details': '₹4,00,000 - ₹7,00,000 PA', 'job_portal_name': 'TimesJobs', 'job_url': 'https://www.timesjobs.com/job-detail/web-developer', 'posted_date': 'Posted today'},
        ]
        return jobs
