// Schedule data
const schedule = {
    'lundi': [
        { time: '06:30-07:00', activity: 'Réveil et hydratation', type: 'wellness', description: '500ml d\'eau au réveil' },
        { time: '07:00-07:30', activity: 'Routine matinale', type: 'wellness', description: 'Douche, soins visage, petit-déjeuner équilibré' },
        { time: '07:30-08:00', activity: 'Trajet école', type: 'other' },
        { time: '08:50-12:00', activity: 'Cours: L\'être humain + Littérature', type: 'school', location: 'D-310, G-109' },
        { time: '12:00-13:00', activity: 'Pause déjeuner', type: 'wellness', description: 'Repas équilibré, hydratation' },
        { time: '13:00-15:00', activity: 'Temps libre / Études', type: 'study', description: 'Révisions ou devoirs' },
        { time: '15:00-16:00', activity: 'Activité physique', type: 'fitness', description: '30min cardio + 30min renforcement' },
        { time: '16:00-17:00', activity: 'Cours: Programmation orient', type: 'school', location: 'G-010' },
        { time: '17:00-18:00', activity: 'Retour et détente', type: 'other' },
        { time: '18:00-19:00', activity: 'Dîner', type: 'wellness', description: 'Repas équilibré en famille' },
        { time: '19:00-21:00', activity: 'Études concentrées', type: 'study', description: 'Devoirs et révisions importantes' },
        { time: '21:00-22:00', activity: 'Routine du soir', type: 'wellness', description: 'Soins peau, préparation sommeil' },
        { time: '22:00', activity: 'Coucher', type: 'wellness', description: '8h de sommeil recommandées' }
    ],
    'mardi': [
        { time: '06:30-07:00', activity: 'Réveil et hydratation', type: 'wellness' },
        { time: '07:00-07:30', activity: 'Routine matinale', type: 'wellness' },
        { time: '07:30-08:00', activity: 'Trajet école', type: 'other' },
        { time: '08:00-13:00', activity: 'Matinée libre / Études', type: 'study', description: 'Révisions approfondies' },
        { time: '13:00-14:00', activity: 'Pause déjeuner', type: 'wellness' },
        { time: '14:00-15:00', activity: 'Activité physique', type: 'fitness', description: 'Yoga ou pilates + étirements' },
        { time: '15:00-17:00', activity: 'Cours: Programmation web', type: 'school', location: 'G-008' },
        { time: '17:00-18:00', activity: 'Cours: Entraînement et yoga', type: 'school', location: 'PALESTRE' },
        { time: '18:00-19:00', activity: 'Retour et détente', type: 'other' },
        { time: '19:00-20:00', activity: 'Dîner', type: 'wellness' },
        { time: '20:00-21:30', activity: 'Études', type: 'study' },
        { time: '21:30-22:00', activity: 'Routine du soir', type: 'wellness' },
        { time: '22:00', activity: 'Coucher', type: 'wellness' }
    ],
    'mercredi': [
        { time: '06:30-07:00', activity: 'Réveil et hydratation', type: 'wellness' },
        { time: '07:00-07:30', activity: 'Routine matinale', type: 'wellness' },
        { time: '07:30-08:00', activity: 'Trajet école', type: 'other' },
        { time: '08:00-11:00', activity: 'Matinée libre / Études', type: 'study' },
        { time: '11:00-12:00', activity: 'Activité physique matinale', type: 'fitness', description: 'Cardio léger + marche' },
        { time: '12:00-13:00', activity: 'Cours: Encadrement', type: 'school', location: 'Classroom' },
        { time: '13:00-14:00', activity: 'Pause déjeuner', type: 'wellness' },
        { time: '14:00-17:00', activity: 'Cours: Langue anglaise', type: 'school', location: 'J-009, J-015' },
        { time: '17:00-18:00', activity: 'Retour', type: 'other' },
        { time: '18:00-19:00', activity: 'Dîner', type: 'wellness' },
        { time: '19:00-21:00', activity: 'Études', type: 'study' },
        { time: '21:00-22:00', activity: 'Routine du soir + soins', type: 'wellness', description: 'Masque visage 1x/semaine' },
        { time: '22:00', activity: 'Coucher', type: 'wellness' }
    ],
    'jeudi': [
        { time: '06:30-07:00', activity: 'Réveil et hydratation', type: 'wellness' },
        { time: '07:00-07:30', activity: 'Routine matinale', type: 'wellness' },
        { time: '07:30-08:00', activity: 'Trajet école', type: 'other' },
        { time: '08:50-12:00', activity: 'Cours: Programmation de jeu + Littérature', type: 'school', location: 'G-008, G-204' },
        { time: '12:00-13:00', activity: 'Pause déjeuner', type: 'wellness' },
        { time: '13:00-15:00', activity: 'Temps libre / Études', type: 'study' },
        { time: '15:00-16:00', activity: 'Activité physique', type: 'fitness', description: 'Renforcement musculaire' },
        { time: '16:00-17:00', activity: 'Cours: Programmation orient', type: 'school', location: 'G-010' },
        { time: '17:00-18:00', activity: 'Retour', type: 'other' },
        { time: '18:00-19:00', activity: 'Dîner', type: 'wellness' },
        { time: '19:00-21:00', activity: 'Études', type: 'study' },
        { time: '21:00-22:00', activity: 'Routine du soir', type: 'wellness' },
        { time: '22:00', activity: 'Coucher', type: 'wellness' }
    ],
    'vendredi': [
        { time: '06:30-07:00', activity: 'Réveil et hydratation', type: 'wellness' },
        { time: '07:00-07:30', activity: 'Routine matinale', type: 'wellness' },
        { time: '07:30-08:00', activity: 'Trajet école', type: 'other' },
        { time: '08:50-10:00', activity: 'Cours: Électronique', type: 'school', location: 'C-031, C-033' },
        { time: '10:00-13:00', activity: 'Matinée libre / Études', type: 'study' },
        { time: '13:00-14:00', activity: 'Pause déjeuner', type: 'wellness' },
        { time: '14:00-15:00', activity: 'Activité physique', type: 'fitness', description: 'Cardio danse ou zumba' },
        { time: '15:00-17:00', activity: 'Cours: Base de données', type: 'school', location: 'G-010' },
        { time: '17:00-18:00', activity: 'Retour', type: 'other' },
        { time: '18:00-19:00', activity: 'Dîner', type: 'wellness' },
        { time: '19:00-20:30', activity: 'Études légères', type: 'study' },
        { time: '20:30-22:00', activity: 'Détente et soins', type: 'wellness', description: 'Temps pour toi' },
        { time: '22:00', activity: 'Coucher', type: 'wellness' }
    ],
    'samedi': [
        { time: '07:30-08:00', activity: 'Réveil naturel et hydratation', type: 'wellness' },
        { time: '08:00-09:00', activity: 'Routine matinale étendue', type: 'wellness' },
        { time: '09:00-10:30', activity: 'Activité physique complète', type: 'fitness', description: '45min cardio + 45min renforcement' },
        { time: '10:30-12:00', activity: 'Études concentrées', type: 'study', description: 'Révisions de la semaine' },
        { time: '12:00-13:00', activity: 'Déjeuner', type: 'wellness' },
        { time: '13:00-15:00', activity: 'Temps libre', type: 'other', description: 'Activités personnelles' },
        { time: '15:00-17:00', activity: 'Études / Projets', type: 'study' },
        { time: '17:00-18:00', activity: 'Soins beauté approfondis', type: 'wellness', description: 'Masque, gommage, etc.' },
        { time: '18:00-19:00', activity: 'Dîner', type: 'wellness' },
        { time: '19:00-22:00', activity: 'Détente et loisirs', type: 'other' },
        { time: '22:30', activity: 'Coucher', type: 'wellness' }
    ],
    'dimanche': [
        { time: '08:00-09:00', activity: 'Réveil et routine', type: 'wellness' },
        { time: '09:00-10:00', activity: 'Activité physique douce', type: 'fitness', description: 'Yoga ou marche' },
        { time: '10:00-12:00', activity: 'Études', type: 'study', description: 'Préparation semaine' },
        { time: '12:00-13:00', activity: 'Déjeuner', type: 'wellness' },
        { time: '13:00-15:00', activity: 'Temps libre / Famille', type: 'other' },
        { time: '15:00-17:00', activity: 'Études', type: 'study' },
        { time: '17:00-18:00', activity: 'Préparation semaine', type: 'other', description: 'Organisation, repas' },
        { time: '18:00-19:00', activity: 'Dîner', type: 'wellness' },
        { time: '19:00-21:00', activity: 'Détente', type: 'other' },
        { time: '21:00-22:00', activity: 'Routine du soir', type: 'wellness' },
        { time: '22:00', activity: 'Coucher', type: 'wellness' }
    ]
};

// Icons SVG
const icons = {
    wellness: '<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path>',
    fitness: '<path d="M6.5 6.5h11v11h-11z"></path><path d="M21 12h-3M6 12H3M12 21v-3M12 6V3"></path>',
    study: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>',
    school: '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line>',
    other: '<circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>'
};

// State
let completedTasks = {};
let currentDay = getCurrentDay();

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Load saved tasks from localStorage
    const saved = localStorage.getItem('completedTasks');
    if (saved) {
        completedTasks = JSON.parse(saved);
    }
    
    updateCurrentDate();
    initTabs();
    renderDaySelector();
    renderSchedule(currentDay);
    updateProgress();
    setInterval(updateCurrentDate, 60000);
});

// Update current date
function updateCurrentDate() {
    const dateElement = document.getElementById('current-date');
    const now = new Date();
    const options = { weekday: 'long', day: 'numeric', month: 'long' };
    dateElement.textContent = now.toLocaleDateString('fr-FR', options);
}

// Get current day
function getCurrentDay() {
    const days = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
    return days[new Date().getDay()];
}

// Initialize tabs
function initTabs() {
    const tabs = document.querySelectorAll('.nav-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tabName = tab.dataset.tab;
            switchTab(tabName);
        });
    });
}

// Switch tab
function switchTab(tabName) {
    // Update nav tabs
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.classList.remove('active');
        if (tab.dataset.tab === tabName) {
            tab.classList.add('active');
        }
    });
    
    // Update content
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById(`${tabName}-tab`).classList.add('active');
}

// Render day selector
function renderDaySelector() {
    const selector = document.getElementById('day-selector');
    const days = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
    
    selector.innerHTML = days.map(day => `
        <button class="day-button ${day === currentDay ? 'active' : ''}" onclick="selectDay('${day}')">
            ${day.charAt(0).toUpperCase() + day.slice(1)}
        </button>
    `).join('');
}

// Select day
function selectDay(day) {
    currentDay = day;
    renderDaySelector();
    renderSchedule(day);
    updateProgress();
}

// Calculate completion rate
function calculateCompletionRate(day) {
    const tasks = schedule[day] || [];
    if (tasks.length === 0) return 0;
    
    const completed = tasks.filter((_, index) => {
        const taskKey = `${day}-${index}`;
        return completedTasks[taskKey];
    }).length;
    
    return Math.round((completed / tasks.length) * 100);
}

// Update progress bar
function updateProgress() {
    const rate = calculateCompletionRate(currentDay);
    const progressBar = document.getElementById('progress-bar');
    const progressText = document.getElementById('progress-text');
    
    if (progressBar && progressText) {
        progressBar.style.width = `${rate}%`;
        progressText.textContent = `${rate}% complété`;
    }
}

// Render schedule
function renderSchedule(day) {
    const container = document.getElementById('schedule-container');
    const daySchedule = schedule[day] || [];
    
    container.innerHTML = daySchedule.map((item, index) => {
        const taskKey = `${day}-${index}`;
        const isCompleted = completedTasks[taskKey] || false;
        
        return `
            <div class="schedule-card ${isCompleted ? 'completed' : ''} type-${item.type}">
                <div class="schedule-card-content">
                    <div class="schedule-icon">
                        <svg class="icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            ${icons[item.type]}
                        </svg>
                    </div>
                    
                    <div class="schedule-info">
                        <div class="schedule-time">
                            <span>${item.time}</span>
                            ${item.location ? `<span class="schedule-location">• ${item.location}</span>` : ''}
                        </div>
                        <h3 class="schedule-title ${isCompleted ? 'completed' : ''}">${item.activity}</h3>
                        ${item.description ? `<p class="schedule-description">${item.description}</p>` : ''}
                    </div>
                    
                    <div class="schedule-checkbox ${isCompleted ? 'checked' : ''}" onclick="toggleTask('${day}', ${index})">
                        ${isCompleted ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"></polyline></svg>' : ''}
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Toggle task
function toggleTask(day, index) {
    const taskKey = `${day}-${index}`;
    completedTasks[taskKey] = !completedTasks[taskKey];
    
    // Save to localStorage
    localStorage.setItem('completedTasks', JSON.stringify(completedTasks));
    
    // Update UI
    renderSchedule(day);
    updateProgress();
}

// Make functions global
window.selectDay = selectDay;
window.toggleTask = toggleTask;