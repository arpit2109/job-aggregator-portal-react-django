from rest_framework import serializers


class JobSearchSerializer(serializers.Serializer):
    """Serializer for job search input validation."""
    
    designation = serializers.CharField(max_length=200, required=True)
    location = serializers.CharField(max_length=100, required=False, allow_blank=True)
    experience = serializers.CharField(max_length=50, required=False, allow_blank=True)


class JobListingSerializer(serializers.Serializer):
    """Serializer for job listing output."""
    
    job_title = serializers.CharField()
    company_name = serializers.CharField()
    location = serializers.CharField()
    experience_required = serializers.CharField()
    salary_details = serializers.CharField()
    job_portal_name = serializers.CharField()
    job_url = serializers.URLField()
    posted_date = serializers.CharField()
