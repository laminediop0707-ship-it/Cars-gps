// 🗺️ Simulation GPS / Navigation Temps Réel
let isNavigating = false;
let trafficStatus = 'fluide';
let darkMode = false;

function startNavigation() {
    isNavigating = true;
    updateMapStatus(`🚗 Navigation active → Plateau → NGor (12.4km | 22min)`);
    speak('Navigation démarrée vers NGor. Suivez la route principale.');
    simulateRoute();
}

function showTraffic() {
    const incidents = ['Bouchon Almadies', 'Travaux Virage', 'Accident Route VDN'];
    trafficStatus = incidents[Math.floor(Math.random()*3)];
    updateMapStatus(`🟡 Trafic: ${trafficStatus} | Recalcul en 3s`);
    speak(`Trafic ${trafficStatus.toLowerCase()}. Recalcul d'itinéraire.`);
}

function centerDakar() {
    updateMapStatus('📍 Centré Dakar - Plateau (14.7167, -17.4677)');
}

function toggleDark() {
    darkMode = !darkMode;
    document.body.style.background = darkMode ? 
        'linear-gradient(135deg, #000000 0%, #1a1a2e 100%)' : 
        'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)';
    updateMapStatus(`🌙 Mode ${darkMode ? 'Nuit' : 'Jour'} activé`);
}

function updateMapStatus(text) {
    document.getElementById('mapStatus').textContent = text;
}

function speak(text) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'fr-FR';
    speechSynthesis.speak(utterance);
}

// API Backend Simulation
function testRouting() {
    document.getElementById('apiResult').innerHTML = `
        <pre>
🧭 POST /api/route
Dakar Plateau → Aéroport (14.7,-17.46)
→ Distance: 12.4 km
→ Durée: 22 min (trafic fluide)
→ Carburant: 1.2L
→ ETA: 14:25
💾 Cache Redis: 50ms
        </pre>`;
}

function testTraffic() {
    document.getElementById('apiResult').innerHTML = `
        <pre>
🟡 GET /api/traffic/dakar
→ Status: FIABLE
→ Incidents: 2 (VDN, Almadies)
→ Densité: 68%
→ Vitesse moyenne: 32 km/h
🔄 Refresh: toutes 30s
        </pre>`;
}

function testPOI() {
    document.getElementById('apiResult').innerHTML = `
        <pre>
📍 GET /api/pois?type=essence&lat=14.7&lon=-17.46
→ Total: 12 stations (2km)
→ Total: 650 CFA/L
→ Shell: 645 CFA/L ← Meilleur prix
→ Ouvert 24/7 ✓
        </pre>`;
}

// Simulation route temps réel
function simulateRoute() {
    if (!isNavigating) return;
    const instructions = [
        'Dans 300m, tournez à gauche',
        'Suivez la route principale 2km',
        'Attention dos d\'âne',
        'Tournez à droite sur VDN'
    ];
    setTimeout(() => {
        if (isNavigating) {
            speak(instructions[Math.floor(Math.random()*4)]);
            simulateRoute();
        }
    }, 8000);
}

// Auto-centre Dakar au chargement
window.onload = () => centerDakar();
