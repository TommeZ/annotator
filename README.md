# Annotator

A web app for annotating autonomous vehicle data.

Run each section in a separate terminal from the project root.

## Backend (FastAPI)

```bash
python3 -m venv backend/.venv
source backend/.venv/bin/activate
python3 -m pip install -r backend/requirements.txt
python3 -m uvicorn backend.main:app --reload
```

## Frontend (Next.js)

```bash
cd frontend
npm ci
npm run dev
```

[App](http://localhost:3000) · [API docs](http://127.0.0.1:8000/docs)
