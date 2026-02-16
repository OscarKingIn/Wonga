from django.db import models
from django.conf import settings

class GeneratedContent(models.Model):
    CONTENT_TYPE_CHOICES = [
        ('instagram', 'Instagram Post'),
        ('whatsapp', 'WhatsApp Message'),
        ('email', 'Email Newsletter'),
        ('product', 'Product Description'),
        ('sales_script', 'Sales Script'),
    ]

    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='generated_content')
    content_type = models.CharField(max_length=50, choices=CONTENT_TYPE_CHOICES)
    input_prompt = models.TextField(help_text="JSON representation of user input")
    generated_content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.email} - {self.content_type} - {self.created_at}"
