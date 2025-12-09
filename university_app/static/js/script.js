// ...existing code...

const countryInput = document.getElementById('countryInput');
const searchBtn = document.getElementById('searchBtn');
const stateSelect = document.getElementById('stateSelect');
const universitiesContainer = document.getElementById('universitiesContainer');

searchBtn.addEventListener('click', handleCountryChange);
countryInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') handleCountryChange(); });
stateSelect.addEventListener('change', loadUniversities);

function handleCountryChange() {
    const country = countryInput.value.trim();
    stateSelect.disabled = !country;
    stateSelect.value = '';
    universitiesContainer.innerHTML = '';

    // If no country, load all universities and skip fetching states
    if (!country) {
        loadUniversities(); // will call API without country param
        return;
    }

    fetch(`/api/states/?country=${encodeURIComponent(country)}`)
        .then(res => res.json())
        .then(data => {
            stateSelect.innerHTML = '<option value="">All States</option>';
            (data.states || []).forEach(state => {
                const option = document.createElement('option');
                option.value = state || '';
                option.textContent = state || 'N/A';
                stateSelect.appendChild(option);
            });
            loadUniversities();
        })
        .catch(err => {
            console.error('Error fetching states:', err);
            universitiesContainer.innerHTML = '<p class="text-muted">Error fetching states</p>';
        });
}

function loadUniversities() {
    const country = countryInput.value.trim();
    const state = stateSelect.value;

    let url = '/api/universities/';
    const params = [];
    if (country) params.push(`country=${encodeURIComponent(country)}`);
    if (state) params.push(`state=${encodeURIComponent(state)}`);
    if (params.length) url += '?' + params.join('&');

    fetch(url)
        .then(res => res.json())
        .then(data => {
            universitiesContainer.innerHTML = '';
            if (!data.universities || data.universities.length === 0) {
                universitiesContainer.innerHTML = '<p class="text-muted">No universities found</p>';
                return;
            }
            data.universities.forEach(uni => {
                const card = createUniversityCard(uni);
                universitiesContainer.appendChild(card);
            });
        })
        .catch(error => {
            console.error('Error loading universities:', error);
            universitiesContainer.innerHTML = '<p class="text-muted">Error loading universities</p>';
        });
}

/**
 * Normalize website field which may be:
 * - a plain URL string ("http://...")
 * - a stringified list "['http://...']"
 * - a JSON array '["http://..."]'
 * - an actual array
 * Returns first valid URL or null.
 */
function normalizeWebsite(website) {
    if (!website) return null;

    // Already an array -> take first element
    if (Array.isArray(website)) {
        return website.length ? String(website[0]).trim() : null;
    }

    // If object -> try to extract a URL string
    if (typeof website === 'object') {
        try {
            const s = JSON.stringify(website);
            const m = s.match(/https?:\/\/[^\s'"]+/);
            return m ? m[0] : null;
        } catch (e) {
            return null;
        }
    }

    const s = String(website).trim();

    // If looks like JSON array or stringified array, try parse
    if (s.startsWith('[') || s.startsWith('"')) {
        try {
            const parsed = JSON.parse(s);
            if (Array.isArray(parsed) && parsed.length) return String(parsed[0]).trim();
        } catch (e) {
            // fall through to regex extraction
        }
    }

    // Extract first http(s) URL using regex
    const match = s.match(/https?:\/\/[^\s'"\]\)]+/i);
    if (match) return match[0];

    // If it's like "www.example.com" or "example.com", prepend http://
    if (/^[\w.-]+\.[a-z]{2,}([\/\w.-]*)*$/i.test(s)) {
        return 'http://' + s;
    }

    return null;
}

function createUniversityCard(university) {
    const col = document.createElement('div');
    col.className = 'col-md-6 col-lg-4 mb-4';

    const rawWebsite = university.website || '';
    const websiteUrl = normalizeWebsite(rawWebsite);

    col.innerHTML = `
        <div class="card university-card" id="card-${university.id}">
            <div class="card-body">
                <h5 class="card-title">${escapeHtml(university.name)}</h5>
                <p class="card-text">
                    <strong>Country:</strong> ${escapeHtml(university.country)}<br>
                    ${university.state_province ? `<strong>State:</strong> ${escapeHtml(university.state_province)}<br>` : ''}
                    ${websiteUrl ? `<strong>Website:</strong> <a href="${websiteUrl}" target="_blank" rel="noopener noreferrer">Visit</a><br>` : ''}
                </p>
                <button class="btn btn-sm btn-primary download-btn" data-id="${university.id}">
                    Download Card
                </button>
            </div>
        </div>
    `;

    col.querySelector('.download-btn').addEventListener('click', () => downloadCard(university.id));
    return col;
}

function downloadCard(universityId) {
    const card = document.getElementById(`card-${universityId}`);
    if (!card) return;
    html2canvas(card, { backgroundColor: '#ffffff', scale: 2 })
        .then(canvas => {
            const link = document.createElement('a');
            link.href = canvas.toDataURL('image/jpeg');
            link.download = `university-${universityId}.jpg`;
            link.click();
        }).catch(error => {
            console.error('Error downloading card:', error);
            alert('Error downloading card. Please try again.');
        });
}

// small helper to avoid injecting raw HTML from data
function escapeHtml(str) {
    if (str == null) return '';
    return String(str)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;');
}