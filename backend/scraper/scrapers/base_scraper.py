"""
Base scraper class for job portals.
"""
import requests
from bs4 import BeautifulSoup
from abc import ABC, abstractmethod
import logging
import time
import random

logger = logging.getLogger(__name__)


class BaseScraper(ABC):
    """Abstract base class for job portal scrapers."""
    
    HEADERS = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.5',
        'Accept-Encoding': 'gzip, deflate',
        'Connection': 'keep-alive',
    }
    
    def __init__(self):
        self.session = requests.Session()
        self.session.headers.update(self.HEADERS)
    
    @abstractmethod
    def get_portal_name(self) -> str:
        """Return the name of the job portal."""
        pass
    
    @abstractmethod
    def build_search_url(self, designation: str, location: str, experience: str) -> str:
        """Build the search URL for the portal."""
        pass
    
    @abstractmethod
    def parse_job_listings(self, soup: BeautifulSoup) -> list:
        """Parse job listings from the BeautifulSoup object."""
        pass
    
    def scrape(self, designation: str, location: str = '', experience: str = '') -> list:
        """Main scraping method."""
        jobs = []
        
        try:
            url = self.build_search_url(designation, location, experience)
            logger.info(f"Scraping {self.get_portal_name()}: {url}")
            
            # Add delay to be respectful
            time.sleep(random.uniform(1, 2))
            
            response = self.session.get(url, timeout=15)
            response.raise_for_status()
            
            soup = BeautifulSoup(response.content, 'lxml')
            jobs = self.parse_job_listings(soup)
            
            # Add portal name to each job
            for job in jobs:
                job['job_portal_name'] = self.get_portal_name()
            
            logger.info(f"Found {len(jobs)} jobs from {self.get_portal_name()}")
            
        except requests.exceptions.RequestException as e:
            logger.error(f"Error scraping {self.get_portal_name()}: {str(e)}")
            # Return sample data as fallback
            jobs = self.get_sample_data(designation, location)
        
        except Exception as e:
            logger.error(f"Unexpected error scraping {self.get_portal_name()}: {str(e)}")
            jobs = self.get_sample_data(designation, location)
        
        return jobs
    
    def get_sample_data(self, designation: str, location: str) -> list:
        """Return sample data when scraping fails."""
        return []
