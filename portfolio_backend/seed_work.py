import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

from work.models import WorkProject

projects = [
  {
    "number": "01",
    "name": "OmnexaAI",
    "category": "Company Website",
    "description": "A modern, fully responsive company website with Django backend, Bootstrap 5 frontend, and particles.js animations.",
    "tech": "Python · Django · Bootstrap 5 · JavaScript · HTML · CSS",
    "link": "https://omnexaai.com",
    "image": "/images/omnexaai.png",
    "order": 0
  },
  {
    "number": "02",
    "name": "AIVerse",
    "category": "AI Research & Evaluation Lab",
    "description": "Enterprise AI model research, benchmarking, hallucination detection, and RAG evaluation platform with live API telemetry.",
    "tech": "Next.js 15 · TypeScript · FastAPI · PostgreSQL · Redis · Recharts",
    "link": "https://aiverse-eta.vercel.app/",
    "image": "/images/aiverse.jpg",
    "order": 1
  },
]

WorkProject.objects.exclude(number__in=[p['number'] for p in projects]).delete()
for p in projects:
    WorkProject.objects.update_or_create(number=p['number'], defaults=p)

print("Work projects seeded successfully.")
