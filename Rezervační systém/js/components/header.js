// Header Component
function renderHeader() {
    return `
        <header>
            <div class="header-container">
                <div>
                    <h1 class="header-title">ReservaCut</h1>
                    <p class="header-subtitle">Rezervační systém pro služby</p>
                </div>
                <div style="display: flex; gap: 1rem; align-items: center;">
                    <div style="display: flex; align-items: center; gap: 0.6rem; font-size: 0.8rem; color: var(--text-secondary); user-select: none;">
                        <span style="font-style: italic; font-weight: 500;">dark</span>
                        <button class="theme-slider" id="themeToggle" title="Přepnout mezi světlým a tmavým módem" style="margin: 0;"></button>
                        <span style="font-style: italic; font-weight: 500;">light</span>
                    </div>
                    <button class="btn btn-secondary" id="adminBtn" title="Přihlášení administrátora" onclick="app.goToAdminLogin(); return false;" 
                            style="padding: 0.6rem 1.2rem; font-size: 0.9rem; transition: all 0.2s ease;">
                        Přihlášení
                    </button>
                </div>
            </div>
        </header>
    `;
}

// Setup theme toggle
function setupThemeToggle() {
    const toggle = document.getElementById('themeToggle');
    if (toggle) {
        toggle.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            themeManager.toggle();
            console.log('Téma přepnuto na:', themeManager.getCurrentTheme());
        });
    }
}
