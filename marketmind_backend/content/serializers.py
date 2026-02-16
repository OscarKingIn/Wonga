from rest_framework import serializers
from .models import GeneratedContent

class ContentGenerationSerializer(serializers.Serializer):
    content_type = serializers.ChoiceField(choices=GeneratedContent.CONTENT_TYPE_CHOICES)
    business_name = serializers.CharField(max_length=255)
    goal = serializers.CharField(max_length=1000)
    tone = serializers.ChoiceField(choices=[
        ('professional', 'Professional'),
        ('friendly', 'Friendly'),
        ('persuasive', 'Persuasive'),
    ])

class GeneratedContentSerializer(serializers.ModelSerializer):
    class Meta:
        model = GeneratedContent
        fields = ['id', 'content_type', 'input_prompt', 'generated_content', 'created_at']
