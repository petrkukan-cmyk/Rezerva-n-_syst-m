// Component: Admin Dashboard
function renderAdminDashboard() {
    // Výchozí záložka je 'reservations'
    if (!window.adminTab) window.adminTab = 'reservations';

    const reservations = storageManager.getReservations();
    const services = storageManager.getServices();
    const admin = adminManager.getAdmin();

    // --- LOGIKA PRO REZERVACE ---
    const totalReservations = reservations.length;
    const upcomingReservations = reservations.filter(r => {
        const rDate = new Date(r.dateTime);
        return rDate >= new Date() && r.status !== 'cancelled';
    }).length;
    const totalEarnings = reservations
        .filter(r => r.status === 'confirmed' || r.status === 'completed')
        .reduce((sum, r) => {
            const service = services.find(s => s.id === r.serviceId);
            return sum + (service ? service.price : 0);
        }, 0);

    const getStatusBadge = (status) => {
        const labels = {
            'confirmed': { text: 'Potvrzeno', class: 'status-confirmed' },
            'pending': { text: 'Čekající', class: 'status-pending' },
            'completed': { text: 'Dokončeno', class: 'status-confirmed', style: 'background-color: #2196F3;' },
            'cancelled': { text: 'Zrušeno', class: 'status-cancelled' }
        };
        const current = labels[status] || { text: status, class: 'status-pending' };
        return `<span class="reservation-status ${current.class}" style="${current.style || ''}">${current.text}</span>`;
    };

    const tableRows = reservations.map(res => {
        const service = services.find(s => s.id === res.serviceId);
        const dateObj = new Date(res.dateTime);
        const formattedDate = isNaN(dateObj.getTime()) ? res.dateTime : dateObj.toLocaleDateString('cs-CZ') + ' ' + dateObj.toLocaleTimeString('cs-CZ', { hour: '2-digit', minute: '2-digit' });
        const borderColors = { 'confirmed': 'var(--success-color)', 'pending': 'var(--warning-color)', 'completed': '#2196F3', 'cancelled': 'var(--danger-color)' };
        const statusColor = borderColors[res.status] || 'var(--warning-color)';

        return `
            <tr style="border-left: 4px solid ${statusColor};">
                <td data-label="Zákazník">
                    <div style="font-weight: 600; color: var(--text-primary); text-align: left;">${res.customerName}</div>
                    <div style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 2px; text-align: left;">${res.customerEmail || 'Bez mailu'}</div>
                    <div style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 2px; text-align: left;">${res.customerPhone || 'Bez telefonu'}</div>
                </td>
                <td data-label="Služba">
                    <span class="service-tag" style="display: inline-block; white-space: nowrap; background: var(--bg-tertiary); padding: 0.4rem 0.8rem; border-radius: 20px; font-size: 0.9rem; border: 1px solid var(--border-color); color: var(--accent-color); font-weight: 600;">
                        ${service ? service.name : 'Neznámá služba'}
                    </span>
                </td>
                <td data-label="Datum a čas" style="font-weight: 500; white-space: nowrap;">${formattedDate}</td>
                <td data-label="Poznámky" style="color: var(--text-secondary); font-size: 0.9rem; max-width: 200px; word-wrap: break-word; font-style: italic; text-align: left;">
                    ${res.notes ? res.notes : '<span style="opacity: 0.4;">Žádné poznámky</span>'}
                </td>
                <td data-label="Cena" style="font-weight: 700; color: var(--accent-color); white-space: nowrap;">${service ? service.price : 0} Kč</td>
                <td data-label="Stav">${getStatusBadge(res.status)}</td>
                <td data-label="Akce">
                    <div class="reservation-actions" style="margin-top: 0; display: flex; flex-wrap: wrap; gap: 0.4rem; justify-content: flex-end;">
                        <button onclick="app.editReservationStatus(${res.id})" class="btn btn-secondary" style="padding: 0.4rem 0.8rem; font-size: 0.85rem; border-radius: 6px;">Stav</button>
                        <button onclick="app.cancelReservationAdmin(${res.id})" class="btn btn-danger" style="padding: 0.4rem 0.8rem; font-size: 0.85rem; border-radius: 6px; background-color: var(--warning-color);">Zrušit</button>
                        <button onclick="app.deleteReservationAdmin(${res.id})" class="btn btn-danger" style="padding: 0.4rem 0.8rem; font-size: 0.85rem; border-radius: 6px;">Smazat</button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');

    // --- PŘEPÍNÁNÍ OBSAHU (ZÁLOŽKY) ---
    let mainContent = '';

    if (window.adminTab === 'reservations') {
        mainContent = `
            <div class="card">
                <h2 class="card-title" style="margin-bottom: 2rem;">Přehled rezervací</h2>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; margin-bottom: 2.5rem;">
                    <div style="background: var(--bg-tertiary); padding: 1.5rem; border-radius: 8px; border: 1px solid var(--border-color); text-align: center;">
                        <div style="color: var(--text-secondary); font-size: 0.9rem; font-weight: 600; margin-bottom: 0.5rem;">Celkem rezervací</div>
                        <div style="font-size: 2.2rem; font-weight: 800; color: var(--accent-color);">${totalReservations}</div>
                    </div>
                    <div style="background: var(--bg-tertiary); padding: 1.5rem; border-radius: 8px; border: 1px solid var(--border-color); text-align: center;">
                        <div style="color: var(--text-secondary); font-size: 0.9rem; font-weight: 600; margin-bottom: 0.5rem;">Nadcházející</div>
                        <div style="font-size: 2.2rem; font-weight: 800; color: var(--success-color);">${upcomingReservations}</div>
                    </div>
                    <div style="background: var(--bg-tertiary); padding: 1.5rem; border-radius: 8px; border: 1px solid var(--border-color); text-align: center;">
                        <div style="color: var(--text-secondary); font-size: 0.9rem; font-weight: 600; margin-bottom: 0.5rem;">Tržby (Potvrzené)</div>
                        <div style="font-size: 2.2rem; font-weight: 800; color: #FFD700;">${totalEarnings} Kč</div>
                    </div>
                </div>

                <div style="overflow-x: hidden;">
                    <table class="table" style="width: 100%; border-collapse: collapse;">
                        <thead>
                            <tr>
                                <th>Zákazník / Kontakt</th>
                                <th>Služba</th>
                                <th>Datum a čas</th>
                                <th>Poznámky</th>
                                <th>Cena</th>
                                <th>Stav</th>
                                <th style="text-align: right;">Akce</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${totalReservations === 0 ? `<tr><td colspan=\"7\" style=\"text-align: center; padding: 3rem; color: var(--text-secondary);\">Zatím nemáš v databázi žádné rezervace.</td></tr>` : tableRows}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
} else if (window.adminTab === 'services') {
            
            const isMobile = window.innerWidth <= 768;
            const openClass = isMobile ? '' : 'is-open'; 

            mainContent = `
                <style>
                    .accordion-body { overflow: hidden !important; }
                    .text-wrap-fix { word-break: break-all !important; overflow-wrap: anywhere !important; min-width: 0 !important; }
                    
                    @media (max-width: 768px) {
                        .accordion-body { max-height: 0; transition: max-height 0.4s ease-in-out; }
                        .accordion-body.is-open { max-height: 2000px; }
                        .accordion-arrow { transition: transform 0.3s ease; display: inline-block; font-size: 0.9rem; color: var(--text-secondary); }
                        .accordion-arrow.is-open { transform: rotate(180deg); }
                        .accordion-header { cursor: pointer; }
                        
                        /* Ceník: Profi mřížka (Název vlevo, Čas + Cena vpravo, Tlačítka dole vpravo) */
                        .cramped-services tr {
                            display: grid !important;
                            grid-template-columns: 1fr auto auto !important;
                            grid-template-areas: 
                                "name name name"
                                ". time price"
                                "btns btns btns" !important;
                            gap: 0.5rem !important;
                            padding: 1rem 0 !important;
                            border-bottom: 1px solid var(--border-color);
                        }
                        .cramped-services td { display: flex !important; padding: 0 !important; border: none !important; align-items: center !important; }
                        .cramped-services td:nth-child(1) { grid-area: name; justify-content: flex-start !important; }
                        .cramped-services td:nth-child(2) { grid-area: time; justify-content: flex-end !important; padding-right: 1.5rem !important; }
                        .cramped-services td:nth-child(3) { grid-area: price; justify-content: flex-end !important; }
                        .cramped-services td:nth-child(4) { grid-area: btns; justify-content: flex-end !important; margin-top: 0.5rem !important; }

                        /* Tým: Obyčejný sloupec, aby se nerozbil */
                        .cramped-team tr { display: flex !important; flex-direction: column !important; gap: 0.5rem !important; padding: 1rem 0 !important; border-bottom: 1px solid var(--border-color); }
                        .cramped-team td { display: flex !important; width: 100% !important; padding: 0 !important; border: none !important; }
                        .cramped-team td:last-child { justify-content: flex-end !important; margin-top: 0.5rem !important; }
                    }
                    
                    @media (min-width: 769px) {
                        .accordion-body { max-height: none !important; }
                        .accordion-arrow { display: none !important; }
                        .accordion-header { cursor: default !important; }
                    }
                    .accordion-inner { padding-top: 1.5rem; padding-bottom: 0.5rem; }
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
                                <span class="accordion-arrow ${openClass}" id="arrow-acc-services">▼</span>
                            </div>
                            <div id="acc-services" class="accordion-body ${openClass}">
                                <div class="accordion-inner">
                                    <table class="table" style="width: 100%; border-collapse: collapse; margin-bottom: 0;">
                                        <tbody class="cramped-services">
                                            ${services.length === 0 ? `<tr><td style="color: var(--text-secondary); text-align: center; padding: 1rem;">Zatím žádné služby</td></tr>` : ''}
                                            ${services.map(s => `
                                                <tr style="border-bottom: 1px solid var(--border-color);">
                                                    <td class="text-wrap-fix" style="font-weight: bold; color: var(--text-primary); font-size: 1.05rem; padding: 1rem 1.5rem 1rem 0;">${s.name}</td>
                                                    <td style="color: var(--text-secondary); padding: 1rem 1.5rem; white-space: nowrap;">${s.duration} min</td>
                                                    <td style="color: var(--accent-color); font-weight: bold; padding: 1rem 1.5rem; white-space: nowrap;">${s.price} Kč</td>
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
                                <span class="accordion-arrow ${openClass}" id="arrow-acc-team">▼</span>
                            </div>
                            <div id="acc-team" class="accordion-body ${openClass}">
                                <div class="accordion-inner">
                                    <table class="table" style="width: 100%; border-collapse: collapse; margin-bottom: 0;">
                                        <tbody class="cramped-team">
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
        }

    return `
        <header>
            <div class="header-container">
                <div>
                    <h1 class="header-title">ReservaCut</h1>
                    <p class="header-subtitle">Správa rezervací</p>
                </div>
                <div style="display: flex; gap: 1rem; align-items: center; flex-wrap: wrap; justify-content: flex-end;">
                    <div style="display: flex; align-items: center; gap: 0.6rem; font-size: 0.8rem; color: var(--text-secondary); user-select: none;">
                        <span style="font-style: italic; font-weight: 500;">dark</span>
                        <div class="theme-slider" onclick="themeManager.toggle(); app.render();" style="margin: 0; cursor: pointer;"></div>
                        <span style="font-style: italic; font-weight: 500;">light</span>
                    </div>
                    <div style="display: flex; gap: 0.5rem;">
                        <button onclick="app.goBackToReservation()" class="btn btn-secondary" style="padding: 0.6rem 1.2rem; font-size: 0.9rem;" title="Přejít na hlavní web">← Web</button>
                        <button onclick="app.logout()" class="btn btn-danger" style="padding: 0.6rem 1.2rem; font-size: 0.9rem;">Odhlásit</button>
                    </div>
                </div>
            </div>
        </header>

        <main class="container">
            <div style="display: flex; gap: 1rem; margin-bottom: 1.5rem; flex-wrap: wrap;">
                <button onclick="window.adminTab='reservations'; app.render();" class="btn" style="flex: 1; padding: 1rem; border-radius: 8px; font-weight: bold; font-size: 1rem; transition: 0.3s; ${window.adminTab === 'reservations' ? 'background: var(--accent-color); color: #000; border: none;' : 'background: var(--bg-tertiary); color: var(--text-secondary); border: 1px solid var(--border-color);'}">Rezervace</button>
                <button onclick="window.adminTab='services'; app.render();" class="btn" style="flex: 1; padding: 1rem; border-radius: 8px; font-weight: bold; font-size: 1rem; transition: 0.3s; ${window.adminTab === 'services' ? 'background: var(--accent-color); color: #000; border: none;' : 'background: var(--bg-tertiary); color: var(--text-secondary); border: 1px solid var(--border-color);'}">Správa služeb</button>
            </div>

            ${mainContent}
        </main>
    `;
}