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
   - python manage.py ingest_universities universities.json
4. Run dev server
   - python manage.py runserver
5. Open in browser:
   - http://127.0.0.1:8000/


## API endpoints

- GET /api/universities/
  - Description: Return a list of universities.
  - Query parameters (optional):
    - country — exact country name (case-sensitive). If omitted, returns all universities.
    - state — exact state/province name (case-sensitive).
  - Response (200 OK):
    {
      "universities": [
        { "id": 1, "name": "Name", "country": "Country", "state_province": "State", "website": "http://..." },
        ...
      ]
    }
  - Example: /api/universities/?country=India&state=Rajasthan

- GET /api/states/
  - Description: Return distinct states/provinces for a given country.
  - Query parameters:
    - country — required. If missing, endpoint returns 400 Bad Request.
  - Response (200 OK):
    { "states": ["State1", "State2", ...] }
  - Example: /api/states/?country=India

- GET /api/university/<id>/
  - Description: Return details for a single university by its numeric id.
  - Response (200 OK):
    { "id": 1, "name": "Name", "country": "Country", "state_province": "State", "website": "http://..." }
  - If not found returns 404 Not Found.

- Quick example:
  curl "http://127.0.0.1:8000/api/universities/?country=India"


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
