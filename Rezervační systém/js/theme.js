// Theme Management - Light/Dark Mode
class ThemeManager {
    constructor() {
        this.THEME_KEY = 'reservationSystem_theme';
        this.initTheme();
    }

    initTheme() {
        const saved = localStorage.getItem(this.THEME_KEY);
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        
        if (saved) {
            this.setTheme(saved);
        } else if (!prefersDark) {
            this.setTheme('light');
        }
        // else: výchozí je dark mode (je to default v CSS)
    }

    setTheme(theme) {
        if (theme === 'light') {
            document.body.classList.add('light-mode');
        } else {
            document.body.classList.remove('light-mode');
        }
        localStorage.setItem(this.THEME_KEY, theme);
    }

    toggle() {
        const isLight = document.body.classList.contains('light-mode');
        this.setTheme(isLight ? 'dark' : 'light');
    }

    getCurrentTheme() {
        return document.body.classList.contains('light-mode') ? 'light' : 'dark';
    }

    getThemeIcon() {
        return this.getCurrentTheme() === 'dark' ? '☀️' : '🌙';
    }
}

// Initialize theme
const themeManager = new ThemeManager();
