import openai
from django.conf import settings
from rest_framework.exceptions import APIException
import logging

logger = logging.getLogger(__name__)

class ServiceUnavailable(APIException):
    status_code = 503
    default_detail = 'AI Service temporarily unavailable, please try again later.'
    default_code = 'service_unavailable'

class AIService:
    @staticmethod
    def generate_copy(content_type, business_name, goal, tone):
        if not settings.OPENAI_API_KEY:
            raise ServiceUnavailable(detail="OpenAI API key not configured.")

        client = openai.OpenAI(api_key=settings.OPENAI_API_KEY)

        system_prompt = (
            "You are a professional marketing copywriter. "
            "Your goal is to write high-conversion, engaging, and ethical marketing copy. "
            "Do NOT provide medical, legal, or financial advice. "
            "Do NOT generate harmful, offensive, or inappropriate content. "
            "Focus on the user's business goal and tone."
        )

        user_prompt = (
            f"Write a {content_type} for a business named '{business_name}'.\n"
            f"Goal: {goal}\n"
            f"Tone: {tone}\n"
        )

        try:
            response = client.chat.completions.create(
                model="gpt-3.5-turbo",
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_prompt}
                ],
                temperature=0.7,
                max_tokens=500
            )
            return response.choices[0].message.content.strip()
        except openai.RateLimitError:
            logger.error("OpenAI Rate Limit Exceeded")
            raise ServiceUnavailable(detail="Rate limit exceeded. Please try again later.")
        except openai.AuthenticationError:
            logger.error("OpenAI Authentication Error")
            raise ServiceUnavailable(detail="Authentication error with AI service.")
        except openai.APIError as e:
            logger.error(f"OpenAI API Error: {str(e)}")
            raise ServiceUnavailable(detail="External AI service error.")
        except Exception as e:
            logger.error(f"Unexpected Error in AIService: {str(e)}")
            raise ServiceUnavailable()
