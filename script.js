// Pokemon IDs to display (first generation)
const pokemonIds = [
    // Starters and their evolutions
    1, 2, 3,       // Bulbasaur, Ivysaur, Venusaur
    4, 5, 6,       // Charmander, Charmeleon, Charizard
    7, 8, 9,       // Squirtle, Wartortle, Blastoise
    
    // Popular first-gen Pokemon
    25, 26,        // Pikachu, Raichu
    39, 40,        // Jigglypuff, Wigglytuff
    133, 134, 135, 136, // Eevee evolutions (Vaporeon, Jolteon, Flareon)
    147, 148, 149,  // Dratini, Dragonair, Dragonite
    
    // Legendary and Mythical
    144, 145, 146,  // Articuno, Zapdos, Moltres
    150, 151,       // Mewtwo, Mew
    
    // Other notable first-gen
    16, 17, 18,     // Pidgey, Pidgeotto, Pidgeot
    10, 11, 12,     // Caterpie, Metapod, Butterfree
    13, 14, 15,     // Weedle, Kakuna, Beedrill
    27, 28,         // Sandshrew, Sandslash
    35, 36,         // Clefairy, Clefable
    37, 38,         // Vulpix, Ninetales
    50, 51,         // Diglett, Dugtrio
    52, 53,         // Meowth, Persian
    54, 55,         // Psyduck, Golduck
    56, 57,         // Mankey, Primeape
    58, 59,         // Growlithe, Arcanine
    60, 61, 62,     // Poliwag, Poliwhirl, Poliwrath
    63, 64, 65,     // Abra, Kadabra, Alakazam
    66, 67, 68,     // Machop, Machoke, Machamp
    72, 73,         // Tentacool, Tentacruel
    74, 75, 76,     // Geodude, Graveler, Golem
    77, 78,         // Ponyta, Rapidash
    79, 80,         // Slowpoke, Slowbro
    81, 82,         // Magnemite, Magneton
    84, 85,         // Doduo, Dodrio
    86, 87,         // Seel, Dewgong
    88, 89,         // Grimer, Muk
    90, 91,         // Shellder, Cloyster
    92, 93, 94,     // Gastly, Haunter, Gengar
    95,             // Onix
    96, 97,         // Drowzee, Hypno
    98, 99,         // Krabby, Kingler
    100, 101,       // Voltorb, Electrode
    102, 103,       // Exeggcute, Exeggutor
    104, 105,       // Cubone, Marowak
    106, 107, 108,  // Hitmonlee, Hitmonchan, Lickitung
    109, 110,       // Koffing, Weezing
    111, 112,       // Rhyhorn, Rhydon
    113,            // Chansey
    114,            // Tangela
    115,            // Kangaskhan
    116, 117,       // Horsea, Seadra
    118, 119,       // Goldeen, Seaking
    120, 121,       // Staryu, Starmie
    122,            // Mr. Mime
    123,            // Scyther
    124,            // Jynx
    125, 126,       // Electabuzz, Magmar
    127,            // Pinsir
    128,            // Tauros
    129, 130, 131,  // Magikarp, Gyarados, Lapras
    132,            // Ditto
    137,            // Porygon
    138, 139, 140, 141, 142,  // Fossils: Omanyte, Omastar, Kabuto, Kabutops, Aerodactyl
    143,            // Snorlax
];

// DOM Elements
const pokemonGrid = document.getElementById('pokemon-grid');
const loadingElement = document.getElementById('loading');
const errorMessage = document.getElementById('error-message');
const modal = document.getElementById('pokemon-modal');
const closeModalBtn = document.getElementById('close-modal');
const modalContent = document.getElementById('modal-content');
const modalPokemonName = document.getElementById('modal-pokemon-name');
const typeFilter = document.getElementById('type-filter');
const gridViewBtn = document.getElementById('grid-view');
const listViewBtn = document.getElementById('list-view');

// Store all Pokemon data for filtering
let allPokemonData = [];

// View toggle functionality (List view disabled - for exercise)
if (gridViewBtn && listViewBtn) {
    // Keep the grid view active and disable list view functionality
    gridViewBtn.classList.add('active');
    listViewBtn.disabled = true;
    listViewBtn.title = 'Coming soon - Exercise for junior developer';
    
    // Show a message when trying to use list view
    listViewBtn.addEventListener('click', (e) => {
        e.preventDefault();
        alert('This feature is currently under development. This will be an exercise for our junior developer!');
    });
}

// Type filter functionality
if (typeFilter) {
    typeFilter.addEventListener('change', filterPokemonByType);
}

function filterPokemonByType() {
    const selectedType = typeFilter.value;
    const cards = document.querySelectorAll('.pokemon-card');
    
    cards.forEach(card => {
        const types = card.dataset.types ? card.dataset.types.split(',') : [];
        if (selectedType === 'all' || types.includes(selectedType)) {
            card.style.display = '';
        } else {
            card.style.display = 'none';
        }
    });
}

// Fetch all Pokemon data
async function fetchAllPokemon() {
    try {
        loadingElement.style.display = 'flex';
        errorMessage.style.display = 'none';
        
        const pokemonPromises = pokemonIds.map(id => 
            fetch(`https://pokeapi.co/api/v2/pokemon/${id}`).then(res => res.json())
        );
        
        allPokemonData = await Promise.all(pokemonPromises);
        displayPokemon(allPokemonData);
    } catch (error) {
        console.error('Error fetching Pokemon data:', error);
        errorMessage.style.display = 'block';
    } finally {
        loadingElement.style.display = 'none';
    }
}

// Display Pokemon cards in the grid
function displayPokemon(pokemonList) {
    pokemonGrid.innerHTML = '';
    
    pokemonList.forEach(pokemon => {
        const card = createPokemonCard(pokemon);
        pokemonGrid.appendChild(card);
    });
}

// Create a Pokemon card element
function createPokemonCard(pokemon) {
    const { id, name, types, stats } = pokemon;
    const pokemonId = String(id).padStart(3, '0');
    const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
    
    // Create card element
    const card = document.createElement('div');
    card.className = 'pokemon-card';
    // Store types as data attribute for filtering
    card.dataset.types = types.map(type => type.type.name).join(',');
    
    // Format types for display
    const typeBadges = types.map(type => 
        `<span class="type-badge type-${type.type.name}">${type.type.name}</span>`
    ).join('');
    
    // Get stats
    const hp = stats.find(stat => stat.stat.name === 'hp').base_stat;
    const attack = stats.find(stat => stat.stat.name === 'attack').base_stat;
    const defense = stats.find(stat => stat.stat.name === 'defense').base_stat;
    
    // Calculate stat percentages (for visual bars)
    const maxStat = 255; // Max stat value in Pokemon games
    const hpPercent = (hp / maxStat) * 100;
    const attackPercent = (attack / maxStat) * 100;
    const defensePercent = (defense / maxStat) * 100;
    
    // Set card HTML
    card.innerHTML = `
        <div class="card-image">
            <img src="${imageUrl}" alt="${name}" loading="lazy">
        </div>
        <div class="card-content">
            <h3 class="card-title">${name.charAt(0).toUpperCase() + name.slice(1)}</h3>
            <div class="card-types">
                ${typeBadges}
            </div>
            <div class="card-stats">
                <div class="stat">
                    <span class="stat-name">HP</span>
                    <div class="stat-bar-container">
                        <div class="stat-bar" style="width: ${hpPercent}%; background-color: #4CAF50;"></div>
                    </div>
                    <span class="stat-value">${hp}</span>
                </div>
                <div class="stat">
                    <span class="stat-name">ATK</span>
                    <div class="stat-bar-container">
                        <div class="stat-bar" style="width: ${attackPercent}%; background-color: #F44336;"></div>
                    </div>
                    <span class="stat-value">${attack}</span>
                </div>
                <div class="stat">
                    <span class="stat-name">DEF</span>
                    <div class="stat-bar-container">
                        <div class="stat-bar" style="width: ${defensePercent}%; background-color: #2196F3;"></div>
                    </div>
                    <span class="stat-value">${defense}</span>
                </div>
            </div>
            <div class="card-actions">
                <button class="btn view-details" data-pokemon-id="${id}">View Details</button>
            </div>
        </div>
    `;
    
    // Add click event to the view details button
    const viewDetailsBtn = card.querySelector('.view-details');
    viewDetailsBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        showPokemonDetails(pokemon);
    });
    
    // Also make the whole card clickable
    card.addEventListener('click', () => {
        showPokemonDetails(pokemon);
    });
    
    return card;
}

// Show Pokemon details in modal
function showPokemonDetails(pokemon) {
    const { id, name, height, weight, types, stats, moves } = pokemon;
    const pokemonId = String(id).padStart(3, '0');
    const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
    
    // Format height (in decimeters to feet/inches)
    const heightInMeters = height / 10;
    const heightInFeet = (heightInMeters * 3.28084).toFixed(1);
    
    // Format weight (in hectograms to kilograms and pounds)
    const weightInKg = (weight / 10).toFixed(1);
    const weightInLbs = (weight / 4.53592).toFixed(1);
    
    // Format types
    const typeBadges = types.map(type => 
        `<span class="type-badge type-${type.type.name}">${type.type.name}</span>`
    ).join('');
    
    // Get stats
    const statMap = {};
    stats.forEach(stat => {
        statMap[stat.stat.name] = stat.base_stat;
    });
    
    // Get 5 random moves
    const randomMoves = [];
    const movesCopy = [...moves];
    for (let i = 0; i < Math.min(5, movesCopy.length); i++) {
        const randomIndex = Math.floor(Math.random() * movesCopy.length);
        randomMoves.push(movesCopy[randomIndex].move.name);
        movesCopy.splice(randomIndex, 1);
    }
    
    // Create modal content
    modalPokemonName.textContent = name.charAt(0).toUpperCase() + name.slice(1);
    
    modalContent.innerHTML = `
        <div class="pokemon-details">
            <div class="pokemon-image">
                <img src="${imageUrl}" alt="${name}" loading="lazy">
            </div>
            
            <div class="pokemon-info">
                <div class="info-item">
                    <div class="info-label">Pokédex #</div>
                    <div class="info-value">#${pokemonId}</div>
                </div>
                <div class="info-item">
                    <div class="info-label">Type</div>
                    <div class="info-value">${typeBadges}</div>
                </div>
                <div class="info-item">
                    <div class="info-label">Height</div>
                    <div class="info-value">${heightInMeters} m (${heightInFeet}')</div>
                </div>
                <div class="info-item">
                    <div class="info-label">Weight</div>
                    <div class="info-value">${weightInKg} kg (${weightInLbs} lbs)</div>
                </div>
            </div>
            
            <div class="stats-container">
                <h3 class="stats-title">Base Stats</h3>
                <div class="stat-item">
                <div class="stat-bar-container">
                        <div class="stat-bar" style="width: ${(statMap.hp / 255) * 100}%; background-color: #4CAF50;"></div>
                    </div>
                <div class="stat-info">
                    <span class="stat-name">HP</span>
                    <span class="stat-value">${statMap.hp}</span>
                </div>
                </div>
                <div class="stat-item">
                <div class="stat-bar-container">
                        <div class="stat-bar" style="width: ${(statMap.attack / 255) * 100}%; background-color: #F44336;"></div>
                    </div>
                <div class="stat-info">
                    <span class="stat-name">Attack</span>
                    <span class="stat-value">${statMap.attack}</span>
                </div>
                </div>
                <div class="stat-item">
                <div class="stat-bar-container">
                        <div class="stat-bar" style="width: ${(statMap.defense / 255) * 100}%; background-color: #2196F3;"></div>
                    </div>
                <div class="stat-info">
                    <span class="stat-name">Defense</span>
                    <span class="stat-value">${statMap.defense}</span>
                </div>
                </div>
                <div class="stat-item">
                <div class="stat-bar-container">
                        <div class="stat-bar" style="width: ${(statMap['special-attack'] / 255) * 100}%; background-color: #9C27B0;"></div>
                    </div>
                <div class="stat-info">
                    <span class="stat-name">Sp. Atk</span>
                    <span class="stat-value">${statMap['special-attack']}</span>
                </div>
                </div>
                <div class="stat-item">
                <div class="stat-bar-container">
                        <div class="stat-bar" style="width: ${(statMap['special-defense'] / 255) * 100}%; background-color: #009688;"></div>
                    </div>
                <div class="stat-info">
                    <span class="stat-name">Sp. Def</span>
                    <span class="stat-value">${statMap['special-defense']}</span>
                </div>
                </div>
                <div class="stat-item">
                <div class="stat-bar-container">
                        <div class="stat-bar" style="width: ${(statMap.speed / 255) * 100}%; background-color: #FF9800;"></div>
                    </div>
                <div class="stat-info">
                    <span class="stat-name">Speed</span>
                    <span class="stat-value">${statMap.speed}</span>
                </div>
                </div>
            </div>
            
            <div class="moves-container">
                <h3 class="moves-title">Moves</h3>
                <div class="moves-list">
                    ${randomMoves.map(move => 
                        `<span class="move-badge">${move.replace('-', ' ')}</span>`
                    ).join('')}
                </div>
            </div>
        </div>
    `;
    
    // Show modal
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

// Close modal
function closeModal() {
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// Tab switching functionality
function setupTabs() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const tab = link.getAttribute('data-tab');
            
            // Update active state
            document.querySelectorAll('.nav-item').forEach(item => {
                item.classList.remove('active');
            });
            link.parentElement.classList.add('active');
            
            // Here you can add logic to filter/show different content based on the tab
            // For now, we'll just show a simple message
            console.log(`Switched to ${tab} tab`);
            
            // Example of what you could do:
            // if (tab === 'my-collection') {
            //     // Show only collected Pokemon
            // } else if (tab === 'wishlist') {
            //     // Show wishlisted Pokemon
            // } else {
            //     // Show all Pokemon
            //     fetchAllPokemon();
            // }
        });
    });
}

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    fetchAllPokemon();
    setupTabs();
});

// Event Listeners
closeModalBtn.addEventListener('click', closeModal);

// Close modal when clicking outside the modal content
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('show')) {
        closeModal();
    }
});
