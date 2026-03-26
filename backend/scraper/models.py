from django.db import models


class JobListing(models.Model):
    """Model to store scraped job listings."""
    
    job_title = models.CharField(max_length=500)
    company_name = models.CharField(max_length=300)
    location = models.CharField(max_length=200, blank=True)
    experience_required = models.CharField(max_length=100, blank=True)
    salary_details = models.CharField(max_length=200, blank=True, default='Not Disclosed')
    job_portal_name = models.CharField(max_length=100)
    job_url = models.URLField(max_length=1000)
    posted_date = models.CharField(max_length=100, blank=True)
    scraped_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-scraped_at']
    
    def __str__(self):
        return f"{self.job_title} at {self.company_name}"
    
    def to_dict(self):
        """Convert model instance to dictionary for JSON export."""
        return {
            'job_title': self.job_title,
            'company_name': self.company_name,
            'location': self.location,
            'experience_required': self.experience_required,
            'salary_details': self.salary_details,
            'job_portal_name': self.job_portal_name,
            'job_url': self.job_url,
            'posted_date': self.posted_date,
        }
