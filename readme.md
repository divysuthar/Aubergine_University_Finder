# University Filter — Search & Card Download

Small Django app to search universities by country / state-province and download university cards as JPEG.

## Features
- Search universities by country (text input) and optional state/province filter
- If country is empty, returns all universities
- Download individual university cards as JPEG
- Ingest university data from a JSON file into the database (management command)

## Quick setup (Windows)
1. Create virtual env and install
   - python -m venv .venv
   - .venv\Scripts\activate
   - pip install -r requirements.txt
2. Apply migrations
   - python manage.py makemigrations
   - python manage.py migrate
3. Ingest data from JSON
   - python manage.py ingest_universities path\to\universities.json
4. Run dev server
   - python manage.py runserver
5. Open in browser:
   - http://127.0.0.1:8000/

## API endpoints
- GET /api/universities/                    — list universities (optional query: ?country=...&state=...)
- GET /api/states/?country=CountryName      — list distinct states for given country
- GET /api/university/<id>/                 — detail for a single university

## Where to update / important files
- Backend models: university_app/models.py (fields: name, country, state_province, website)
- Views (API): university_app/views.py
- Frontend template: university_app/templates/index.html
- Frontend JS: university_app/static/js/script.js
- Management command: university_app/management/commands/ingest_universities.py

## Screenshot

### Home Page
![App Screenshot](Screenshots/All_uni.png)

### Country Based filtering
![App Screenshot](Screenshots/Country_Filtered.png)

### Country & State/Provience Based filtering
![App Screenshot](Screenshots/Country_State_Filtered.png)
