let travelData = null;

fetch('travel_recommendation_api.json')
    .then(res => res.json())
    .then(data => {
        travelData = data;
    })
    .catch(err => console.error(err));

const searchBtn = document.getElementById('searchBtn');
const searchInput = document.getElementById('searchInput');
const resultsContainer = document.getElementById('results');

searchBtn.addEventListener('click', () => {
    if (!travelData) return;

    const keyword = searchInput.value.trim().toLowerCase();
    let results = [];

    if (keyword === 'beach' || keyword === 'beaches') {
        results = travelData.beaches;
    } else if (keyword === 'temple' || keyword === 'temples') {
        results = travelData.temples;
    } else if (keyword === 'country' || keyword === 'countries') {
results = travelData.countries.map(country => ({
    name: country.name,
    imageUrl: country.cities[0].imageUrl,
    description: country.cities[0].description
}));    }

resultsContainer.innerHTML = '';

results.forEach(place => {
    const card = document.createElement('div');
    card.className = 'result-card';
    card.innerHTML = `
        <img src="${place.imageUrl}" alt="${place.name}">
        <h3>${place.name}</h3>
        <p>${place.description}</p>
    `;
    resultsContainer.appendChild(card);
});
});

const clearBtn = document.getElementById('clearBtn');
clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    resultsContainer.innerHTML = '';
    searchInput.focus();
});