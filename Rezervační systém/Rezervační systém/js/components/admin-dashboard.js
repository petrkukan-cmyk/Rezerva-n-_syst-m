// Admin Dashboard Component
function renderAdminHeader() {
    const admin = adminManager.getAdmin();
    
    return `
        <header style="background: linear-gradient(135deg, var(--bg-secondary) 0%, var(--bg-tertiary) 100%); border-bottom: 1px solid var(--border-color); padding: 1.2rem 0; box-shadow: var(--shadow); position: sticky; top: 0; z-index: 100;">
            <div class="header-container" style="display: flex; justify-content: space-between; align-items: center; max-width: 1400px; margin: 0 auto; padding: 0 1rem; flex-wrap: wrap; gap: 1.5rem;">
                <div>
                    <h1 class="header-title" style="color: var(--accent-color); font-size: 1.5rem; margin-bottom: 0; font-weight: 700;">ReservaCut</h1>
                    <p style="color: var(--text-secondary); font-size: 0.8rem; margin: 0.3rem 0 0; font-style: italic;">Správa rezervací</p>
                </div>
                
                <div style="display: flex; align-items: center; gap: 1.2rem; flex-wrap: wrap; justify-content: flex-end;">
                    <div style="text-align: right; border-right: 1px solid var(--border-color); padding-right: 1rem;">
                        <div style="font-weight: 600; color: var(--text-primary); margin-bottom: 0.2rem;">${admin?.name || 'Administrátor'}</div>
                        <div style="font-size: 0.75rem; color: var(--accent-color); font-style: italic; letter-spacing: 0.3px;">${admin?.email}</div>
                    </div>
                    
                    <div style="display: flex; align-items: center; gap: 0.8rem;">
                        <span style="font-size: 0.8rem; color: var(--text-secondary); font-style: italic; user-select: none;">svět</span>
                        <button class="theme-slider" id="themeToggle" style="margin: 0;" title="Přepnout mezi světlým a tmavým módem"></button>
                        <span style="font-size: 0.8rem; color: var(--text-secondary); font-style: italic; user-select: none;">noc</span>
                    </div>
                    
                    <button class="btn btn-secondary" onclick="app.goBackToReservation(); return false;" style="padding: 0.5rem 0.9rem; font-size: 0.85rem; border-radius: 6px; white-space: nowrap; transition: all 0.2s ease;">
                        ← Zpět
                    </button>
                    <button class="btn btn-secondary" onclick="app.logout(); return false;" style="padding: 0.5rem 0.9rem; font-size: 0.85rem; border-radius: 6px; white-space: nowrap; transition: all 0.2s ease;">
                        Odhlásit
                    </button>
                </div>
            </div>
        </header>
    `;
}

function renderReservationsTable() {
    const reservations = storageManager.getReservations();
    const services = storageManager.getServices();
    
    const totalPrice = reservations.reduce((sum, res) => {
        const service = services.find(s => s.id === res.serviceId);
        return sum + (service ? service.price : 0);
    }, 0);

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const upcomingCount = reservations.filter(res => {
        const resDate = new Date(res.dateTime);
        resDate.setHours(0, 0, 0, 0);
        return resDate >= today && res.status === 'confirmed';
    }).length;

    return `
        <div style="background: var(--bg-secondary); border-radius: 12px; overflow: hidden; box-shadow: var(--shadow-lg);">
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; padding: 1.5rem; background: var(--bg-tertiary); border-bottom: 1px solid var(--border-color);">
                <div>
                    <div style="color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 0.5rem;">Celkem rezervací</div>
                    <div style="color: var(--accent-color); font-size: 2rem; font-weight: 700;">${reservations.length}</div>
                </div>
                <div>
                    <div style="color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 0.5rem;">Nadcházející</div>
                    <div style="color: var(--success-color); font-size: 2rem; font-weight: 700;">${upcomingCount}</div>
                </div>
                <div>
                    <div style="color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 0.5rem;">Tržby</div>
                    <div style="color: var(--accent-color); font-size: 2rem; font-weight: 700;">${totalPrice} Kč</div>
                </div>
            </div>
            
            <div style="overflow-x: auto;">
                <table style="width: 100%; border-collapse: collapse;">
                    <thead>
                        <tr style="background: var(--bg-tertiary); border-bottom: 2px solid var(--border-color);">
                            <th style="padding: 1rem; text-align: left; font-weight: 700; color: var(--accent-color);">Zákazník</th>
                            <th style="padding: 1rem; text-align: left; font-weight: 700; color: var(--accent-color);">Služba</th>
                            <th style="padding: 1rem; text-align: left; font-weight: 700; color: var(--accent-color);">Datum a čas</th>
                            <th style="padding: 1rem; text-align: left; font-weight: 700; color: var(--accent-color);">Cena</th>
                            <th style="padding: 1rem; text-align: left; font-weight: 700; color: var(--accent-color);">Stav</th>
                            <th style="padding: 1rem; text-align: center; font-weight: 700; color: var(--accent-color);">Akce</th>
                            <th style="padding: 1rem; text-align: center; font-weight: 700; color: var(--accent-color);">Smazat</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${reservations.length === 0 ? `
                            <tr>
                                <td colspan="7" style="padding: 2rem; text-align: center; color: var(--text-secondary);">
                                    Žádné rezervace
                                </td>
                            </tr>
                        ` : reservations.map(res => {
                            const service = services.find(s => s.id === res.serviceId);
                            const resDate = new Date(res.dateTime);
                            const formattedDate = resDate.toLocaleString('cs-CZ', {
                                year: 'numeric',
                                month: '2-digit',
                                day: '2-digit',
                                hour: '2-digit',
                                minute: '2-digit'
                            });
                            
                            const statusColors = {
                                'confirmed': { bg: '#4CAF50', label: 'Potvrzeno' },
                                'pending': { bg: '#ff9800', label: 'Čekající' },
                                'cancelled': { bg: '#f44336', label: 'Zrušeno' },
                                'completed': { bg: '#2196F3', label: 'Dokončeno' }
                            };
                            
                            const statusStyle = statusColors[res.status] || statusColors['pending'];
                            
                            return `
                                <tr style="border-bottom: 1px solid var(--border-color);">
                                    <td style="padding: 1rem; color: var(--text-primary);">
                                        <div style="font-weight: 600;">${res.customerName}</div>
                                        <div style="font-size: 0.8rem; color: var(--text-secondary);">${res.customerEmail}</div>
                                    </td>
                                    <td style="padding: 1rem; color: var(--text-primary);">
                                        <span style="background: var(--accent-color); color: #000; padding: 0.4rem 0.8rem; border-radius: 20px; font-weight: 600; font-size: 0.9rem;">
                                            ${service?.name || 'N/A'}
                                        </span>
                                    </td>
                                    <td style="padding: 1rem; color: var(--text-primary);">${formattedDate}</td>
                                    <td style="padding: 1rem; color: var(--accent-color); font-weight: 600;">${service?.price || 0} Kč</td>
                                    <td style="padding: 1rem;">
                                        <span style="background: ${statusStyle.bg}; color: white; padding: 0.4rem 0.8rem; border-radius: 6px; font-size: 0.85rem;">
                                            ${statusStyle.label}
                                        </span>
                                    </td>
                                    <td style="padding: 1rem; text-align: center;">
                                        <button class="btn btn-secondary" onclick="app.editReservationStatus(${res.id}); return false;" 
                                                style="padding: 0.4rem 0.6rem; font-size: 0.85rem; margin-right: 0.2rem;">
                                            Upravit
                                        </button>
                                        ${res.status !== 'cancelled' ? `
                                            <button class="btn btn-danger" onclick="app.cancelReservationAdmin(${res.id}); return false;" 
                                                    style="padding: 0.4rem 0.6rem; font-size: 0.85rem;">
                                                Zrušit
                                            </button>
                                        ` : ''}
                                    </td>
                                    <td style="padding: 1rem; text-align: center;">
                                        <button class="btn btn-danger" onclick="app.deleteReservationAdmin(${res.id}); return false;" 
                                                style="padding: 0.4rem 0.6rem; font-size: 0.85rem; background-color: #c41c3b; border-color: #c41c3b; min-width: auto;">
                                            Smazat
                                        </button>
                                    </td>
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function renderAdminDashboard() {
    return `
        <div class="app-container">
            ${renderAdminHeader()}
            
            <main class="container" style="padding: 2rem 0;">
                <div class="card">
                    <h2 class="card-title" style="color: var(--accent-color); margin-bottom: 1.5rem;">Přehled rezervací</h2>
                    ${renderReservationsTable()}
                </div>
            </main>
            
            <footer style="background: var(--bg-secondary); border-top: 1px solid var(--border-color); padding: 2rem 0; margin-top: 3rem;">
                <div class="container" style="text-align: center; color: var(--text-secondary);">
                    <p>&copy; 2024 ReservaCut - Rezervační systém</p>
                </div>
            </footer>
        </div>
    `;
}

// Setup theme toggle functionality
function setupThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', (e) => {
            e.preventDefault();
            themeManager.toggle();
        });
    }
}