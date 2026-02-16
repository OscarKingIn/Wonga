import os
import django
import sys

# Add the project directory to the sys.path
sys.path.append('/Users/admin/.gemini/antigravity/scratch/marketmind_backend')

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'marketmind_backend.settings')
django.setup()

from django.contrib.auth import get_user_model
User = get_user_model()

try:
    if not User.objects.filter(email='test@example.com').exists():
        User.objects.create_user(username='testuser', email='test@example.com', password='password123')
        print("User created: test@example.com / password123")
    else:
        print("User already exists: test@example.com")
except Exception as e:
    print(f"Error creating user: {e}")
