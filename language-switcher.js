// ============ LANGUAGE SWITCHER FOR TALANTA SCOUT ============
// Add this script to enable English/French switching

const TalantaTranslations = {
    en: {
        // Navigation
        "home": "Home",
        "players": "Players",
        "scouts": "Scouts",
        "matches": "Matches",
        "reports": "Reports",
        "dashboard": "Dashboard",
        "profile": "Profile",
        "logout": "Logout",
        "login": "Login",
        "register": "Register",
        
        // Player related
        "player_name": "Player Name",
        "position": "Position",
        "age": "Age",
        "rating": "Rating",
        "skills": "Skills",
        "stats": "Statistics",
        "add_player": "Add Player",
        "edit_player": "Edit Player",
        "delete_player": "Delete Player",
        "search_players": "Search Players",
        
        // Match related
        "match_date": "Match Date",
        "venue": "Venue",
        "score": "Score",
        "result": "Result",
        "add_match": "Add Match",
        "upcoming_matches": "Upcoming Matches",
        "past_matches": "Past Matches",
        
        // General
        "save": "Save",
        "cancel": "Cancel",
        "submit": "Submit",
        "loading": "Loading...",
        "error": "Error",
        "success": "Success",
        "welcome": "Welcome to Talanta Scout",
        "description": "Talent scouting platform for football",
        "switch_to_french": "Switch to French",
        "switch_to_english": "Switch to English"
    },
    
    fr: {
        // Navigation
        "home": "Accueil",
        "players": "Joueurs",
        "scouts": "Scouts",
        "matches": "Matchs",
        "reports": "Rapports",
        "dashboard": "Tableau de bord",
        "profile": "Profil",
        "logout": "Déconnexion",
        "login": "Connexion",
        "register": "S'inscrire",
        
        // Player related
        "player_name": "Nom du joueur",
        "position": "Position",
        "age": "Âge",
        "rating": "Note",
        "skills": "Compétences",
        "stats": "Statistiques",
        "add_player": "Ajouter un joueur",
        "edit_player": "Modifier le joueur",
        "delete_player": "Supprimer le joueur",
        "search_players": "Rechercher des joueurs",
        
        // Match related
        "match_date": "Date du match",
        "venue": "Lieu",
        "score": "Score",
        "result": "Résultat",
        "add_match": "Ajouter un match",
        "upcoming_matches": "Matchs à venir",
        "past_matches": "Matchs passés",
        
        // General
        "save": "Enregistrer",
        "cancel": "Annuler",
        "submit": "Soumettre",
        "loading": "Chargement...",
        "error": "Erreur",
        "success": "Succès",
        "welcome": "Bienvenue sur Talanta Scout",
        "description": "Plateforme de détection de talents de football",
        "switch_to_french": "Passer en français",
        "switch_to_english": "Passer en anglais"
    }
};

// Initialize language system
class TalantaLanguageSwitcher {
    constructor() {
        this.currentLang = 'en';
        this.initialize();
    }
    
    initialize() {
        // Check for saved language preference
        const savedLang = localStorage.getItem('talanta_language');
        const browserLang = navigator.language.startsWith('fr') ? 'fr' : 'en';
        this.currentLang = savedLang || browserLang;
        
        // Apply language immediately
        this.applyLanguage();
        
        // Create language switcher button if not exists
        this.createLanguageSwitcher();
    }
    
    applyLanguage() {
        // Update all elements with data-talanta-lang attribute
        document.querySelectorAll('[data-talanta-lang]').forEach(element => {
            const key = element.getAttribute('data-talanta-lang');
            if (TalantaTranslations[this.currentLang] && TalantaTranslations[this.currentLang][key]) {
                // Handle different element types
                if (element.tagName === 'INPUT' && element.type === 'text' || 
                    element.tagName === 'INPUT' && element.type === 'search' ||
                    element.tagName === 'TEXTAREA') {
                    element.placeholder = TalantaTranslations[this.currentLang][key];
                } else if (element.tagName === 'INPUT' && element.type === 'submit' ||
                          element.tagName === 'BUTTON') {
                    element.value = TalantaTranslations[this.currentLang][key];
                    if (element.textContent) {
                        element.textContent = TalantaTranslations[this.currentLang][key];
                    }
                } else {
                    element.textContent = TalantaTranslations[this.currentLang][key];
                }
            }
        });
        
        // Update HTML lang attribute
        document.documentElement.lang = this.currentLang;
        
        // Save preference
        localStorage.setItem('talanta_language', this.currentLang);
    }
    
    createLanguageSwitcher() {
        // Check if switcher already exists
        if (document.getElementById('talanta-lang-switcher')) return;
        
        // Create switcher button
        const switcher = document.createElement('button');
        switcher.id = 'talanta-lang-switcher';
        switcher.className = 'talanta-lang-btn';
        switcher.innerHTML = this.currentLang === 'en' ? 'FR 🇫🇷' : 'EN 🇺🇸';
        switcher.title = this.currentLang === 'en' ? 
            TalantaTranslations['en']['switch_to_french'] : 
            TalantaTranslations['fr']['switch_to_english'];
        
        // Add styles
        switcher.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            padding: 8px 15px;
            background: #2c3e50;
            color: white;
            border: none;
            border-radius: 20px;
            cursor: pointer;
            font-size: 14px;
            font-weight: bold;
            z-index: 10000;
            box-shadow: 0 2px 10px rgba(0,0,0,0.2);
            transition: all 0.3s ease;
        `;
        
        switcher.onmouseover = () => {
            switcher.style.background = '#3498db';
            switcher.style.transform = 'scale(1.05)';
        };
        
        switcher.onmouseout = () => {
            switcher.style.background = '#2c3e50';
            switcher.style.transform = 'scale(1)';
        };
        
        // Add click event
        switcher.addEventListener('click', () => {
            this.currentLang = this.currentLang === 'en' ? 'fr' : 'en';
            this.applyLanguage();
            switcher.innerHTML = this.currentLang === 'en' ? 'FR 🇫🇷' : 'EN 🇺🇸';
            switcher.title = this.currentLang === 'en' ? 
                TalantaTranslations['en']['switch_to_french'] : 
                TalantaTranslations['fr']['switch_to_english'];
        });
        
        // Add to body
        document.body.appendChild(switcher);
    }
    
    switchLanguage(lang) {
        if (lang === 'en' || lang === 'fr') {
            this.currentLang = lang;
            this.applyLanguage();
            
            // Update switcher button if exists
            const switcher = document.getElementById('talanta-lang-switcher');
            if (switcher) {
                switcher.innerHTML = this.currentLang === 'en' ? 'FR 🇫🇷' : 'EN 🇺🇸';
                switcher.title = this.currentLang === 'en' ? 
                    TalantaTranslations['en']['switch_to_french'] : 
                    TalantaTranslations['fr']['switch_to_english'];
            }
        }
    }
    
    // Helper to translate in JavaScript
    translate(key) {
        return TalantaTranslations[this.currentLang][key] || key;
    }
}

// Initialize when page loads
let talantaLang = null;

document.addEventListener('DOMContentLoaded', () => {
    talantaLang = new TalantaLanguageSwitcher();
});

// Make it globally available
window.TalantaLanguage = {
    switchToEnglish: () => talantaLang?.switchLanguage('en'),
    switchToFrench: () => talantaLang?.switchLanguage('fr'),
    getCurrentLanguage: () => talantaLang?.currentLang,
    translate: (key) => talantaLang?.translate(key)
};