"""
User authentication views for the job aggregator API.
"""
from django.contrib.auth.models import User
from django.contrib.auth import authenticate
from django.contrib.auth.hashers import make_password
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from datetime import datetime

import logging

logger = logging.getLogger(__name__)


class RegisterView(APIView):
    """API endpoint for user registration."""
    
    def post(self, request):
        full_name = request.data.get('full_name', '').strip()
        email = request.data.get('email', '').strip().lower()
        password = request.data.get('password', '')
        
        print("=" * 60)
        print("[USER REGISTRATION]")
        print(f"  Full Name: {full_name}")
        print(f"  Email: {email}")
        print(f"  Password: {'*' * len(password)}")
        print(f"  Timestamp: {datetime.now().isoformat()}")
        print("=" * 60)
        
        # Validation
        if not full_name:
            return Response({
                'error': 'Full name is required',
                'field': 'full_name'
            }, status=status.HTTP_400_BAD_REQUEST)
        
        if not email:
            return Response({
                'error': 'Email is required',
                'field': 'email'
            }, status=status.HTTP_400_BAD_REQUEST)
        
        if not password or len(password) < 6:
            return Response({
                'error': 'Password must be at least 6 characters',
                'field': 'password'
            }, status=status.HTTP_400_BAD_REQUEST)
        
        # Check if user already exists
        if User.objects.filter(email=email).exists():
            print(f"[REGISTRATION FAILED] User already exists: {email}")
            return Response({
                'error': 'A user with this email already exists',
                'field': 'email'
            }, status=status.HTTP_400_BAD_REQUEST)
        
        try:
            # Create user with hashed password
            user = User.objects.create(
                username=email,  # Use email as username
                email=email,
                first_name=full_name.split()[0] if full_name else '',
                last_name=' '.join(full_name.split()[1:]) if len(full_name.split()) > 1 else '',
                password=make_password(password)  # Hash the password
            )
            
            print(f"[REGISTRATION SUCCESS] User created: {email}")
            print(f"  User ID: {user.id}")
            print(f"  Password Hash: {user.password[:50]}...")
            
            return Response({
                'success': True,
                'message': 'User registered successfully',
                'user': {
                    'id': user.id,
                    'full_name': full_name,
                    'email': user.email
                }
            }, status=status.HTTP_201_CREATED)
            
        except Exception as e:
            logger.error(f"Registration error: {e}")
            print(f"[REGISTRATION ERROR] {str(e)}")
            return Response({
                'error': 'Failed to create user',
                'details': str(e)
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


class LoginView(APIView):
    """API endpoint for user login."""
    
    def post(self, request):
        email = request.data.get('email', '').strip().lower()
        password = request.data.get('password', '')
        
        print("=" * 60)
        print("[USER LOGIN ATTEMPT]")
        print(f"  Email: {email}")
        print(f"  Password: {'*' * len(password)}")
        print(f"  Timestamp: {datetime.now().isoformat()}")
        print("=" * 60)
        
        if not email or not password:
            return Response({
                'error': 'Email and password are required'
            }, status=status.HTTP_400_BAD_REQUEST)
        
        # Authenticate user
        user = authenticate(username=email, password=password)
        
        if user is not None:
            full_name = f"{user.first_name} {user.last_name}".strip() or email.split('@')[0]
            
            print(f"[LOGIN SUCCESS] User authenticated: {email}")
            print(f"  User ID: {user.id}")
            print(f"  Full Name: {full_name}")
            
            return Response({
                'success': True,
                'message': 'Login successful',
                'user': {
                    'id': user.id,
                    'full_name': full_name,
                    'email': user.email
                }
            }, status=status.HTTP_200_OK)
        else:
            print(f"[LOGIN FAILED] Invalid credentials for: {email}")
            return Response({
                'error': 'Invalid email or password'
            }, status=status.HTTP_401_UNAUTHORIZED)


class UpdateProfileView(APIView):
    """API endpoint to update user profile."""
    
    def put(self, request):
        user_id = request.data.get('user_id')
        full_name = request.data.get('full_name', '').strip()
        email = request.data.get('email', '').strip().lower()
        
        print("=" * 60)
        print("[PROFILE UPDATE]")
        print(f"  User ID: {user_id}")
        print(f"  New Full Name: {full_name}")
        print(f"  New Email: {email}")
        print(f"  Timestamp: {datetime.now().isoformat()}")
        print("=" * 60)
        
        if not user_id:
            return Response({
                'error': 'User ID is required'
            }, status=status.HTTP_400_BAD_REQUEST)
        
        try:
            user = User.objects.get(id=user_id)
            
            if full_name:
                user.first_name = full_name.split()[0] if full_name else ''
                user.last_name = ' '.join(full_name.split()[1:]) if len(full_name.split()) > 1 else ''
            
            if email and email != user.email:
                # Check if new email is already taken
                if User.objects.filter(email=email).exclude(id=user_id).exists():
                    return Response({
                        'error': 'This email is already in use'
                    }, status=status.HTTP_400_BAD_REQUEST)
                user.email = email
                user.username = email
            
            user.save()
            
            updated_full_name = f"{user.first_name} {user.last_name}".strip()
            print(f"[PROFILE UPDATED] User {user_id}: {updated_full_name}")
            
            return Response({
                'success': True,
                'message': 'Profile updated successfully',
                'user': {
                    'id': user.id,
                    'full_name': updated_full_name,
                    'email': user.email
                }
            }, status=status.HTTP_200_OK)
            
        except User.DoesNotExist:
            return Response({
                'error': 'User not found'
            }, status=status.HTTP_404_NOT_FOUND)
        except Exception as e:
            logger.error(f"Profile update error: {e}")
            return Response({
                'error': 'Failed to update profile'
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


class GetProfileView(APIView):
    """API endpoint to get user profile."""
    
    def get(self, request, user_id):
        print(f"[GET PROFILE] User ID: {user_id}")
        
        try:
            user = User.objects.get(id=user_id)
            full_name = f"{user.first_name} {user.last_name}".strip()
            
            return Response({
                'user': {
                    'id': user.id,
                    'full_name': full_name,
                    'email': user.email,
                    'date_joined': user.date_joined.isoformat()
                }
            }, status=status.HTTP_200_OK)
            
        except User.DoesNotExist:
            return Response({
                'error': 'User not found'
            }, status=status.HTTP_404_NOT_FOUND)
