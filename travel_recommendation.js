let travelData = { beaches: [], temples: [], countries: [] };

fetch('travel_recommendation_api.json')
    .then(response => response.json())
    .then(data => {
        travelData.beaches = data.beaches;
        travelData.temples = data.temples;
        // Flatten the cities from each country into a single array to match the expected format
        travelData.countries = data.countries.flatMap(country => country.cities);
    })
    .catch(error => console.error('Error fetching travel data:', error));

const searchBtn = document.getElementById('searchBtn');
const clearBtn = document.getElementById('clearBtn');
const resultsDiv = document.getElementById('results');

searchBtn.addEventListener('click', () => {
    const input = document.getElementById('searchInput').value.toLowerCase();
    resultsDiv.innerHTML = '';

    let resultsToDisplay = [];

    if (input.includes('beach')) {
        resultsToDisplay = travelData.beaches;
    } else if (input.includes('temple')) {
        resultsToDisplay = travelData.temples;
    } else if (input.includes('country') || input.includes('japan')) {
        resultsToDisplay = travelData.countries;
    }

    if (resultsToDisplay.length > 0) {
        window.scrollBy({ top: window.innerHeight * 0.8, behavior: 'smooth' });

        resultsToDisplay.forEach(item => {
            // Updated HTML to match the new horizontal card CSS
            resultsDiv.innerHTML += `
                <div class="result-card">
                    <img src="${item.imageUrl}" alt="${item.name}">
                    <div class="result-content">
                        <h3>${item.name}</h3>
                        <p>${item.description}</p>
                        <button>View Destination</button>
                    </div>
                </div>
            `;
        });
    } else {
        resultsDiv.innerHTML = '<p style="text-align:center; font-size: 20px; padding: 40px;">No matching destinations found. Try searching for "beach", "temple", or "country".</p>';
    }
});

clearBtn.addEventListener('click', () => {
    document.getElementById('searchInput').value = '';
    resultsDiv.innerHTML = '';
});