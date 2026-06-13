// Navigation Component
let currentPage = 'reservation';

function renderNavigation() {
    return `
        <nav>
            <div class="nav-container">
                <a class="nav-item ${currentPage === 'reservation' ? 'active' : ''}" 
                   onclick="navigateTo('reservation'); return false;">
                    Rezervace
                </a>
                <a class="nav-item ${currentPage === 'my-reservations' ? 'active' : ''}" 
                   onclick="navigateTo('my-reservations'); return false;">
                    Moje rezervace
                </a>
                <a class="nav-item ${currentPage === 'admin' ? 'active' : ''}" 
                   onclick="navigateTo('admin'); return false;">
                    Správa
                </a>
            </div>
        </nav>
    `;
}

function navigateTo(page) {
    currentPage = page;
    app.render();
}

function getNavItems() {
    return [
        { id: 'reservation', label: 'Rezervace', page: 'reservation' },
        { id: 'my-reservations', label: 'Moje rezervace', page: 'my-reservations' },
        { id: 'admin', label: 'Správa', page: 'admin' }
    ];
}
