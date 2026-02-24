# Deployment Checklist

1. Build frontend: `npm run build` inside `frontend`.
2. Deploy backend with env vars (`MONGO_URI`, `JWT_SECRET`, `AI_SERVICE_URL`).
3. Deploy AI service with Tesseract dependency.
4. Verify `/health` endpoints.
5. Enable HTTPS and CORS restrictions.
