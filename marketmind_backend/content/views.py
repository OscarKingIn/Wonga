from rest_framework.views import APIView
from rest_framework import generics
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework import status
import json
from .models import GeneratedContent
from .serializers import ContentGenerationSerializer, GeneratedContentSerializer
from .services import AIService

class GenerateContentView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        user = request.user
        
        # Check monthly limit
        if user.monthly_generation_count >= 20:
            return Response(
                {"detail": "Monthly generation limit exceeded (20/20)."},
                status=status.HTTP_403_FORBIDDEN
            )

        serializer = ContentGenerationSerializer(data=request.data)
        if serializer.is_valid():
            data = serializer.validated_data
            
            # Call AI Service
            try:
                generated_text = AIService.generate_copy(
                    content_type=data['content_type'],
                    business_name=data['business_name'],
                    goal=data['goal'],
                    tone=data['tone']
                )
            except Exception as e:
                # Exceptions from service are already APIExceptions or handled
                raise e

            # Save to DB
            input_prompt_json = json.dumps(data)
            content = GeneratedContent.objects.create(
                user=user,
                content_type=data['content_type'],
                input_prompt=input_prompt_json,
                generated_content=generated_text
            )

            # Increment count
            user.monthly_generation_count += 1
            user.save()

            return Response(
                GeneratedContentSerializer(content).data,
                status=status.HTTP_201_CREATED
            )
        
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class HistoryView(generics.ListAPIView):
    serializer_class = GeneratedContentSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return GeneratedContent.objects.filter(user=self.request.user).order_by('-created_at')
