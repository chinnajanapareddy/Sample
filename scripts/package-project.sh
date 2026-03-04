#!/usr/bin/env bash
set -euo pipefail

OUTPUT_NAME=${1:-edubot-ai-project.zip}
ROOT_DIR=$(cd "$(dirname "$0")/.." && pwd)
cd "$ROOT_DIR"

rm -f "$OUTPUT_NAME"
zip -r "$OUTPUT_NAME" \
  frontend backend ai_service docs .env.example .gitignore README.md \
  -x "*/node_modules/*" "*/.venv/*" "*/__pycache__/*" "*.pyc" ".git/*"

echo "Created archive: $ROOT_DIR/$OUTPUT_NAME"
