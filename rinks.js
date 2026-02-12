let allRinks = [];

// Load rinks data on page load
document.addEventListener('DOMContentLoaded', () => {
    loadRinks();
    setupEventListeners();
});

function loadRinks() {
    fetch('data/rinks.json')
        .then(response => response.json())
        .then(data => {
            allRinks = data.rinks;
            renderResults(allRinks);
        })
        .catch(error => console.error('Error loading rinks:', error));
}

function setupEventListeners() {
    const searchBtn = document.getElementById('searchBtn');
    const provinceSelect = document.getElementById('province');
    const cityInput = document.getElementById('city');

    searchBtn.addEventListener('click', filterAndRender);
    provinceSelect.addEventListener('change', filterAndRender);
    cityInput.addEventListener('input', filterAndRender);
}

function filterAndRender() {
    const selectedProvince = document.getElementById('province').value;
    const searchCity = document.getElementById('city').value.toLowerCase().trim();

    const filtered = allRinks.filter(rink => {
        const provinceMatch = !selectedProvince || rink.province === selectedProvince;
        const cityMatch = !searchCity || rink.city.toLowerCase().includes(searchCity);
        return provinceMatch && cityMatch;
    });

    renderResults(filtered);
}

function renderResults(rinks) {
    const rinksList = document.getElementById('rinksList');
    const noResults = document.getElementById('noResults');

    if (rinks.length === 0) {
        rinksList.innerHTML = '';
        noResults.style.display = 'block';
        return;
    }

    noResults.style.display = 'none';
    rinksList.innerHTML = rinks.map(rink => `
        <div class="rink-card">
            <h3>${rink.name}</h3>
            <p class="rink-city">${rink.city}, ${rink.province}</p>
            <p class="rink-address">${rink.address}</p>
            <a href="https://www.google.com/maps/search/${encodeURIComponent(rink.name + ' ' + rink.city)}" 
               target="_blank" 
               rel="noopener noreferrer" 
               class="btn-maps">
                Open in Maps
            </a>
        </div>
    `).join('');
}
