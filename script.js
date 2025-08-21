/**
 * Magic Containers - Region Settings Component
 * 
 * LÓGICA DE NEGOCIO:
 * 
 * 🔄 ENABLED REGIONS (Regiones Habilitadas):
 * - Regiones que serán aprovisionadas dinámicamente basándose en la latencia del usuario
 * - Magic Containers puede agregar/quitar automáticamente estas regiones para optimizar rendimiento
 * - Son opcionales y se pueden habilitar/deshabilitar según necesidades
 * 
 * 🏗️ BASE REGIONS (Regiones Base):
 * - Regiones que serán aprovisionadas estáticamente y siempre estarán ejecutándose
 * - Siempre disponibles para usuarios, garantizan disponibilidad
 * - REQUERIMIENTO: Cada aplicación necesita al menos UNA región base
 * 
 * VALIDACIONES IMPLEMENTADAS:
 * - ✅ Mínimo una región base debe estar siempre seleccionada
 * - ✅ Confirmación antes de limpiar todas las regiones base
 * - ✅ Contadores automáticos para ambos tipos de región
 */

// Estado global de la aplicación
const state = {
    regions: {
        europe: {
            name: 'Europe',
            enabled: false,
            cities: [
                { name: 'Amsterdam', country: 'Netherlands', flag: '🇳🇱', enabledRegion: false, baseRegion: true, selected: true },
                { name: 'Vienna', country: 'Austria', flag: '🇦🇹', enabledRegion: false, baseRegion: false, selected: false },
                { name: 'London', country: 'United Kingdom', flag: '🇬🇧', enabledRegion: false, baseRegion: false, selected: false },
                { name: 'Copenhagen', country: 'Denmark', flag: '🇩🇰', enabledRegion: false, baseRegion: false, selected: false },
                { name: 'Paris', country: 'France', flag: '🇫🇷', enabledRegion: false, baseRegion: false, selected: false },
                { name: 'Berlin', country: 'Germany', flag: '🇩🇪', enabledRegion: false, baseRegion: false, selected: false },
                { name: 'Madrid', country: 'Spain', flag: '🇪🇸', enabledRegion: false, baseRegion: false, selected: false },
                { name: 'Rome', country: 'Italy', flag: '🇮🇹', enabledRegion: false, baseRegion: false, selected: false },
                { name: 'Stockholm', country: 'Sweden', flag: '🇸🇪', enabledRegion: false, baseRegion: false, selected: false },
                { name: 'Warsaw', country: 'Poland', flag: '🇵🇱', enabledRegion: false, baseRegion: false, selected: false }
            ]
        },
        'north-america': {
            name: 'North America',
            enabled: false,
            cities: [
                { name: 'New York', country: 'United States', flag: '🇺🇸', enabledRegion: false, baseRegion: false, selected: false },
                { name: 'Los Angeles', country: 'United States', flag: '🇺🇸', enabledRegion: false, baseRegion: false, selected: false },
                { name: 'Chicago', country: 'United States', flag: '🇺🇸', enabledRegion: false, baseRegion: false, selected: false },
                { name: 'Toronto', country: 'Canada', flag: '🇨🇦', enabledRegion: false, baseRegion: false, selected: false },
                { name: 'Vancouver', country: 'Canada', flag: '🇨🇦', enabledRegion: false, baseRegion: false, selected: false },
                { name: 'Mexico City', country: 'Mexico', flag: '🇲🇽', enabledRegion: false, baseRegion: false, selected: false },
                { name: 'Miami', country: 'United States', flag: '🇺🇸', enabledRegion: false, baseRegion: false, selected: false },
                { name: 'Montreal', country: 'Canada', flag: '🇨🇦', enabledRegion: false, baseRegion: false, selected: false }
            ]
        },
        asia: {
            name: 'Asia',
            enabled: false,
            cities: [
                { name: 'Tokyo', country: 'Japan', flag: '🇯🇵', enabledRegion: false, baseRegion: false, selected: false },
                { name: 'Singapore', country: 'Singapore', flag: '🇸🇬', enabledRegion: false, baseRegion: false, selected: false },
                { name: 'Hong Kong', country: 'Hong Kong', flag: '🇭🇰', enabledRegion: false, baseRegion: false, selected: false },
                { name: 'Seoul', country: 'South Korea', flag: '🇰🇷', enabledRegion: false, baseRegion: false, selected: false },
                { name: 'Mumbai', country: 'India', flag: '🇮🇳', enabledRegion: false, baseRegion: false, selected: false },
                { name: 'Bangkok', country: 'Thailand', flag: '🇹🇭', enabledRegion: false, baseRegion: false, selected: false },
                { name: 'Shanghai', country: 'China', flag: '🇨🇳', enabledRegion: false, baseRegion: false, selected: false },
                { name: 'Dubai', country: 'UAE', flag: '🇦🇪', enabledRegion: false, baseRegion: false, selected: false },
                { name: 'Kuala Lumpur', country: 'Malaysia', flag: '🇲🇾', enabledRegion: false, baseRegion: false, selected: false }
            ]
        },
        africa: {
            name: 'Africa',
            enabled: false,
            cities: [
                { name: 'Cape Town', country: 'South Africa', flag: '🇿🇦', enabledRegion: false, baseRegion: false, selected: false },
                { name: 'Lagos', country: 'Nigeria', flag: '🇳🇬', enabledRegion: false, baseRegion: false, selected: false },
                { name: 'Cairo', country: 'Egypt', flag: '🇪🇬', enabledRegion: false, baseRegion: false, selected: false },
                { name: 'Johannesburg', country: 'South Africa', flag: '🇿🇦', enabledRegion: false, baseRegion: false, selected: false },
                { name: 'Nairobi', country: 'Kenya', flag: '🇰🇪', enabledRegion: false, baseRegion: false, selected: false },
                { name: 'Casablanca', country: 'Morocco', flag: '🇲🇦', enabledRegion: false, baseRegion: false, selected: false }
            ]
        },
        oceania: {
            name: 'Oceania',
            enabled: false,
            cities: [
                { name: 'Sydney', country: 'Australia', flag: '🇦🇺', enabledRegion: false, baseRegion: false, selected: false },
                { name: 'Melbourne', country: 'Australia', flag: '🇦🇺', enabledRegion: false, baseRegion: false, selected: false },
                { name: 'Perth', country: 'Australia', flag: '🇦🇺', enabledRegion: false, baseRegion: false, selected: false },
                { name: 'Auckland', country: 'New Zealand', flag: '🇳🇿', enabledRegion: false, baseRegion: false, selected: false },
                { name: 'Brisbane', country: 'Australia', flag: '🇦🇺', enabledRegion: false, baseRegion: false, selected: false }
            ]
        }
    }
};

// Generar contenido dinámico de regiones
function generateRegionContent() {
    const regionsList = document.querySelector('.regions-list');
    if (!regionsList) return;
    
    // Limpiar contenido existente
    regionsList.innerHTML = '';
    
    Object.keys(state.regions).forEach((regionKey, index) => {
        const region = state.regions[regionKey];
        const zIndex = 5 - index;
        
        // Crear encabezado de región
        const regionHeader = document.createElement('div');
        regionHeader.className = 'region-header';
        regionHeader.dataset.region = regionKey;
        regionHeader.style.zIndex = zIndex;
        
        // Determinar icono inicial del continente
        const continentState = getContinentState(region);
        let continentIcon;
        switch (continentState) {
            case 'all':
                continentIcon = 'fa-solid fa-square-check';
                break;
            case 'partial':
                continentIcon = 'fa-solid fa-square-minus';
                break;
            case 'none':
                continentIcon = 'fa-regular fa-square';
                break;
        }
        
        regionHeader.innerHTML = `
            <div class="region-info">
                <div class="region-label-container">
                    <button class="expand-btn">
                        <i class="fa-solid fa-chevron-down"></i>
                    </button>
                    <div class="region-status-container">
                        <span class="region-checkbox ${continentState !== 'none' ? 'checked' : ''}">
                            <i class="${continentIcon}"></i>
                        </span>
                        <span class="region-name">${region.name}</span>
                    </div>
                </div>
                <div class="region-status">
                    <div class="enabled-regions-label">
                        <span class="label">Enabled Regions:</span>
                        <span class="badge">${region.cities.filter(c => c.enabledRegion).length}</span>
                    </div>
                    <div class="base-regions-label">
                        <span class="label">Base Regions:</span>
                        <span class="badge">${region.cities.filter(c => c.baseRegion).length}</span>
                    </div>
                </div>
            </div>
        `;
        
        regionsList.appendChild(regionHeader);
        
        // Crear detalles de región
        const regionDetails = document.createElement('div');
        regionDetails.className = regionKey === 'europe' ? 'region-details show' : 'region-details';
        regionDetails.dataset.region = regionKey;
        
        // Crear una sola columna para las ciudades
        const citiesColumn = document.createElement('div');
        citiesColumn.className = 'region-column';
        
        // Generar una carta por ciudad
        region.cities.forEach(city => {
            const cityItem = document.createElement('div');
            
            // Determinar si la ciudad está seleccionada (enabledRegion O baseRegion)
            const isSelected = city.enabledRegion || city.baseRegion;
            
            cityItem.className = `region-item ${isSelected ? 'selected' : ''}`;
            cityItem.innerHTML = `
                <div class="region-item-info">
                    <span class="region-checkbox ${isSelected ? 'checked' : ''}">
                        <i class="${isSelected ? 'fa-solid fa-square-check' : 'fa-regular fa-square'}"></i>
                    </span>
                    <span class="flag">${city.flag}</span>
                    <span class="city-name">${city.name}</span>
                </div>
                <span class="base-tag ${city.baseRegion ? 'active' : ''}" data-action="toggle-base">
                    ${city.baseRegion ? '<i class="fa-solid fa-check"></i> ' : '<i class="fa-solid fa-circle-plus"></i> '}BASE
                </span>
            `;
            citiesColumn.appendChild(cityItem);
        });
        
        regionDetails.innerHTML = `
            <div class="region-columns">
                ${citiesColumn.outerHTML}
            </div>
        `;
        
        // IMPORTANTE: Asegurar que todos los continentes inicien colapsados
        regionDetails.classList.remove('show');
        regionDetails.style.display = 'none';
        
        regionsList.appendChild(regionDetails);
    });
}

// Función para corregir el estado inicial
function initializeState() {
    Object.keys(state.regions).forEach(regionKey => {
        const region = state.regions[regionKey];
        region.cities.forEach(city => {
            // Corregir campo 'selected' basado en enabledRegion o baseRegion
            city.selected = city.enabledRegion || city.baseRegion;
        });
        // Corregir campo 'enabled' basado en ciudades - ESTO DEBE SER CALCULADO, NO HARDCODEADO
        region.enabled = region.cities.some(c => c.enabledRegion || c.baseRegion);
    });
    
    // IMPORTANTE: Log para debugging
    console.log('Estado inicial de Europa:', state.regions.europe.enabled);
    console.log('Ciudades base en Europa:', state.regions.europe.cities.filter(c => c.baseRegion).map(c => c.name));
}

// Inicialización cuando se carga el DOM
// Variables globales para el autocompletado
let currentSuggestionIndex = -1;
let searchTimeout = null;
let savedExpansionState = {};

function handleSearchWithAutocomplete(e) {
    const searchTerm = e.target.value.trim();
    const clearButton = document.getElementById('search-clear');
    
    console.log('🔍 Búsqueda activada:', searchTerm);
    
    // Guardar estado de expansión cuando se empieza a buscar
    if (searchTerm.length === 1 && Object.keys(savedExpansionState).length === 0) {
        saveExpansionState();
    }
    
    // Mostrar/ocultar botón de limpiar
    if (searchTerm.length > 0) {
        clearButton.style.display = 'flex';
    } else {
        clearButton.style.display = 'none';
    }
    
    // Debounce para mejorar performance
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
        console.log('⏰ Ejecutando búsqueda después del debounce:', searchTerm);
        updateSearchSuggestions(searchTerm);
        filterContent(searchTerm);
    }, 200);
}

function updateSearchSuggestions(searchTerm) {
    const dropdown = document.getElementById('search-dropdown');
    
    console.log('📋 Actualizando sugerencias para:', searchTerm);
    
    if (searchTerm.length < 1) {
        console.log('❌ Término muy corto, ocultando dropdown');
        dropdown.style.display = 'none';
        return;
    }
    
    const suggestions = getSuggestions(searchTerm);
    
    console.log('💡 Sugerencias encontradas:', suggestions.length, suggestions);
    
    if (suggestions.length === 0) {
        console.log('❌ No hay sugerencias, ocultando dropdown');
        dropdown.style.display = 'none';
        return;
    }
    
    dropdown.innerHTML = suggestions.map((suggestion, index) => {
        const isCountry = suggestion.type === 'country';
        const regionKey = suggestion.key;
        const region = state.regions[regionKey];
        
        // Para países, buscar la información BASE
        let isBaseRegion = false;
        let isEnabledRegion = false;
        if (isCountry && region) {
            const city = region.cities.find(c => c.name === suggestion.value);
            if (city) {
                isBaseRegion = city.baseRegion;
                isEnabledRegion = city.enabledRegion;
            }
        }
        
        // Para continentes, determinar estado
        let continentState = 'none';
        if (!isCountry && region) {
            const enabledCities = region.cities.filter(c => c.enabledRegion).length;
            const totalCities = region.cities.length;
            
            if (enabledCities === totalCities) {
                continentState = 'all';
            } else if (enabledCities > 0) {
                continentState = 'partial';
            }
        }
        
        return `
            <div class="search-suggestion" data-index="${index}" data-type="${suggestion.type}" data-key="${suggestion.key || ''}" data-value="${suggestion.value}">
                <div class="suggestion-checkbox" data-action="toggle-selection">
                    <i class="${
                        isCountry 
                            ? (isEnabledRegion ? 'fa-solid fa-square-check' : 'fa-regular fa-square')
                            : (continentState === 'all' ? 'fa-solid fa-square-check' : 
                               continentState === 'partial' ? 'fa-solid fa-square-minus' : 'fa-regular fa-square')
                    }"></i>
                </div>
                <div class="suggestion-icon">
                    <i class="fa-solid ${suggestion.type === 'continent' ? 'fa-globe' : 'fa-map-marker-alt'}"></i>
                </div>
                <div class="suggestion-name">${suggestion.html}</div>
                ${isCountry ? `
                    <div class="suggestion-base ${isBaseRegion ? 'active' : ''}" data-action="toggle-base">
                        <i class="fa-solid ${isBaseRegion ? 'fa-check' : 'fa-circle-plus'}"></i>
                        <span>BASE</span>
                    </div>
                ` : ''}
            </div>
        `;
    }).join('');
    
    console.log('✅ Dropdown actualizado, mostrando dropdown');
    console.log('🎨 HTML generado:', dropdown.innerHTML);
    
    dropdown.style.display = 'block';
    currentSuggestionIndex = -1;
    
    // Agregar event listeners a las sugerencias
    dropdown.querySelectorAll('.search-suggestion').forEach(suggestion => {
        suggestion.addEventListener('mousedown', (e) => {
            e.preventDefault(); // Prevenir blur del input
            
            const action = e.target.closest('[data-action]')?.dataset.action;
            
            if (action === 'toggle-selection') {
                toggleSuggestionSelection(suggestion);
            } else if (action === 'toggle-base') {
                toggleSuggestionBase(suggestion);
            } else {
                selectSuggestion(suggestion);
            }
        });
    });
}

function getSuggestions(searchTerm) {
    const suggestions = [];
    const term = searchTerm.toLowerCase();
    
    // Mapeo de nombres de regiones
    const regionNames = {
        'europe': 'Europe',
        'northAmerica': 'North America',
        'southAmerica': 'South America',
        'asia': 'Asia',
        'africa': 'Africa',
        'oceania': 'Oceania'
    };
    
    // Buscar en continentes
    Object.keys(state.regions).forEach(regionKey => {
        const region = state.regions[regionKey];
        const regionName = regionNames[regionKey] || regionKey;
        
        if (regionName.toLowerCase().includes(term)) {
            suggestions.push({
                type: 'continent',
                key: regionKey,
                value: regionName,
                html: highlightMatch(regionName, searchTerm)
            });
        }
        
        // Buscar en países/ciudades
        region.cities.forEach(city => {
            if (city.name.toLowerCase().includes(term)) {
                suggestions.push({
                    type: 'country',
                    key: regionKey,
                    value: city.name,
                    html: `${highlightMatch(city.name, searchTerm)} <span style="color: var(--text-secondary); font-size: 12px;">in ${regionName}</span>`
                });
            }
        });
    });
    
    // Limitar a 8 sugerencias y priorizar continentes
    const continents = suggestions.filter(s => s.type === 'continent').slice(0, 3);
    const countries = suggestions.filter(s => s.type === 'country').slice(0, 5);
    
    return [...continents, ...countries];
}

function highlightMatch(text, searchTerm) {
    const regex = new RegExp(`(${searchTerm})`, 'gi');
    return text.replace(regex, '<span class="suggestion-match">$1</span>');
}

function selectSuggestion(suggestionElement) {
    const type = suggestionElement.dataset.type;
    const regionKey = suggestionElement.dataset.key;
    const value = suggestionElement.dataset.value;
    
    // Actualizar el input
    document.getElementById('search-input').value = value;
    document.getElementById('search-clear').style.display = 'flex';
    
    // Ocultar dropdown
    document.getElementById('search-dropdown').style.display = 'none';
    
    // Filtrar contenido basado en la selección
    if (type === 'continent') {
        filterByContinent(regionKey);
    } else {
        filterByCountry(regionKey, value);
    }
}

function toggleSuggestionSelection(suggestionElement) {
    const type = suggestionElement.dataset.type;
    const regionKey = suggestionElement.dataset.key;
    const value = suggestionElement.dataset.value;
    
    console.log('🔄 Toggle selection:', type, regionKey, value);
    
    if (type === 'continent') {
        // Toggle continente completo
        toggleRegion(regionKey);
    } else {
        // Toggle país individual
        toggleCityEnabled(regionKey, value);
    }
    
    // Actualizar el dropdown con los nuevos estados
    const searchTerm = document.getElementById('search-input').value.trim();
    updateSearchSuggestions(searchTerm);
}

function toggleSuggestionBase(suggestionElement) {
    const regionKey = suggestionElement.dataset.key;
    const value = suggestionElement.dataset.value;
    
    console.log('🏠 Toggle BASE:', regionKey, value);
    
    // Toggle BASE para el país
    toggleCityBase(regionKey, value);
    
    // Actualizar el dropdown con los nuevos estados
    const searchTerm = document.getElementById('search-input').value.trim();
    updateSearchSuggestions(searchTerm);
}

function filterByContinent(regionKey) {
    const regionHeaders = document.querySelectorAll('.region-header');
    
    regionHeaders.forEach(header => {
        const currentRegionKey = header.dataset.region;
        const details = document.querySelector(`[data-region="${currentRegionKey}"].region-details`);
        
        if (currentRegionKey === regionKey) {
            // Mostrar y expandir el continente seleccionado
            header.style.display = 'flex';
            if (details) {
                if (!header.classList.contains('expanded')) {
                    toggleRegionExpansion(regionKey);
                }
                details.style.display = 'block';
                
                // Mostrar todos los países
                const cityItems = details.querySelectorAll('.region-item');
                cityItems.forEach(item => {
                    item.style.display = 'flex';
                });
            }
            
            // Scroll al continente
            header.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
            // Ocultar otros continentes
            header.style.display = 'none';
            if (details) {
                details.style.display = 'none';
            }
        }
    });
}

function filterByCountry(regionKey, countryName) {
    const regionHeaders = document.querySelectorAll('.region-header');
    
    regionHeaders.forEach(header => {
        const currentRegionKey = header.dataset.region;
        const details = document.querySelector(`[data-region="${currentRegionKey}"].region-details`);
        
        if (currentRegionKey === regionKey) {
            // Mostrar y expandir el continente
            header.style.display = 'flex';
            if (details) {
                if (!header.classList.contains('expanded')) {
                    toggleRegionExpansion(regionKey);
                }
                details.style.display = 'block';
                
                // Mostrar solo el país seleccionado
                const region = state.regions[regionKey];
                const cityItems = details.querySelectorAll('.region-item');
                
                cityItems.forEach((item, index) => {
                    if (index < region.cities.length) {
                        const city = region.cities[index];
                        if (city.name === countryName) {
                            item.style.display = 'flex';
                            // Scroll al país
                            setTimeout(() => {
                                item.scrollIntoView({ behavior: 'smooth', block: 'center' });
                            }, 300);
                        } else {
                            item.style.display = 'none';
                        }
                    }
                });
            }
        } else {
            // Ocultar otros continentes
            header.style.display = 'none';
            if (details) {
                details.style.display = 'none';
            }
        }
    });
}

function countSearchResults(searchTerm) {
    if (searchTerm.length === 0) {
        return { continents: 0, countries: 0, total: 0 };
    }
    
    const term = searchTerm.toLowerCase();
    let continentCount = 0;
    let countryCount = 0;
    
    Object.keys(state.regions).forEach(regionKey => {
        const region = state.regions[regionKey];
        const regionNames = {
            'europe': 'Europe',
            'northAmerica': 'North America',
            'southAmerica': 'South America',
            'asia': 'Asia',
            'africa': 'Africa',
            'oceania': 'Oceania'
        };
        const regionName = regionNames[regionKey] || regionKey;
        
        // Contar continentes que coinciden
        if (regionName.toLowerCase().includes(term)) {
            continentCount++;
        }
        
        // Contar países que coinciden
        region.cities.forEach(city => {
            if (city.name.toLowerCase().includes(term)) {
                countryCount++;
            }
        });
    });
    
    return {
        continents: continentCount,
        countries: countryCount,
        total: continentCount + countryCount
    };
}

function updateSearchResultsCounter(searchTerm) {
    const counter = document.getElementById('search-results-counter');
    const resultsText = counter.querySelector('.results-text');
    
    if (searchTerm.length === 0) {
        counter.style.display = 'none';
        return;
    }
    
    const results = countSearchResults(searchTerm);
    
    if (results.total === 0) {
        counter.style.display = 'none';
        return;
    }
    
    // Crear texto descriptivo
    let text = '';
    const parts = [];
    
    if (results.continents > 0) {
        parts.push(`${results.continents} continent${results.continents === 1 ? '' : 's'}`);
    }
    
    if (results.countries > 0) {
        parts.push(`${results.countries} countr${results.countries === 1 ? 'y' : 'ies'}`);
    }
    
    text = parts.join(', ');
    
    resultsText.textContent = `${results.total} result${results.total === 1 ? '' : 's'} (${text})`;
    counter.style.display = 'flex';
    
    console.log('📊 Contador actualizado:', results);
}

function filterContent(searchTerm) {
    if (searchTerm.length === 0) {
        console.log('🔍 filterContent() con término vacío - restaurando vista completa');
        
        // Ocultar contador de resultados
        updateSearchResultsCounter(searchTerm);
        
        // Mostrar todo si no hay búsqueda y restaurar estado si existe
        if (Object.keys(savedExpansionState).length > 0) {
            console.log('📦 Restaurando estado de expansión guardado');
            restoreExpansionState();
            savedExpansionState = {}; // Limpiar el estado guardado
        } else {
            console.log('🔄 Ejecutando resetSearch() completo');
            resetSearch();
        }
        
        console.log('✅ filterContent() completado - todos los continentes deben estar visibles');
        return;
    }
    
    // Actualizar contador de resultados
    updateSearchResultsCounter(searchTerm);
    
    // Esta función mantiene la funcionalidad de filtrado original
    const regionHeaders = document.querySelectorAll('.region-header');
    const term = searchTerm.toLowerCase();
    
    regionHeaders.forEach(header => {
        const regionName = header.querySelector('.region-name').textContent.toLowerCase();
        const regionKey = header.dataset.region;
        const details = document.querySelector(`[data-region="${regionKey}"].region-details`);
        const region = state.regions[regionKey];
        
        let regionMatches = regionName.includes(term);
        let hasMatchingCities = false;
        
        // Buscar en ciudades
        if (details && region) {
            const cityItems = details.querySelectorAll('.region-item');
            
            cityItems.forEach((item, index) => {
                if (index < region.cities.length) {
                    const city = region.cities[index];
                    const cityName = city.name.toLowerCase();
                    
                    if (cityName.includes(term)) {
                        item.style.display = 'flex';
                        hasMatchingCities = true;
                    } else {
                        item.style.display = 'none';
                    }
                }
            });
        }
        
        // Mostrar continente si hay coincidencias
        if (regionMatches || hasMatchingCities) {
            header.style.display = 'flex';
            if (details) {
                if (!header.classList.contains('expanded')) {
                    toggleRegionExpansion(regionKey);
                }
                details.style.display = 'block';
            }
        } else {
            header.style.display = 'none';
            if (details) {
                details.style.display = 'none';
            }
        }
    });
}

function handleSearchKeydown(e) {
    const dropdown = document.getElementById('search-dropdown');
    if (dropdown.style.display === 'none') return;
    
    const suggestions = dropdown.querySelectorAll('.search-suggestion');
    
    switch (e.key) {
        case 'ArrowDown':
            e.preventDefault();
            currentSuggestionIndex = Math.min(currentSuggestionIndex + 1, suggestions.length - 1);
            updateSuggestionHighlight(suggestions);
            break;
            
        case 'ArrowUp':
            e.preventDefault();
            currentSuggestionIndex = Math.max(currentSuggestionIndex - 1, -1);
            updateSuggestionHighlight(suggestions);
            break;
            
        case 'Enter':
            e.preventDefault();
            if (currentSuggestionIndex >= 0 && suggestions[currentSuggestionIndex]) {
                selectSuggestion(suggestions[currentSuggestionIndex]);
            }
            break;
            
        case 'Escape':
            dropdown.style.display = 'none';
            currentSuggestionIndex = -1;
            break;
    }
}

function updateSuggestionHighlight(suggestions) {
    suggestions.forEach((suggestion, index) => {
        if (index === currentSuggestionIndex) {
            suggestion.classList.add('highlighted');
        } else {
            suggestion.classList.remove('highlighted');
        }
    });
}

function showSearchDropdown() {
    const searchTerm = document.getElementById('search-input').value.trim();
    if (searchTerm.length > 0) {
        updateSearchSuggestions(searchTerm);
    }
}

function hideSearchDropdownDelayed() {
    // Delay para permitir clicks en las sugerencias
    setTimeout(() => {
        document.getElementById('search-dropdown').style.display = 'none';
    }, 200);
}

function clearSearch() {
    console.log('🧹 Ejecutando clearSearch()');
    
    const input = document.getElementById('search-input');
    const clearButton = document.getElementById('search-clear');
    const dropdown = document.getElementById('search-dropdown');
    const counter = document.getElementById('search-results-counter');
    
    input.value = '';
    clearButton.style.display = 'none';
    dropdown.style.display = 'none';
    counter.style.display = 'none';
    
    // Restaurar el estado de expansión guardado y luego limpiar
    if (Object.keys(savedExpansionState).length > 0) {
        console.log('📦 Restaurando estado guardado');
        restoreExpansionState();
        savedExpansionState = {}; // Limpiar el estado guardado
    } else {
        console.log('🔄 Ejecutando reset simple');
        resetSearch();
    }
    
    input.focus();
    
    console.log('✅ clearSearch() completado');
}

function saveExpansionState() {
    const regionHeaders = document.querySelectorAll('.region-header');
    savedExpansionState = {};
    
    regionHeaders.forEach(header => {
        const regionKey = header.dataset.region;
        savedExpansionState[regionKey] = header.classList.contains('expanded');
    });
    
    console.log('💾 Estado de expansión guardado:', savedExpansionState);
}

function restoreExpansionState() {
    console.log('🔄 Restaurando estado de expansión guardado');
    
    const regionHeaders = document.querySelectorAll('.region-header');
    
    regionHeaders.forEach(header => {
        const regionKey = header.dataset.region;
        const details = document.querySelector(`[data-region="${regionKey}"].region-details`);
        const shouldBeExpanded = savedExpansionState[regionKey] || false;
        
        // SIEMPRE mostrar el header del continente
        header.style.display = 'flex';
        
        console.log(`🌍 Restaurando ${regionKey} - Debe estar expandido: ${shouldBeExpanded}`);
        
        if (details) {
            if (shouldBeExpanded && !header.classList.contains('expanded')) {
                // Expandir si debería estar expandido
                header.classList.add('expanded');
                details.classList.add('show');
                details.style.display = 'block';
                
                const chevron = header.querySelector('.expand-btn i');
                if (chevron) {
                    chevron.className = 'fa-solid fa-chevron-up';
                }
                console.log(`📂 ${regionKey} expandido`);
            } else if (!shouldBeExpanded && header.classList.contains('expanded')) {
                // Colapsar si debería estar colapsado
                header.classList.remove('expanded');
                details.classList.remove('show');
                details.style.display = 'none';
                
                const chevron = header.querySelector('.expand-btn i');
                if (chevron) {
                    chevron.className = 'fa-solid fa-chevron-down';
                }
                console.log(`📁 ${regionKey} colapsado`);
            } else {
                // Mantener el estado actual pero asegurar visibilidad correcta
                details.style.display = header.classList.contains('expanded') ? 'block' : 'none';
                console.log(`📋 ${regionKey} mantenido en estado actual`);
            }
            
            // SIEMPRE mostrar todas las ciudades
            const cityItems = details.querySelectorAll('.region-item');
            cityItems.forEach(item => {
                item.style.display = 'flex';
            });
            
            console.log(`🏙️ ${regionKey} - ${cityItems.length} ciudades restauradas`);
        }
    });
    
    console.log('✅ Estado de expansión restaurado - todos los continentes visibles');
}

function resetSearch() {
    console.log('🔄 Ejecutando resetSearch() - mostrando todo el contenido');
    
    const regionHeaders = document.querySelectorAll('.region-header');
    
    regionHeaders.forEach(header => {
        const regionKey = header.dataset.region;
        const details = document.querySelector(`[data-region="${regionKey}"].region-details`);
        
        // SIEMPRE mostrar el header del continente
        header.style.display = 'flex';
        
        console.log(`🌍 Restaurando continente: ${regionKey}`);
        
        if (details) {
            // Preservar el estado de expansión actual
            const isCurrentlyExpanded = header.classList.contains('expanded');
            
            // Mostrar detalles según el estado de expansión
            details.style.display = isCurrentlyExpanded ? 'block' : 'none';
            
            console.log(`📁 ${regionKey} - Expandido: ${isCurrentlyExpanded}, Display: ${details.style.display}`);
            
            // SIEMPRE mostrar todas las ciudades
            const cityItems = details.querySelectorAll('.region-item');
            cityItems.forEach(item => {
                item.style.display = 'flex';
            });
            
            console.log(`🏙️ ${regionKey} - Ciudades restauradas: ${cityItems.length}`);
        }
    });
    
    console.log('✅ resetSearch() completado - todos los continentes deben estar visibles');
}

// Función de test para el autocompletado
function testAutocomplete() {
    console.log('🧪 Probando autocompletado...');
    console.log('📊 Estado de regiones:', state.regions);
    
    const testSuggestions = getSuggestions('Ne');
    console.log('🔍 Sugerencias para "Ne":', testSuggestions);
    
    const dropdown = document.getElementById('search-dropdown');
    console.log('📋 Dropdown element:', dropdown);
}

document.addEventListener('DOMContentLoaded', function() {
    initializeState();
    generateRegionContent();
    initializeEventListeners();
    updateCounts();
    
    // Ejecutar test después de 2 segundos
    setTimeout(testAutocomplete, 2000);
});

// Configurar todos los event listeners
function initializeEventListeners() {
    // Botones de Enable All y Clear All
    document.getElementById('enable-all-enabled').addEventListener('click', () => enableAllRegions(true));
    document.getElementById('clear-all-enabled').addEventListener('click', () => clearAllRegions(true));
    document.getElementById('enable-all-base').addEventListener('click', () => enableAllRegions(false));
    document.getElementById('clear-all-base').addEventListener('click', () => clearAllRegions(false));
    
    // Botones de Expand/Collapse All
    document.getElementById('expand-all').addEventListener('click', expandAllContinents);
    document.getElementById('collapse-all').addEventListener('click', collapseAllContinents);

    // Búsqueda mejorada con autocompletado
    document.getElementById('search-input').addEventListener('input', handleSearchWithAutocomplete);
    document.getElementById('search-input').addEventListener('focus', showSearchDropdown);
    document.getElementById('search-input').addEventListener('blur', hideSearchDropdownDelayed);
    document.getElementById('search-clear').addEventListener('click', clearSearch);
    
    // Navegación con teclado en el dropdown
    document.getElementById('search-input').addEventListener('keydown', handleSearchKeydown);

    // Event listeners simples y estables
    document.addEventListener('click', function(e) {
        // 1. Toggle BASE específicamente
        if (e.target.closest('[data-action="toggle-base"]')) {
            e.stopPropagation();
            const regionKey = e.target.closest('.region-details').dataset.region;
            const cityName = e.target.closest('.region-item').querySelector('.city-name').textContent;
            toggleCityBase(regionKey, cityName);
            return;
        }
        
        // 2. Toggle ciudad individual (cualquier click en tarjeta EXCEPTO BASE)
        if (e.target.closest('.region-item') && !e.target.closest('[data-action="toggle-base"]')) {
            e.stopPropagation();
            const regionKey = e.target.closest('.region-details').dataset.region;
            const cityName = e.target.closest('.region-item').querySelector('.city-name').textContent;
            toggleCityEnabled(regionKey, cityName);
            return;
        }
        
        // 3. Expandir/colapsar regiones (botón expand)
        if (e.target.closest('.expand-btn')) {
            e.stopPropagation();
            const regionKey = e.target.closest('.region-header').dataset.region;
            toggleRegionExpansion(regionKey);
            return;
        }
        
        // 4. Toggle región completa (checkbox del continente)
        if (e.target.closest('.region-checkbox') && e.target.closest('.region-header')) {
            e.stopPropagation();
            const regionKey = e.target.closest('.region-header').dataset.region;
            toggleRegion(regionKey);
            return;
        }
        
        // 5. Expandir región al hacer clic en header (área vacía)
        if (e.target.closest('.region-header')) {
            e.stopPropagation();
            const regionKey = e.target.closest('.region-header').dataset.region;
            toggleRegionExpansion(regionKey);
            return;
        }
    });
}

// Alternar expansión/colapso de regiones
function toggleRegionExpansion(regionKey) {
    console.log(`🔧 toggleRegionExpansion(${regionKey}) iniciando`);
    
    const header = document.querySelector(`[data-region="${regionKey}"].region-header`);
    const details = document.querySelector(`[data-region="${regionKey}"].region-details`);
    
    if (!header || !details) {
        console.log(`❌ No se encontró header o details para ${regionKey}`);
        return;
    }
    
    const expandBtn = header.querySelector('.expand-btn');
    const chevronIcon = expandBtn?.querySelector('i');
    
    const isExpanded = header.classList.contains('expanded');
    console.log(`📋 ${regionKey} estaba expandido: ${isExpanded}`);
    
    if (isExpanded) {
        // Colapsar
        header.classList.remove('expanded');
        details.classList.remove('show');
        details.style.display = 'none';
        if (chevronIcon) chevronIcon.className = 'fa-solid fa-chevron-down';
        console.log(`📁 ${regionKey} colapsado`);
    } else {
        // Expandir
        header.classList.add('expanded');
        details.classList.add('show');
        details.style.display = 'block';
        if (chevronIcon) chevronIcon.className = 'fa-solid fa-chevron-up';
        console.log(`📂 ${regionKey} expandido`);
    }
    
    // Actualizar estado de controles de vista
    updateViewControlStates();
    
    // Actualizar default label si es Europa
    if (regionKey === 'europe') {
        updateDefaultLabel();
    }
}

// Alternar estado de región completa (lógica de 3 estados)
function toggleRegion(regionKey) {
    console.log(`🖱️ toggleRegion() llamada para: ${regionKey}`);
    
    const region = state.regions[regionKey];
    const currentState = getContinentState(region);
    
    switch (currentState) {
        case 'all':
            // De todos seleccionados → parcial (solo base regions)
            // Verificar que no se quede sin regiones base
            const hasBaseCities = region.cities.some(c => c.baseRegion);
            if (hasBaseCities && getTotalBaseRegions() === region.cities.filter(c => c.baseRegion).length) {
                showToast('warning', 'Cannot disable region', 'This region contains the only BASE regions. Each application requires at least one BASE region.');
                return;
            }
            
            // Deshabilitar enabledRegions pero mantener baseRegions
            region.cities.forEach(city => {
                city.enabledRegion = false;
                city.selected = city.baseRegion; // Solo queda seleccionado si es base
            });
            break;
            
        case 'partial':
            // De parcial → ninguno seleccionado
            // Verificar que no se quede sin regiones base
            const currentBaseCities = region.cities.filter(c => c.baseRegion);
            if (currentBaseCities.length > 0 && getTotalBaseRegions() === currentBaseCities.length) {
                showToast('warning', 'Cannot disable region', 'This region contains the only BASE regions. Each application requires at least one BASE region.');
                return;
            }
            
            // Deshabilitar todo
            region.cities.forEach(city => {
                city.enabledRegion = false;
                city.baseRegion = false;
                city.selected = false;
            });
            break;
            
        case 'none':
            // De ninguno → todos seleccionados
            region.cities.forEach(city => {
                city.enabledRegion = true;
                city.selected = true;
            });
            break;
    }
    
    // Regenerar contenido
    regenerateRegionContent();
    updateCounts();
    
    // Auto-expandir SOLO el continente clickeado si estaba colapsado
    setTimeout(() => {
        const header = document.querySelector(`[data-region="${regionKey}"].region-header`);
        if (header && !header.classList.contains('expanded')) {
            console.log(`🔧 Auto-expandiendo ${regionKey} porque estaba colapsado`);
            toggleRegionExpansion(regionKey);
            
            // Scroll automático al continente seleccionado
            setTimeout(() => {
                header.scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'start',
                    inline: 'nearest'
                });
                console.log(`📍 Scrolleando a ${regionKey}`);
            }, 100);
        } else {
            console.log(`ℹ️ ${regionKey} ya estaba expandido, no se auto-expande`);
        }
    }, 50);
}

// Actualizar solo un elemento de ciudad específico
function updateCityElement(regionKey, cityName) {
    const region = state.regions[regionKey];
    const city = region.cities.find(c => c.name === cityName);
    
    if (!city) return;
    
    // Encontrar el elemento en el DOM
    const cityItems = document.querySelectorAll('.region-item');
    let targetItem = null;
    
    for (const item of cityItems) {
        const itemCityName = item.querySelector('.city-name').textContent;
        if (itemCityName === cityName) {
            targetItem = item;
            break;
        }
    }
    
    if (targetItem) {
        const isSelected = city.enabledRegion || city.baseRegion;
        const checkbox = targetItem.querySelector('.region-checkbox');
        const checkboxIcon = checkbox.querySelector('i');
        const baseTag = targetItem.querySelector('.base-tag');
        const baseIcon = baseTag.querySelector('i');
        
        // Actualizar clase de selección
        if (isSelected) {
            targetItem.classList.add('selected');
            checkbox.classList.add('checked');
            checkboxIcon.className = 'fa-solid fa-square-check';
        } else {
            targetItem.classList.remove('selected');
            checkbox.classList.remove('checked');
            checkboxIcon.className = 'fa-regular fa-square';
        }
        
        // Actualizar base tag
        if (city.baseRegion) {
            baseTag.classList.add('active');
            baseIcon.className = 'fa-solid fa-check';
        } else {
            baseTag.classList.remove('active');
            baseIcon.className = 'fa-solid fa-circle-plus';
        }
    }
}

// Alternar estado de ciudad habilitada
function toggleCityEnabled(regionKey, cityName) {
    const region = state.regions[regionKey];
    const city = region.cities.find(c => c.name === cityName);
    
    if (city) {
        city.enabledRegion = !city.enabledRegion;
        
        // La ciudad está seleccionada si tiene enabledRegion O baseRegion
        city.selected = city.enabledRegion || city.baseRegion;
        
        // Actualizar estado de la región
        region.enabled = region.cities.some(c => c.enabledRegion || c.baseRegion);
        
        // Actualizar solo este elemento específico
        updateCityElement(regionKey, cityName);
        
        // Actualizar display de la región padre
        updateRegionDisplay(regionKey);
        
        // Actualizar contadores
        updateCounts();
    }
}

// Alternar estado de ciudad base
function toggleCityBase(regionKey, cityName) {
    const region = state.regions[regionKey];
    const city = region.cities.find(c => c.name === cityName);
    
    if (city) {
        const newBaseState = !city.baseRegion;
        
        // Validación: al menos una región base debe estar habilitada
        if (!newBaseState && getTotalBaseRegions() === 1 && city.baseRegion) {
            showToast('warning', 'BASE region required', 'Each application requires at least one BASE region.');
            return;
        }
        
        city.baseRegion = newBaseState;
        
        // La ciudad está seleccionada si tiene enabledRegion O baseRegion
        city.selected = city.enabledRegion || city.baseRegion;
        
        // Actualizar estado de la región
        region.enabled = region.cities.some(c => c.enabledRegion || c.baseRegion);
        
        // Actualizar solo este elemento específico
        updateCityElement(regionKey, cityName);
        
        // Actualizar display de la región padre
        updateRegionDisplay(regionKey);
        
        // Actualizar contadores
        updateCounts();
    }
}

// Regenerar contenido SIN preservar scroll para evitar parpadeo
function regenerateRegionContent() {
    console.log('🔄 regenerateRegionContent() llamada');
    
    // Solo regenerar el contenido, no restaurar expansiones
    generateRegionContent();
    
    console.log('✅ Contenido regenerado - todos los continentes deben estar colapsados');
}

// Expandir todos los continentes
function expandAllContinents() {
    console.log('🔽 Expandiendo todos los continentes');
    
    Object.keys(state.regions).forEach(regionKey => {
        const header = document.querySelector(`[data-region="${regionKey}"].region-header`);
        const details = document.querySelector(`[data-region="${regionKey}"].region-details`);
        
        if (header && details && !header.classList.contains('expanded')) {
            toggleRegionExpansion(regionKey);
        }
    });
    
    // Actualizar estado de controles
    updateViewControlStates();
    
    // Actualizar default label (Europa ahora está expandida)
    updateDefaultLabel();
    
    showToast('success', 'Expanded', 'All continents have been expanded.');
}

// Colapsar todos los continentes
function collapseAllContinents() {
    console.log('🔼 Colapsando todos los continentes');
    
    Object.keys(state.regions).forEach(regionKey => {
        const header = document.querySelector(`[data-region="${regionKey}"].region-header`);
        const details = document.querySelector(`[data-region="${regionKey}"].region-details`);
        
        if (header && details && header.classList.contains('expanded')) {
            toggleRegionExpansion(regionKey);
        }
    });
    
    // Actualizar estado de controles
    updateViewControlStates();
    
    // Actualizar default label (Europa ahora está colapsada)
    updateDefaultLabel();
    
    showToast('success', 'Collapsed', 'All continents have been collapsed.');
}

// Habilitar todas las regiones
function enableAllRegions(isEnabledColumn) {
    Object.keys(state.regions).forEach(regionKey => {
        const region = state.regions[regionKey];
        region.enabled = true;
        region.cities.forEach(city => {
            if (isEnabledColumn) {
                city.enabledRegion = true;
                city.selected = true;
            } else {
                city.baseRegion = true;
            }
        });
    });
    regenerateRegionContent();
    updateCounts();
    
    // Toast notification
    if (isEnabledColumn) {
        showToast('success', 'All enabled', 'All regions have been enabled for dynamic provisioning.');
    } else {
        showToast('success', 'All BASE set', 'All regions have been set as BASE regions.');
    }
}

// Limpiar todas las regiones
function clearAllRegions(isEnabledColumn) {
    if (!isEnabledColumn) {
        console.log('🏠 Ejecutando "Default" - reseteando BASE regions a solo Amsterdam');
        
        // Validación para regiones base
        // Usar toast informativo en lugar de confirm
        showToast('info', 'BASE regions cleared', 'All BASE regions have been cleared. Amsterdam has been kept as the default BASE region.');
        
        // Mantener al menos Amsterdam como base
        Object.keys(state.regions).forEach(regionKey => {
            const region = state.regions[regionKey];
            region.cities.forEach(city => {
                const wasBase = city.baseRegion;
                city.baseRegion = city.name === 'Amsterdam';
                if (wasBase !== city.baseRegion) {
                    console.log(`🔄 ${city.name}: BASE ${wasBase} → ${city.baseRegion}`);
                }
            });
            region.enabled = region.cities.some(c => c.enabledRegion || c.baseRegion);
        });
    } else {
        Object.keys(state.regions).forEach(regionKey => {
            const region = state.regions[regionKey];
            region.cities.forEach(city => {
                city.enabledRegion = false;
                city.selected = false;
            });
            region.enabled = region.cities.some(c => c.baseRegion);
        });
        
        // Toast notification para enabled regions
        showToast('success', 'All cleared', 'All enabled regions have been cleared.');
    }
    regenerateRegionContent();
    updateCounts();
    
    // Forzar actualización del label de default después de regenerar contenido
    setTimeout(() => {
        updateDefaultLabel();
    }, 100);
}

// Sistema de Toast Notifications
function showToast(type, title, message, duration = 5000) {
    const container = document.getElementById('toast-container');
    
    // Crear elemento toast
    const toast = document.createElement('div');
    toast.className = 'toast';
    
    // Determinar icono según el tipo
    let iconClass;
    switch (type) {
        case 'warning':
            iconClass = 'fa-solid fa-exclamation-triangle';
            break;
        case 'error':
            iconClass = 'fa-solid fa-circle-xmark';
            break;
        case 'success':
            iconClass = 'fa-solid fa-circle-check';
            break;
        case 'info':
        default:
            iconClass = 'fa-solid fa-circle-info';
            break;
    }
    
    toast.innerHTML = `
        <div class="toast-icon ${type}">
            <i class="${iconClass}"></i>
        </div>
        <div class="toast-content">
            <p class="toast-title">${title}</p>
            <p class="toast-message">${message}</p>
        </div>
        <button class="toast-close" onclick="closeToast(this)">
            <i class="fa-solid fa-xmark"></i>
        </button>
    `;
    
    container.appendChild(toast);
    
    // Mostrar toast con animación
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);
    
    // Auto-remover después del tiempo especificado
    setTimeout(() => {
        closeToast(toast.querySelector('.toast-close'));
    }, duration);
    
    return toast;
}

function closeToast(closeButton) {
    const toast = closeButton.closest('.toast');
    toast.classList.remove('show');
    toast.classList.add('hide');
    
    // Remover del DOM después de la animación
    setTimeout(() => {
        if (toast && toast.parentNode) {
            toast.parentNode.removeChild(toast);
        }
    }, 300);
}

// Funciones para preservar posición de scroll
function saveScrollPosition() {
    return {
        top: window.scrollY || document.documentElement.scrollTop,
        left: window.scrollX || document.documentElement.scrollLeft
    };
}

function restoreScrollPosition(position) {
    if (position) {
        // Usar requestAnimationFrame para mejor sincronización
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                window.scrollTo({
                    top: position.top,
                    left: position.left,
                    behavior: 'instant'
                });
            });
        });
    }
}

// Determinar estado del continente basado en selección de países
function getContinentState(region) {
    const selectedCities = region.cities.filter(c => c.enabledRegion || c.baseRegion);
    const totalCities = region.cities.length;
    
    if (selectedCities.length === 0) {
        return 'none'; // Ninguno seleccionado
    } else if (selectedCities.length === totalCities) {
        return 'all'; // Todos seleccionados
    } else {
        return 'partial'; // Algunos seleccionados
    }
}

// Actualizar visualización de región
function updateRegionDisplay(regionKey) {
    const region = state.regions[regionKey];
    const header = document.querySelector(`[data-region="${regionKey}"].region-header`);
    const checkbox = header.querySelector('.region-checkbox');
    const checkboxIcon = checkbox.querySelector('i');
    
    const continentState = getContinentState(region);
    
    // Actualizar icono según el estado
    switch (continentState) {
        case 'all':
            checkbox.classList.add('checked');
            checkboxIcon.className = 'fa-solid fa-square-check';
            region.enabled = true;
            break;
        case 'partial':
            checkbox.classList.add('checked');
            checkboxIcon.className = 'fa-solid fa-square-minus';
            region.enabled = true;
            break;
        case 'none':
            checkbox.classList.remove('checked');
            checkboxIcon.className = 'fa-regular fa-square';
            region.enabled = false;
            break;
    }
    
    // Actualizar contadores de la región
    const enabledCount = region.cities.filter(c => c.enabledRegion).length;
    const baseCount = region.cities.filter(c => c.baseRegion).length;
    
    const enabledBadge = header.querySelector('.enabled-regions-label .badge');
    const baseBadge = header.querySelector('.base-regions-label .badge');
    
    if (enabledBadge) enabledBadge.textContent = enabledCount.toString();
    if (baseBadge) baseBadge.textContent = baseCount.toString();
}

// Función eliminada - ya no es necesaria porque regeneramos todo el contenido

// Función auxiliar para obtener total de regiones base
function getTotalBaseRegions() {
    let total = 0;
    Object.values(state.regions).forEach(region => {
        total += region.cities.filter(c => c.baseRegion).length;
    });
    return total;
}

// Función auxiliar para obtener total de regiones habilitadas
function getTotalEnabledRegions() {
    let total = 0;
    Object.values(state.regions).forEach(region => {
        total += region.cities.filter(c => c.enabledRegion).length;
    });
    return total;
}

// Actualizar contadores globales
function updateCounts() {
    const totalEnabledRegions = getTotalEnabledRegions();
    const totalBaseRegions = getTotalBaseRegions();
    
    const enabledCount = document.getElementById('enabled-count');
    const baseCount = document.getElementById('base-count');
    
    if (enabledCount) enabledCount.textContent = `${totalEnabledRegions}/10`;
    if (baseCount) baseCount.textContent = `${totalBaseRegions}/10`;
    
    // Actualizar contadores individuales de cada región
    Object.keys(state.regions).forEach(regionKey => {
        updateRegionDisplay(regionKey);
    });
    
    // Actualizar estado de botones de control
    updateControlButtonStates();
}

// Función para actualizar el estado de todos los botones de control
function updateControlButtonStates() {
    updateEnabledControlStates();
    updateBaseControlStates();
    updateViewControlStates();
    updateDefaultLabel();
}

// Función para actualizar controles de Enabled Regions
function updateEnabledControlStates() {
    const enabledButton = document.getElementById('enable-all-enabled');
    const clearButton = document.getElementById('clear-all-enabled');
    
    const totalCities = Object.values(state.regions).reduce((count, region) => count + region.cities.length, 0);
    const enabledCount = Object.values(state.regions).reduce((count, region) => {
        return count + region.cities.filter(city => city.enabledRegion).length;
    }, 0);
    
    // Deshabilitar "All" si todas están enabled
    enabledButton.disabled = (enabledCount === totalCities);
    
    // Deshabilitar "Clear" si ninguna está enabled
    clearButton.disabled = (enabledCount === 0);
    
    console.log('🔄 Enabled controls:', { enabledCount, totalCities, allEnabled: enabledButton.disabled, clearDisabled: clearButton.disabled });
}

// Función para actualizar controles de Base Regions
function updateBaseControlStates() {
    const enabledButton = document.getElementById('enable-all-base');
    const defaultButton = document.getElementById('clear-all-base');
    
    const totalCities = Object.values(state.regions).reduce((count, region) => count + region.cities.length, 0);
    const baseCount = Object.values(state.regions).reduce((count, region) => {
        return count + region.cities.filter(city => city.baseRegion).length;
    }, 0);
    
    // Verificar si solo Amsterdam es BASE
    const baseCities = [];
    Object.values(state.regions).forEach(region => {
        region.cities.forEach(city => {
            if (city.baseRegion) {
                baseCities.push(city.name);
            }
        });
    });
    const isOnlyAmsterdamBase = baseCities.length === 1 && baseCities[0] === 'Amsterdam';
    
    // Deshabilitar "All" si todas están BASE
    enabledButton.disabled = (baseCount === totalCities);
    
    // Deshabilitar "Default" si solo Amsterdam es BASE
    defaultButton.disabled = isOnlyAmsterdamBase;
    
    console.log('🏠 Base controls:', { baseCount, totalCities, baseCities, allEnabled: enabledButton.disabled, defaultDisabled: defaultButton.disabled });
}

// Función para actualizar controles de View (Expand/Collapse)
function updateViewControlStates() {
    const expandButton = document.getElementById('expand-all');
    const collapseButton = document.getElementById('collapse-all');
    
    const regionHeaders = document.querySelectorAll('.region-header');
    let expandedCount = 0;
    let totalRegions = regionHeaders.length;
    
    regionHeaders.forEach(header => {
        if (header.classList.contains('expanded')) {
            expandedCount++;
        }
    });
    
    // Deshabilitar "Expand" si todas están expandidas
    expandButton.disabled = (expandedCount === totalRegions);
    
    // Deshabilitar "Collapse" si ninguna está expandida
    collapseButton.disabled = (expandedCount === 0);
    
    console.log('👁️ View controls:', { expandedCount, totalRegions, expandDisabled: expandButton.disabled, collapseDisabled: collapseButton.disabled });
}

// Función para determinar si debe mostrar el label de default
function shouldShowDefaultLabel() {
    const enabledCount = Object.values(state.regions).reduce((count, region) => {
        return count + region.cities.filter(city => city.enabledRegion).length;
    }, 0);
    
    // Verificar si solo Amsterdam es BASE
    const baseCities = [];
    Object.values(state.regions).forEach(region => {
        region.cities.forEach(city => {
            if (city.baseRegion) {
                baseCities.push(city.name);
            }
        });
    });
    const isOnlyAmsterdamBase = baseCities.length === 1 && baseCities[0] === 'Amsterdam';
    
    // Mostrar label si:
    // 1. No hay enabled regions Y solo Amsterdam es BASE (estado inicial)
    // 2. O después de hacer "Default" (solo Amsterdam BASE, sin importar enabled)
    const shouldShow = enabledCount === 0 && isOnlyAmsterdamBase;
    
    console.log('🏷️ shouldShowDefaultLabel():', { 
        enabledCount, 
        baseCities, 
        isOnlyAmsterdamBase, 
        shouldShow 
    });
    
    return shouldShow;
}

// Función para actualizar el label de default en Europa
function updateDefaultLabel() {
    console.log('🏷️ updateDefaultLabel() iniciando...');
    
    const europeHeader = document.querySelector('[data-region="europe"].region-header');
    if (!europeHeader) {
        console.log('❌ No se encontró header de Europa');
        return;
    }
    
    // Remover label existente si existe
    const existingLabel = europeHeader.querySelector('.default-label');
    if (existingLabel) {
        console.log('🗑️ Removiendo label existente');
        existingLabel.remove();
    }
    
    // Verificar si debe mostrar el label
    if (!shouldShowDefaultLabel()) {
        console.log('📋 Default label: ocultado (condiciones no cumplidas)');
        return;
    }
    
    // Determinar si Europa está expandida
    const isEuropeExpanded = europeHeader.classList.contains('expanded');
    console.log(`🌍 Europa expandida: ${isEuropeExpanded}`);
    
    // Crear el label
    const label = document.createElement('span');
    label.className = 'default-label';
    
    if (isEuropeExpanded) {
        // Si está expandida, solo mostrar "DEFAULT" (Amsterdam es visible)
        label.innerHTML = `
            <i class="fa-solid fa-home"></i>
            <span>DEFAULT</span>
        `;
        console.log('✅ Default label creado: "DEFAULT" (Europa expandida)');
    } else {
        // Si está colapsada, mostrar "Amsterdam DEFAULT" (Amsterdam no es visible)
        label.innerHTML = `
            <i class="fa-solid fa-home"></i>
            <span>Amsterdam DEFAULT</span>
        `;
        console.log('✅ Default label creado: "Amsterdam DEFAULT" (Europa colapsada)');
    }
    
    // Insertar el label después del nombre de la región
    const regionName = europeHeader.querySelector('.region-name');
    if (regionName) {
        regionName.insertAdjacentElement('afterend', label);
        console.log('✅ Default label insertado en el DOM');
    } else {
        console.log('❌ No se encontró .region-name para insertar el label');
    }
}



// Agregar efectos visuales mejorados
function addVisualEffects() {
    // Efecto hover para botones
    document.querySelectorAll('.btn-cta').forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-1px)';
            this.style.boxShadow = '0px 2px 4px 0px rgba(12, 12, 12, 0.1)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0px 1px 2px 0px rgba(12, 12, 12, 0.05)';
        });
    });
    
    // Efecto ripple para checkboxes
    document.querySelectorAll('.region-checkbox').forEach(checkbox => {
        checkbox.addEventListener('click', function(e) {
            const ripple = document.createElement('div');
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(47, 197, 132, 0.3)';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple 0.6s linear';
            ripple.style.left = '0';
            ripple.style.top = '0';
            ripple.style.width = '100%';
            ripple.style.height = '100%';
            
            this.style.position = 'relative';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Añadir animación CSS para el efecto ripple
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
    
    .region-header {
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    .region-details {
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    .region-item {
        transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    .btn-cta {
        transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    .region-checkbox {
        transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    }
`;
document.head.appendChild(style);

// Inicializar efectos visuales cuando se carga el DOM
document.addEventListener('DOMContentLoaded', addVisualEffects);
