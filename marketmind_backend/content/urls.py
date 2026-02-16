from django.urls import path
from .views import GenerateContentView, HistoryView

urlpatterns = [
    path('generate/', GenerateContentView.as_view(), name='generate_content'),
    path('history/', HistoryView.as_view(), name='content_history'),
]
