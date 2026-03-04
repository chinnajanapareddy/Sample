from fastapi import FastAPI
from pydantic import BaseModel
from typing import Dict, List
import base64
from io import BytesIO
from PIL import Image
import pytesseract

app = FastAPI(title='EduBot AI Service')

class StudentPayload(BaseModel):
    student: dict

class ChatPayload(BaseModel):
    role: str
    message: str
    student_context: dict | None = None

@app.get('/health')
def health():
    return {'status': 'ok'}

@app.post('/analyze')
def analyze(payload: StudentPayload):
    subjects = payload.student.get('subjects', {})
    weak = [sub for sub, score in subjects.items() if score < 35]
    roadmap = [
        'Revise core concepts each evening for 45 minutes.',
        'Practice previous question papers every weekend.',
        'Use spaced repetition flashcards for formulas.'
    ]
    if weak:
        roadmap.insert(0, f'Prioritize weak subjects: {", ".join(weak)}.')

    return {
        'strategy': 'Pomodoro 25-5 cycles + active recall notes + peer discussion sessions.',
        'roadmap': roadmap,
        'weakPatterns': weak
    }

@app.post('/chat')
def chat(payload: ChatPayload):
    msg = payload.message.lower()
    if 'attendance' in msg:
        response = 'Maintain attendance above 75% by planning daily class targets and reminders.'
    elif 'weak' in msg:
        response = 'Start with weak subjects first when your energy is highest and solve 20 problems/day.'
    else:
        response = 'I recommend a balanced schedule: 2 focus blocks for weak topics and 1 revision block daily.'
    return {'response': response, 'contextAware': True}

@app.post('/ocr')
def ocr(payload: dict):
    image_b64 = payload.get('imageBase64', '')
    if not image_b64:
        return {'rollNumber': None, 'message': 'No image provided'}
    image = Image.open(BytesIO(base64.b64decode(image_b64)))
    text = pytesseract.image_to_string(image)
    roll = next((token for token in text.split() if token.isalnum() and len(token) >= 6), None)
    return {'rollNumber': roll, 'rawText': text[:400]}

@app.get('/qr/{roll_number}')
def generate_qr(roll_number: str):
    return {'qrLoginToken': f'QR-{roll_number}'}
