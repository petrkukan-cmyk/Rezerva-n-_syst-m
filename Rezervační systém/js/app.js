// --- GLOBÁLNÍ PŘEPIS NUDNÝCH OKEN PROHLÍŽEČE (Alert & Confirm) ---
window.alert = function(message) {
    return new Promise((resolve) => {
        const modalHtml = `
            <div id="customAlertOverlay" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.7); backdrop-filter: blur(4px); z-index: 99999; display: flex; align-items: center; justify-content: center; opacity: 0; transition: opacity 0.3s ease;">
                <div style="background: var(--bg-secondary); padding: 2rem; border-radius: 16px; border: 1px solid var(--border-color); box-shadow: 0 10px 40px rgba(0,0,0,0.5); width: 90%; max-width: 400px; transform: translateY(-20px); transition: transform 0.3s ease; text-align: center;">
                    <h3 style="color: var(--text-primary); margin-bottom: 1.5rem; font-size: 1.2rem; line-height: 1.4;">${message}</h3>
                    <button id="alertOk" class="btn btn-primary" style="padding: 0.8rem 1.2rem; border-radius: 8px; font-weight: bold; width: 100%;">OK, rozumím</button>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHtml);
        const overlay = document.getElementById('customAlertOverlay');
        const modalBox = overlay.querySelector('div');
        setTimeout(() => { overlay.style.opacity = '1'; modalBox.style.transform = 'translateY(0)'; }, 10);

        document.getElementById('alertOk').onclick = () => {
            overlay.style.opacity = '0';
            modalBox.style.transform = 'translateY(-20px)';
            setTimeout(() => { overlay.remove(); resolve(); }, 300);
        };
    });
};

window.confirm = function(message) {
    return new Promise((resolve) => {
        const modalHtml = `
            <div id="customConfirmOverlay" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.7); backdrop-filter: blur(4px); z-index: 99999; display: flex; align-items: center; justify-content: center; opacity: 0; transition: opacity 0.3s ease;">
                <div style="background: var(--bg-secondary); padding: 2rem; border-radius: 16px; border: 1px solid var(--border-color); box-shadow: 0 10px 40px rgba(0,0,0,0.5); width: 90%; max-width: 400px; transform: translateY(-20px); transition: transform 0.3s ease; text-align: center;">
                    <h3 style="color: var(--text-primary); margin-bottom: 1.5rem; font-size: 1.1rem; line-height: 1.4;">${message}</h3>
                    <div style="display: flex; gap: 1rem; justify-content: center;">
                        <button id="confirmCancel" class="btn btn-secondary" style="padding: 0.8rem 1.2rem; border-radius: 8px; flex: 1;">Zrušit</button>
                        <button id="confirmOk" class="btn btn-danger" style="padding: 0.8rem 1.2rem; border-radius: 8px; font-weight: bold; flex: 1;">Potvrdit</button>
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHtml);
        const overlay = document.getElementById('customConfirmOverlay');
        const modalBox = overlay.querySelector('div');
        setTimeout(() => { overlay.style.opacity = '1'; modalBox.style.transform = 'translateY(0)'; }, 10);

        const close = (val) => {
            overlay.style.opacity = '0';
            modalBox.style.transform = 'translateY(-20px)';
            setTimeout(() => { overlay.remove(); resolve(val); }, 300);
        };

        document.getElementById('confirmCancel').onclick = () => close(false);
        document.getElementById('confirmOk').onclick = () => close(true);
    });
};

// ==========================================
// Main Application Class - Veřejné + Admin
// ==========================================
class ReservationApp {
    constructor() {
        this.root = document.getElementById('root');
        this.isAdminLoggedIn = adminManager.isLoggedIn();
        this.showingAdminLogin = false;
        this.showHistory = false;
        if (!window.adminTab) window.adminTab = 'reservations';
    }

    toggleHistory() {
        this.showHistory = !this.showHistory;
        this.render();
    }

    toggleAccordion(id) {
        const body = document.getElementById(id);
        const arrow = document.getElementById('arrow-' + id);
        if (!body || !arrow) return;
        
        body.classList.toggle('is-open');
        arrow.classList.toggle('is-open');
    }

    render() {
        this.root.innerHTML = '';
        if (this.showingAdminLogin) { this.root.innerHTML = this.renderAdminLogin(); return; }
        if (this.isAdminLoggedIn) { this.root.innerHTML = this.renderAdminDashboardHTML(); } 
        else { this.root.innerHTML = this.renderHeader() + this.renderPublicPage(); }
    }

    renderHeader() {
        return `
        <header><div class="header-container">
            <div><h1 class="header-title">ReservaCut</h1><p class="header-subtitle">Rezervační systém pro služby</p></div>
            <div style="display: flex; gap: 1rem; align-items: center;">
                <div style="display: flex; align-items: center; gap: 0.6rem; font-size: 0.8rem; color: var(--text-secondary); user-select: none;">
                    <span style="font-style: italic; font-weight: 500;">dark</span>
                    <div class="theme-slider" onclick="themeManager.toggle();" style="margin: 0; cursor: pointer;"></div>
                    <span style="font-style: italic; font-weight: 500;">light</span>
                </div>
                <button onclick="app.goToAdminLogin()" class="btn btn-secondary">Přihlášení</button>
            </div>
        </div></header>`;
    }

    renderAdminLogin() {
        return `
        <div style="display: flex; align-items: center; justify-content: center; min-height: 100vh; background: linear-gradient(135deg, var(--bg-primary) 0%, var(--bg-secondary) 100%); padding: 1rem;">
            <div style="width: 100%; max-width: 450px;">
                <div style="text-align: center; margin-bottom: 2.5rem;">
                    <div style="width: 80px; height: 80px; background: var(--accent-color); border-radius: 16px; margin: 0 auto 1.5rem; display: flex; align-items: center; justify-content: center; font-size: 2.5rem; color: #000; font-weight: 700;">RC</div>
                    <h1 style="color: var(--text-primary); font-size: 2.2rem; font-weight: 700;">Přihlášení</h1>
                    <p style="color: var(--text-secondary); font-style: italic;">Přístup k administraci</p>
                </div>
                <div style="background: var(--bg-secondary); border: 1px solid var(--border-color); border-radius: 16px; padding: 2.5rem; box-shadow: var(--shadow-lg);">
                    <form onsubmit="app.handleAdminLogin(event); return false;">
                        <div class="form-group"><label style="color: var(--text-primary); font-weight: 600;">E-mail</label><input type="email" id="adminEmail" required style="box-sizing: border-box; width: 100%; padding: 0.9rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-tertiary); color: var(--text-primary);"></div>
                        <div class="form-group"><label style="color: var(--text-primary); font-weight: 600;">Heslo</label><input type="password" id="adminPassword" required style="box-sizing: border-box; width: 100%; padding: 0.9rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-tertiary); color: var(--text-primary);"></div>
                        <button type="submit" class="btn btn-primary btn-full-width" style="padding: 1rem; border-radius: 8px; font-weight: bold; font-size: 1rem; border: none; cursor: pointer; width: 100%;">Přihlásit se</button>
                    </form>
                </div>
                <button onclick="app.goBackToReservation()" style="width: 100%; margin-top: 1.5rem; padding: 0.8rem; background: transparent; border: 2px solid var(--border-color); color: var(--text-secondary); border-radius: 8px; cursor: pointer;">← Zpět na rezervaci</button>
            </div>
        </div>`;
    }

    renderAdminDashboardHTML() {
        const allReservations = storageManager.getReservations();
        const services = storageManager.getServices();
        const employees = storageManager.getEmployees();
        const settings = storageManager.getSettings();

        const upcomingCount = allReservations.filter(r => new Date(r.dateTime) >= new Date() && r.status !== 'cancelled').length;
        const totalEarnings = allReservations.filter(r => r.status === 'confirmed' || r.status === 'completed').reduce((sum, r) => {
            const service = services.find(s => s.id === r.serviceId); return sum + (service ? service.price : 0);
        }, 0);

        const todayDate = new Date();
        todayDate.setHours(0,0,0,0);
        
        allReservations.sort((a, b) => new Date(a.dateTime) - new Date(b.dateTime));
        
        const upcomingRes = allReservations.filter(r => {
            const d = new Date(r.dateTime); d.setHours(0,0,0,0); return d >= todayDate;
        });
        
        const historyRes = allReservations.filter(r => {
            const d = new Date(r.dateTime); d.setHours(0,0,0,0); return d < todayDate;
        }).reverse();

        const displayReservations = this.showHistory ? historyRes : upcomingRes;

        const getStatusBadge = (status) => {
            const labels = { 'confirmed': 'Potvrzeno', 'pending': 'Čekající', 'completed': 'Dokončeno', 'cancelled': 'Zrušeno' };
            const classes = { 'confirmed': 'status-confirmed', 'pending': 'status-pending', 'completed': 'status-confirmed', 'cancelled': 'status-cancelled' };
            const styles = { 'completed': 'background-color: #2196F3;' };
            return `<span class="reservation-status ${classes[status]}" style="${styles[status] || ''}">${labels[status] || status}</span>`;
        };
const tableRows = displayReservations.map(res => {
            const service = services.find(s => s.id === res.serviceId);
            const employee = employees.find(e => e.id === res.employeeId);
            const dateObj = new Date(res.dateTime);
            const formattedDate = dateObj.toLocaleDateString('cs-CZ') + ' ' + dateObj.toLocaleTimeString('cs-CZ', { hour: '2-digit', minute: '2-digit' });
            const borderColors = { 'confirmed': 'var(--success-color)', 'pending': 'var(--warning-color)', 'completed': '#2196F3', 'cancelled': 'var(--danger-color)' };
            
            // --- AUTOMATICKÉ DOKONČENÍ HISTORIE ---
            let displayStatus = res.status;
            const isPast = dateObj < todayDate; 
            if (isPast && displayStatus !== 'cancelled') {
                displayStatus = 'completed';
            }

            return `
    <tr style="border-left: 4px solid ${borderColors[displayStatus] || 'var(--warning-color)'};">
        <td data-label="Zákazník">
            <div style="font-weight: 600;">${res.customerName}</div>
            <div style="font-size: 0.85rem; color: var(--text-secondary);">${res.customerEmail || 'Bez e-mailu'}</div>
            <div style="font-size: 0.85rem; color: var(--text-secondary);">${res.customerPhone}</div>
        </td>
        <td data-label="Poznámka" style="font-size: 0.85rem; color: var(--text-secondary); max-width: 200px; word-break: break-word; overflow-wrap: anywhere;">
            ${res.notes ? res.notes : '<span style="opacity: 0.5;">-</span>'}
        </td>
        <td data-label="Služba / Holič"><div style="color: var(--accent-color); font-weight: 600;">${service ? service.name : 'Neznámá'}</div><div style="font-size: 0.85rem; color: var(--text-secondary);"> ${employee ? employee.name : 'Nepřiřazeno'}</div></td>
        <td data-label="Datum a čas" style="font-weight: 500;">${formattedDate}</td>
        <td data-label="Stav">${getStatusBadge(displayStatus)}</td>
        <td data-label="Akce">
            <div style="display: flex; flex-direction: column; gap: 0.4rem; width: 100%; max-width: 120px; margin: 0 auto;">
                <button onclick="app.editReservationStatus(${res.id})" class="btn btn-secondary" style="padding: 0.4rem 0.6rem; font-size: 0.8rem; border-radius: 4px; width: 100%;">Stav</button>
                <button onclick="app.rescheduleReservationAdmin(${res.id})" class="btn btn-secondary" style="padding: 0.4rem 0.6rem; font-size: 0.8rem; border-radius: 4px; width: 100%;">Přesunout</button>
                <button onclick="app.deleteReservationAdmin(${res.id})" class="btn btn-danger" style="padding: 0.4rem 0.6rem; font-size: 0.8rem; border-radius: 4px; width: 100%;">Smazat</button>
            </div>
        </td>
    </tr>`;
        }).join('');

        let mainContent = '';
        if (window.adminTab === 'reservations') {
            mainContent = `
                <div class="card">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; flex-wrap: wrap; gap: 1rem;">
                        <h2 class="card-title" style="margin: 0;">${this.showHistory ? 'Historie rezervací' : 'Nadcházející rezervace'}</h2>
                        <button onclick="app.toggleHistory()" class="btn btn-secondary" style="padding: 0.5rem 1rem; border-radius: 6px; font-size: 0.9rem;">
                            ${this.showHistory ? '← Zpět na nadcházející' : 'Zobrazit historii'}
                        </button>
                    </div>
                    
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; margin-bottom: 2.5rem;">
                        <div style="background: var(--bg-tertiary); padding: 1.5rem; border-radius: 8px; border: 1px solid var(--border-color); text-align: center;"><div style="color: var(--text-secondary); font-size: 0.9rem; font-weight: 600;">Nadcházející celkem</div><div style="font-size: 2.2rem; font-weight: 800; color: var(--success-color);">${upcomingCount}</div></div>
                        <div style="background: var(--bg-tertiary); padding: 1.5rem; border-radius: 8px; border: 1px solid var(--border-color); text-align: center;"><div style="color: var(--text-secondary); font-size: 0.9rem; font-weight: 600;">Tržby (Potvrzené)</div><div style="font-size: 2.2rem; font-weight: 800; color: #FFD700;">${totalEarnings} Kč</div></div>
                    </div>
                    <div style="overflow-x: auto;">
                        <table class="table" style="width: 100%; border-collapse: collapse;">
                            <thead><tr><th>Zákazník</th><th>Poznámka</th><th>Služba / Holič</th><th>Datum a čas</th><th>Stav</th><th style="text-align: right;">Akce</th></tr></thead>
                            <tbody>${displayReservations.length === 0 ? `<tr><td colspan="5" style="text-align: center; padding: 2rem; color: var(--text-secondary);">Žádné rezervace v této sekci.</td></tr>` : tableRows}</tbody>
                        </table>
                    </div>
                </div>`;
        } else if (window.adminTab === 'services') {
            
            const isMobile = window.innerWidth <= 768;
            const openClass = isMobile ? '' : 'is-open'; 

            mainContent = `
                <style>
    /* Tímto přebijeme ten globální 'overflow: visible !important' ze styles.css, který to rozbíjel */
    .accordion-body {
        overflow: hidden !important; 
    }
    .text-wrap-fix {
        word-break: break-all !important; 
        overflow-wrap: anywhere !important;
        min-width: 0 !important;
    }
    
    /* POUZE PRO MOBILY (Rozklikávací) */
    @media (max-width: 768px) {
        .accordion-body {
            max-height: 0;
            transition: max-height 0.4s ease-in-out;
        }
        .accordion-body.is-open {
            max-height: 2000px;
        }
        .accordion-arrow { 
            transition: transform 0.3s ease; 
            display: inline-block; 
            font-size: 0.9rem; 
            color: var(--text-secondary); 
        }
        .accordion-arrow.is-open {
            transform: rotate(180deg);
        }
        .accordion-header { cursor: pointer; }
        
        /* Lepší rozložení ceníku na mobilu (aby nebyly ceny a minuty nalepené na sobě) */
        .mobile-cramped-fix td {
            padding: 0.5rem 1rem !important;
        }
    }
    
    /* PRO DESKTOP (Vypnuto, vždy zobrazeno) */
    @media (min-width: 769px) {
        .accordion-body { max-height: none !important; }
        .accordion-arrow { display: none !important; }
        .accordion-header { cursor: default !important; }
    }
    
    .accordion-inner {
        padding-top: 1.5rem;
        padding-bottom: 0.5rem;
    }
</style>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem; align-items: start;">
                    
                    <div style="display: flex; flex-direction: column; gap: 1.5rem;">
                        <div class="card" style="margin: 0;">
                            <h2 class="card-title">Nová služba</h2>
                            <form onsubmit="app.addServiceAdmin(event); return false;" style="display: flex; flex-direction: column; gap: 1rem;">
                                <input type="text" id="newServiceName" required placeholder="Název (např. Fade)" style="box-sizing: border-box; width: 100%; padding: 0.8rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-tertiary); color: var(--text-primary); font-size: 1rem;">
                                <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
                                    <input type="number" id="newServiceDuration" required placeholder="Minut" style="flex: 1; min-width: 100px; padding: 0.8rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-tertiary); color: var(--text-primary);">
                                    <input type="number" id="newServicePrice" required placeholder="Cena (Kč)" style="flex: 1; min-width: 100px; padding: 0.8rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-tertiary); color: var(--text-primary);">
                                </div>
                                <button type="submit" class="btn btn-primary" style="padding: 0.8rem; border-radius: 8px; font-weight: bold;">Přidat službu</button>
                            </form>
                        </div>
                        
                        <div class="card" style="margin: 0;">
    <div class="card-title accordion-header" onclick="if(window.innerWidth <= 768) app.toggleAccordion('acc-services')" style="margin-bottom: 0; display: flex; justify-content: space-between; align-items: center; user-select: none;">
        <span>Ceník</span>
        <span class="accordion-arrow ${openClass}" id="arrow-acc-services"></span>
    </div>
    <div id="acc-services" class="accordion-body ${openClass}">
        <div class="accordion-inner">
            <table class="table" style="width: 100%; border-collapse: collapse; margin-bottom: 0;">
                <tbody>
                    ${services.length === 0 ? `<tr><td style="color: var(--text-secondary); text-align: center; padding: 1rem;">Zatím žádné služby</td></tr>` : ''}
                    ${services.map(s => `
                        <tr style="border-bottom: 1px solid var(--border-color);">
                            <td class="text-wrap-fix" style="font-weight: bold; color: var(--text-primary); font-size: 1.05rem; padding: 1rem 1rem 1rem 0;">${s.name}</td>
                            <td style="color: var(--text-secondary); padding: 1rem 0; white-space: nowrap;">${s.duration} min</td>
                            <td style="color: var(--accent-color); font-weight: bold; padding: 1rem 1rem 1rem 1rem; white-space: nowrap;">${s.price} Kč</td>
                            <td style="text-align: right; padding: 1rem 0; white-space: nowrap;">
                                <div style="display: flex; gap: 0.4rem; justify-content: flex-end; flex-wrap: wrap;">
                                    <button onclick="app.editServiceAdmin(${s.id})" class="btn btn-secondary" style="padding: 0.3rem 0.6rem; border-radius: 6px; font-size: 0.85rem; font-weight: bold;">Upravit</button>
                                    <button onclick="app.deleteServiceAdmin(${s.id})" class="btn btn-danger" style="padding: 0.3rem 0.6rem; border-radius: 6px; font-size: 0.85rem; font-weight: bold;">Smazat</button>
                                </div>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    </div>
</div>
                    </div>

                    <div style="display: flex; flex-direction: column; gap: 1.5rem;">
                        <div class="card" style="margin: 0;">
                            <h2 class="card-title">Nový zaměstnanec</h2>
                            <form onsubmit="app.addEmployeeAdmin(event); return false;" style="display: flex; flex-direction: column; gap: 1rem;">
                                <input type="text" id="newEmployeeName" required placeholder="Jméno (např. Holič Petr)" style="box-sizing: border-box; width: 100%; padding: 0.8rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-tertiary); color: var(--text-primary); font-size: 1rem;">
                                <button type="submit" class="btn btn-primary" style="padding: 0.8rem; border-radius: 8px; font-weight: bold;">Přidat zaměstnance</button>
                            </form>
                        </div>
                        
                        <div class="card" style="margin: 0;">
    <div class="card-title accordion-header" onclick="if(window.innerWidth <= 768) app.toggleAccordion('acc-team')" style="margin-bottom: 0; display: flex; justify-content: space-between; align-items: center; user-select: none;">
        <span>Tým</span>
        <span class="accordion-arrow ${openClass}" id="arrow-acc-team"></span>
    </div>
    <div id="acc-team" class="accordion-body ${openClass}">
        <div class="accordion-inner">
            <table class="table" style="width: 100%; border-collapse: collapse; margin-bottom: 0;">
                <tbody>
                    ${employees.length === 0 ? `<tr><td style="color: var(--text-secondary); text-align: center; padding: 1rem;">Zatím žádný tým</td></tr>` : ''}
                    ${employees.map(e => `
                        <tr style="border-bottom: 1px solid var(--border-color);">
                            <td class="text-wrap-fix" style="font-weight: bold; color: var(--text-primary); font-size: 1.05rem; padding: 1rem 1rem 1rem 0;">${e.name}</td>
                            <td style="text-align: right; padding: 1rem 0; white-space: nowrap;">
                                <button onclick="app.deleteEmployeeAdmin(${e.id})" class="btn btn-danger" style="padding: 0.3rem 0.6rem; border-radius: 6px; font-size: 0.85rem; font-weight: bold;">Smazat</button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    </div>
</div>
                    </div>
                </div>`;
        } else if (window.adminTab === 'settings') {
            mainContent = `
                <div class="card">
                    <h2 class="card-title" style="margin-bottom: 2rem;">Nastavení salonu</h2>
                    <form onsubmit="app.saveSettingsAdmin(event); return false;">
                        <div style="margin-bottom: 2.5rem;">
                            <h3 style="color: var(--text-primary); font-size: 1.2rem; margin-bottom: 1.5rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.5rem;">Otevírací doba</h3>
                            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem;">
                                <div class="form-group"><label style="font-weight: 600;">Otevřeno od</label><input type="time" id="setOpenTime" value="${settings.openTime}" required style="box-sizing: border-box; width: 100%; padding: 0.8rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-tertiary); color: var(--text-primary);"></div>
                                <div class="form-group"><label style="font-weight: 600;">Zavřeno od</label><input type="time" id="setCloseTime" value="${settings.closeTime}" required style="box-sizing: border-box; width: 100%; padding: 0.8rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-tertiary); color: var(--text-primary);"></div>
                            </div>
                        </div>
                        <div style="margin-bottom: 2.5rem;">
                            <h3 style="color: var(--text-primary); font-size: 1.2rem; margin-bottom: 0.5rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.5rem;">Režim zavřeno (Zavřeno)</h3>
                            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem;">
                                <div class="form-group"><label style="font-weight: 600;">Zavřeno od (včetně)</label><input type="date" id="setVacationStart" value="${settings.vacationStart || ''}" style="box-sizing: border-box; width: 100%; padding: 0.8rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-tertiary); color: var(--text-primary);"></div>
                                <div class="form-group"><label style="font-weight: 600;">Zavřeno do (včetně)</label><input type="date" id="setVacationEnd" value="${settings.vacationEnd || ''}" style="box-sizing: border-box; width: 100%; padding: 0.8rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-tertiary); color: var(--text-primary);"></div>
                            </div>
                        </div>
                        <button type="submit" class="btn btn-primary btn-full-width" style="padding: 1rem; border-radius: 8px; font-weight: bold; font-size: 1.1rem; width: 100%;">Uložit nastavení</button>
                    </form>
                </div>`;
        }

        return `
            <header><div class="header-container">
                <div><h1 class="header-title">ReservaCut</h1><p class="header-subtitle">Správa rezervací</p></div>
                <div style="display: flex; gap: 1rem; align-items: center;">
                    <div style="display: flex; align-items: center; gap: 0.6rem; font-size: 0.8rem; color: var(--text-secondary); user-select: none;">
                        <span style="font-style: italic; font-weight: 500;">dark</span>
                        <div class="theme-slider" onclick="themeManager.toggle();" style="margin: 0; cursor: pointer;"></div>
                        <span style="font-style: italic; font-weight: 500;">light</span>
                    </div>
                    <button onclick="app.goBackToReservation()" class="btn btn-secondary">Web</button>
                    <button onclick="app.logout()" class="btn btn-danger">Odhlásit</button>
                </div>
            </div></header>
            <main class="container">
                <div style="display: flex; gap: 1rem; margin-bottom: 1.5rem; flex-wrap: wrap;">
                    <button onclick="window.adminTab='reservations'; app.render();" class="btn" style="flex: 1; padding: 1rem; border-radius: 8px; font-weight: bold; ${window.adminTab === 'reservations' ? 'background: var(--accent-color); color: #000;' : 'background: var(--bg-tertiary); color: var(--text-secondary); border: 1px solid var(--border-color);'}">Rezervace</button>
                    <button onclick="window.adminTab='services'; app.render();" class="btn" style="flex: 1; padding: 1rem; border-radius: 8px; font-weight: bold; ${window.adminTab === 'services' ? 'background: var(--accent-color); color: #000;' : 'background: var(--bg-tertiary); color: var(--text-secondary); border: 1px solid var(--border-color);'}">Služby a Lidé</button>
                    <button onclick="window.adminTab='settings'; app.render();" class="btn" style="flex: 1; padding: 1rem; border-radius: 8px; font-weight: bold; ${window.adminTab === 'settings' ? 'background: var(--accent-color); color: #000;' : 'background: var(--bg-tertiary); color: var(--text-secondary); border: 1px solid var(--border-color);'}">Nastavení</button>
                </div>
                ${mainContent}
            </main>`;
    }

    renderPublicPage() {
        const services = storageManager.getServices();
        const employees = storageManager.getEmployees();
        const settings = storageManager.getSettings();
        
        let vacationBanner = '';
        if (settings.vacationStart && settings.vacationEnd) {
            const today = new Date(); today.setHours(0,0,0,0);
            const vEnd = new Date(settings.vacationEnd);
            if (vEnd >= today) {
                vacationBanner = `<div style="background: var(--warning-color); color: #000; padding: 1.5rem; border-radius: 8px; margin-bottom: 1.5rem; font-weight: bold; text-align: center;">Od ${new Date(settings.vacationStart).toLocaleDateString('cs-CZ')} do ${vEnd.toLocaleDateString('cs-CZ')} máme zavřeno.</div>`;
            }
        }
        
        return `
            <main class="container" style="padding: 2rem 1rem;">
                <div class="card">
                    <h2 class="card-title" style="color: var(--accent-color); margin-bottom: 2rem;">Objednej si svou rezervaci</h2>
                    ${vacationBanner}
                    
                    <form id="reservationForm" onsubmit="app.submitReservation(event); return false;">
                        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; margin-bottom: 1.5rem;">
                            <div class="form-group"><label style="font-weight: 600;">Jméno *</label><input type="text" id="customerName" required style="box-sizing: border-box; width: 100%; padding: 0.8rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-tertiary); color: var(--text-primary);"></div>
                            <div class="form-group"><label style="font-weight: 600;">E-mail *</label><input type="email" id="customerEmail" required style="box-sizing: border-box; width: 100%; padding: 0.8rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-tertiary); color: var(--text-primary);"></div>
                        </div>
                        
                        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; margin-bottom: 1.5rem;">
                            <div class="form-group">
                                <label style="font-weight: 600;">Telefon *</label>
                                <input type="tel" id="customerPhone" pattern="[0-9+ ]{9,15}" placeholder="+420 123 456 789" title="Zadejte platné číslo" required style="box-sizing: border-box; width: 100%; padding: 0.8rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-tertiary); color: var(--text-primary);">
                            </div>
                            <div class="form-group"><label style="font-weight: 600;">Služba *</label>
                                <select id="reservationService" onchange="app.updateAvailableTimes()" required style="box-sizing: border-box; width: 100%; padding: 0.8rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-tertiary); color: var(--text-primary);">
                                    <option value="">-- Vyber službu --</option>
                                    ${services.map(s => `<option value="${s.id}">${s.name} (${s.price} Kč)</option>`).join('')}
                                </select>
                            </div>
                        </div>

                        <div class="form-group" style="margin-bottom: 1.5rem;">
                            <label style="font-weight: 600;">Holič / Kadeřník *</label>
                            <select id="reservationEmployee" onchange="app.updateAvailableTimes()" required style="box-sizing: border-box; width: 100%; padding: 0.8rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-tertiary); color: var(--text-primary);">
                                <option value="">-- Vyberte, ke komu chcete jít --</option>
                                ${employees.map(e => `<option value="${e.id}">${e.name}</option>`).join('')}
                            </select>
                        </div>
                        
                        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; margin-bottom: 1.5rem;">
                            <div class="form-group">
                                <label style="font-weight: 600;">Datum *</label>
                                <input type="date" id="reservationDate" min="${new Date().toISOString().split('T')[0]}" onchange="app.updateAvailableTimes()" required style="box-sizing: border-box; width: 100%; padding: 0.8rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-tertiary); color: var(--text-primary);">
                            </div>
                            <div class="form-group"><label style="font-weight: 600;">Čas *</label>
                                <select id="reservationTime" required style="box-sizing: border-box; width: 100%; padding: 0.8rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-tertiary); color: var(--text-primary);">
                                    <option value="">-- Nejdříve vyber datum a holiče --</option>
                                </select>
                            </div>
                        </div>
                        
                        <div class="form-group" style="margin-bottom: 1.5rem;"><label style="font-weight: 600;">Poznámky</label><textarea id="reservationNotes" style="box-sizing: border-box; width: 100%; padding: 0.8rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-tertiary); color: var(--text-primary); min-height: 80px; font-family: inherit;"></textarea></div>
                        
                        <div class="form-group gdpr-group" style="display: flex; align-items: center; gap: 0.6rem; margin-top: 0.5rem; margin-bottom: 1rem; cursor: pointer;">
                            <input type="checkbox" id="gdprConsent" required style="width: 22px; height: 22px; accent-color: var(--accent-color); margin: 0; cursor: pointer;">
                            <label for="gdprConsent" style="font-size: 0.95rem; color: var(--text-secondary); margin: 0; cursor: pointer;">Souhlasím se zpracováním údajů.</label>
                        </div>
                        
                        <button type="submit" class="btn btn-primary btn-full-width" style="box-sizing: border-box; width:100%; background: var(--accent-color); color: #000; font-weight: 700; padding: 1rem; border-radius: 8px; font-size: 1.1rem; border: none; margin-top: 1rem; cursor: pointer;">Objednat rezervaci</button>
                    </form>
                </div>
            </main>`;
    }

    generateTimeSlotsHTML(dateStr, employeeId, serviceId) {
        if (!dateStr || !employeeId) return '<option value="">-- Nejdříve vyber datum a holiče --</option>';

        const settings = storageManager.getSettings();
        const selectedDateOnly = new Date(dateStr); selectedDateOnly.setHours(0,0,0,0);
        
        if (settings.vacationStart && settings.vacationEnd) {
            const vStart = new Date(settings.vacationStart); vStart.setHours(0,0,0,0);
            const vEnd = new Date(settings.vacationEnd); vEnd.setHours(0,0,0,0);
            if (selectedDateOnly >= vStart && selectedDateOnly <= vEnd) {
                return '<option value="">-- Máme zavřeno (Dovolená) --</option>';
            }
        }

        const openTime = settings.openTime || "09:00";
        const closeTime = settings.closeTime || "17:00";
        const [openH, openM] = openTime.split(':').map(Number);
        const [closeH, closeM] = closeTime.split(':').map(Number);
        const now = new Date();
        const isToday = selectedDateOnly.toDateString() === now.toDateString();
        
        const serviceDuration = serviceId ? ((storageManager.getServices().find(s => s.id === parseInt(serviceId)) || {}).duration || 30) : 30;
        const employeeReservations = storageManager.getReservations().filter(r => r.employeeId === parseInt(employeeId) && r.status !== 'cancelled');

        let currentH = openH; let currentM = openM;
        const slots = [];

        while (currentH < closeH || (currentH === closeH && currentM <= closeM)) {
            const timeStr = `${String(currentH).padStart(2, '0')}:${String(currentM).padStart(2, '0')}`;
            const startDateTime = new Date(`${dateStr}T${timeStr}:00`);
            const endDateTime = new Date(startDateTime.getTime() + serviceDuration * 60000);

            let isAvailable = true;
            if (isToday && startDateTime < now) isAvailable = false;

            if (isAvailable) {
                const hasConflict = employeeReservations.some(res => {
                    const resStart = new Date(res.startTime);
                    const resEnd = res.endTime ? new Date(res.endTime) : new Date(resStart.getTime() + 30 * 60000);
                    return (startDateTime < resEnd && endDateTime > resStart);
                });
                if (hasConflict) isAvailable = false;
            }

            if (isAvailable) slots.push(`<option value="${timeStr}">${timeStr}</option>`);
            
            currentM += 30; if (currentM >= 60) { currentH += 1; currentM -= 60; }
        }

        if (slots.length === 0) return '<option value="">-- V tento den je už plno --</option>';
        return '<option value="">-- Vyber čas --</option>' + slots.join('');
    }

    updateAvailableTimes() {
        const dateInput = document.getElementById('reservationDate');
        const empInput = document.getElementById('reservationEmployee');
        const srvInput = document.getElementById('reservationService');
        const timeSelect = document.getElementById('reservationTime');

        if (dateInput && timeSelect) {
            timeSelect.innerHTML = this.generateTimeSlotsHTML(dateInput.value, empInput?.value, srvInput?.value);
        }
    }

    goToAdminLogin() { this.showingAdminLogin = true; this.render(); window.scrollTo(0, 0); }
    goBackToReservation() { this.showingAdminLogin = false; this.render(); }

    async handleAdminLogin(event) {
        event.preventDefault();
        const email = document.getElementById('adminEmail').value.trim();
        const password = document.getElementById('adminPassword').value.trim();
        const btn = event.target.querySelector('button'); btn.disabled = true; btn.innerText = 'Ověřuji...';
        if (await adminManager.login(email, password)) { this.isAdminLoggedIn = true; this.showingAdminLogin = false; this.render(); } 
        else { document.getElementById('adminPassword').value = ''; btn.disabled = false; btn.innerText = 'Přihlásit se'; }
    }
    
    async logout() { if (await confirm('Opravdu se chceš odhlásit?')) { adminManager.logout(); this.isAdminLoggedIn = false; this.showingAdminLogin = false; this.render(); } }

    editReservationStatus(id) {
        const r = storageManager.getReservations().find(r => r.id === id); if (!r) return;
        const s = ['confirmed', 'pending', 'completed', 'cancelled'];
        storageManager.updateReservation(id, { status: s[(s.indexOf(r.status) + 1) % s.length] }); this.render();
    }
    
    async rescheduleReservationAdmin(id) {
        const res = storageManager.getReservations().find(r => r.id === id); 
        if (!res) return;
        
        const oldDate = new Date(res.dateTime);
        const defaultDate = oldDate.toISOString().split('T')[0];
        const defaultTime = oldDate.toTimeString().substring(0,5);

        const result = await new Promise((resolve) => {
            const modalHtml = `
                <div id="customPromptOverlay" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.7); backdrop-filter: blur(4px); z-index: 99999; display: flex; align-items: center; justify-content: center; opacity: 0; transition: opacity 0.3s ease;">
                    <div style="background: var(--bg-secondary); padding: 2rem; border-radius: 16px; border: 1px solid var(--border-color); box-shadow: 0 10px 40px rgba(0,0,0,0.5); width: 90%; max-width: 400px; transform: translateY(-20px); transition: transform 0.3s ease;">
                        <h3 style="color: var(--text-primary); margin-bottom: 1.5rem; font-size: 1.3rem;">Přesunout rezervaci</h3>
                        
                        <div style="margin-bottom: 1rem;">
                            <label style="display: block; color: var(--text-secondary); margin-bottom: 0.5rem; font-weight: 600; font-size: 0.9rem;">Nové datum</label>
                            <input type="date" id="promptDate" value="${defaultDate}" style="width: 100%; padding: 0.8rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-tertiary); color: var(--text-primary); font-family: inherit;">
                        </div>
                        
                        <div style="margin-bottom: 2rem;">
                            <label style="display: block; color: var(--text-secondary); margin-bottom: 0.5rem; font-weight: 600; font-size: 0.9rem;">Nový čas</label>
                            <input type="time" id="promptTime" value="${defaultTime}" style="width: 100%; padding: 0.8rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-tertiary); color: var(--text-primary); font-family: inherit;">
                        </div>
                        
                        <div style="display: flex; gap: 1rem; justify-content: flex-end;">
                            <button id="promptCancel" class="btn btn-secondary" style="padding: 0.7rem 1.2rem; border-radius: 8px;">Zrušit</button>
                            <button id="promptOk" class="btn btn-primary" style="padding: 0.7rem 1.2rem; border-radius: 8px; font-weight: bold;">Uložit změnu</button>
                        </div>
                    </div>
                </div>
            `;
            
            document.body.insertAdjacentHTML('beforeend', modalHtml);
            const overlay = document.getElementById('customPromptOverlay');
            const modalBox = overlay.querySelector('div');
            
            setTimeout(() => { overlay.style.opacity = '1'; modalBox.style.transform = 'translateY(0)'; }, 10);

            const close = (val) => {
                overlay.style.opacity = '0';
                modalBox.style.transform = 'translateY(-20px)';
                setTimeout(() => overlay.remove(), 300);
                resolve(val);
            };

            document.getElementById('promptCancel').onclick = () => close(null);
            document.getElementById('promptOk').onclick = () => {
                const d = document.getElementById('promptDate').value;
                const t = document.getElementById('promptTime').value;
                if(d && t) close({ date: d, time: t });
            };
        });

        if (!result) return;

        const newDateTime = new Date(`${result.date}T${result.time}:00`);
        if (isNaN(newDateTime.getTime())) { await alert("Neplatný formát data nebo času."); return; }

        const serviceDuration = (storageManager.getServices().find(s => s.id === res.serviceId) || {}).duration || 30;
        const newEndDateTime = new Date(newDateTime.getTime() + serviceDuration * 60000);

        const isDuplicate = storageManager.getReservations().some(r => {
            if (r.id === id || r.status === 'cancelled' || r.employeeId !== res.employeeId) return false;
            const rStart = new Date(r.startTime);
            const rEnd = r.endTime ? new Date(r.endTime) : new Date(rStart.getTime() + 30 * 60000);
            return (newDateTime < rEnd && newEndDateTime > rStart);
        });

        if (isDuplicate) { await alert("Tento holič má v tento nový čas již plno!"); return; }
        await storageManager.updateReservation(id, { startTime: newDateTime.toISOString(), endTime: newEndDateTime.toISOString(), dateTime: newDateTime.toISOString() });
        await alert("Čas rezervace byl úspěšně změněn!"); this.render();
    }

    async deleteReservationAdmin(id) { if (await confirm('POZOR: Opravdu chceš trvale smazat tuto rezervaci?')) { await storageManager.deleteReservation(id); this.render(); } }

    async saveSettingsAdmin(event) {
        event.preventDefault();
        await storageManager.updateSettings({
            openTime: document.getElementById('setOpenTime').value,
            closeTime: document.getElementById('setCloseTime').value,
            vacationStart: document.getElementById('setVacationStart').value,
            vacationEnd: document.getElementById('setVacationEnd').value
        });
        await alert('Nastavení bylo úspěšně uloženo!'); this.render();
    }

    async submitReservation(event) {
        event.preventDefault();
        const name = document.getElementById('customerName').value.trim();
        const email = document.getElementById('customerEmail').value.trim();
        const phone = document.getElementById('customerPhone').value.trim();
        const serviceId = parseInt(document.getElementById('reservationService').value);
        const employeeId = parseInt(document.getElementById('reservationEmployee').value);
        const rDate = document.getElementById('reservationDate').value;
        const rTime = document.getElementById('reservationTime').value;
        const notes = document.getElementById('reservationNotes').value.trim();
        
        if (!name || !email || !phone || !serviceId || !employeeId || !rDate || !rTime || !document.getElementById('gdprConsent').checked) return;
        
        const settings = storageManager.getSettings();
        const resDateOnly = new Date(rDate); resDateOnly.setHours(0,0,0,0);
        
        if (settings.vacationStart && settings.vacationEnd) {
            const vStart = new Date(settings.vacationStart); vStart.setHours(0,0,0,0);
            const vEnd = new Date(settings.vacationEnd); vEnd.setHours(0,0,0,0);
            if (resDateOnly >= vStart && resDateOnly <= vEnd) { await alert('Omlouváme se, ale ve vybraný den máme zavřeno (Dovolená).'); return; }
        }
        
        const serviceDuration = (storageManager.getServices().find(s => s.id === serviceId) || {}).duration || 30;
        const startDateTime = new Date(`${rDate}T${rTime}:00`);
        const endDateTime = new Date(startDateTime.getTime() + serviceDuration * 60000);
        
        if (isNaN(startDateTime.getTime())) return;
        
        const btn = document.querySelector('#reservationForm button[type="submit"]'); btn.disabled = true; btn.innerText = 'Ukládám...';
        await storageManager.addReservation({ customerName: name, customerEmail: email, customerPhone: phone, serviceId, employeeId, startTime: startDateTime.toISOString(), endTime: endDateTime.toISOString(), notes, status: 'confirmed' });
        await alert('Tvoje rezervace byla úspěšně odeslána!'); document.getElementById('reservationForm').reset(); btn.disabled = false; btn.innerText = 'Objednat'; this.render();
    }

    async addServiceAdmin(e) { e.preventDefault(); await storageManager.addService({ name: document.getElementById('newServiceName').value, duration: parseInt(document.getElementById('newServiceDuration').value), price: parseInt(document.getElementById('newServicePrice').value) }); this.render(); }
    async deleteServiceAdmin(id) { if (await confirm('Opravdu chceš smazat tuto službu z ceníku?')) { await storageManager.deleteService(id); this.render(); } }
    
    async editServiceAdmin(id) {
        const services = storageManager.getServices();
        const service = services.find(s => s.id === id);
        if (!service) return;

        const result = await new Promise((resolve) => {
            const modalHtml = `
                <div id="customEditOverlay" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.7); backdrop-filter: blur(4px); z-index: 99999; display: flex; align-items: center; justify-content: center; opacity: 0; transition: opacity 0.3s ease;">
                    <div style="background: var(--bg-secondary); padding: 2rem; border-radius: 16px; border: 1px solid var(--border-color); box-shadow: 0 10px 40px rgba(0,0,0,0.5); width: 90%; max-width: 400px; transform: translateY(-20px); transition: transform 0.3s ease;">
                        <h3 style="color: var(--text-primary); margin-bottom: 1.5rem; font-size: 1.3rem;">Upravit službu</h3>

                        <div style="margin-bottom: 1rem;">
                            <label style="display: block; color: var(--text-secondary); margin-bottom: 0.5rem; font-weight: 600; font-size: 0.9rem;">Název služby</label>
                            <input type="text" id="editServiceName" value="${service.name}" style="width: 100%; padding: 0.8rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-tertiary); color: var(--text-primary); font-family: inherit;">
                        </div>

                        <div style="display: flex; gap: 1rem; margin-bottom: 2rem;">
                            <div style="flex: 1;">
                                <label style="display: block; color: var(--text-secondary); margin-bottom: 0.5rem; font-weight: 600; font-size: 0.9rem;">Minut</label>
                                <input type="number" id="editServiceDuration" value="${service.duration}" style="width: 100%; padding: 0.8rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-tertiary); color: var(--text-primary); font-family: inherit;">
                            </div>
                            <div style="flex: 1;">
                                <label style="display: block; color: var(--text-secondary); margin-bottom: 0.5rem; font-weight: 600; font-size: 0.9rem;">Cena (Kč)</label>
                                <input type="number" id="editServicePrice" value="${service.price}" style="width: 100%; padding: 0.8rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-tertiary); color: var(--text-primary); font-family: inherit;">
                            </div>
                        </div>

                        <div style="display: flex; gap: 1rem; justify-content: flex-end;">
                            <button id="editCancel" class="btn btn-secondary" style="padding: 0.7rem 1.2rem; border-radius: 8px;">Zrušit</button>
                            <button id="editOk" class="btn btn-primary" style="padding: 0.7rem 1.2rem; border-radius: 8px; font-weight: bold;">Uložit změny</button>
                        </div>
                    </div>
                </div>
            `;
            document.body.insertAdjacentHTML('beforeend', modalHtml);
            const overlay = document.getElementById('customEditOverlay');
            const modalBox = overlay.querySelector('div');

            setTimeout(() => { overlay.style.opacity = '1'; modalBox.style.transform = 'translateY(0)'; }, 10);

            const close = (val) => {
                overlay.style.opacity = '0';
                modalBox.style.transform = 'translateY(-20px)';
                setTimeout(() => overlay.remove(), 300);
                resolve(val);
            };

            document.getElementById('editCancel').onclick = () => close(null);
            document.getElementById('editOk').onclick = () => {
                const n = document.getElementById('editServiceName').value.trim();
                const d = parseInt(document.getElementById('editServiceDuration').value);
                const p = parseInt(document.getElementById('editServicePrice').value);
                if(n && d && p) close({ name: n, duration: d, price: p });
                else alert("Vyplňte prosím všechna pole!");
            };
        });

        if (!result) return;

        const idx = services.findIndex(s => s.id === id);
        if (idx !== -1) {
            services[idx] = { ...services[idx], ...result };
            localStorage.setItem(storageManager.STORAGE_KEY_SERVICES, JSON.stringify(services));

            if (DatabaseConfig.isUsingSupabase && DatabaseConfig.supabase) {
                try {
                    await DatabaseConfig.supabase.from("services").update(result).eq("id", id).eq("salon_id", DatabaseConfig.SALON_ID);
                } catch (e) {
                    console.error("Chyba při aktualizaci služby v databázi:", e);
                }
            }
        }
        this.render(); 
    }

    async addEmployeeAdmin(e) { e.preventDefault(); await storageManager.addEmployee({ name: document.getElementById('newEmployeeName').value, available: true }); this.render(); }
    async deleteEmployeeAdmin(id) { if (await confirm('Opravdu smazat tohoto zaměstnance z týmu?')) { await storageManager.deleteEmployee(id); this.render(); } }
}

const app = new ReservationApp();
document.addEventListener('DOMContentLoaded', () => { app.render(); });