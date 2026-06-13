// Reservation Form Component - ADMIN ONLY
function renderReservationForm(selectedService = null) {
    return `
        <div class="card">
            <h2 class="card-title">Nová rezervace</h2>
            <form id="reservationForm" onsubmit="app.submitReservation(event); return false;">
                <div class="form-group">
                    <label for="customerName"> Jméno zákazníka <span style="color: var(--danger-color);">*</span></label>
                    <input type="text" id="customerName" required placeholder="Např. Jan Novák">
                </div>
                
                <div class="form-group">
                    <label for="customerEmail">📧 E-mail <span style="color: var(--danger-color);">*</span></label>
                    <input type="email" id="customerEmail" required placeholder="zakaznik@example.com">
                </div>
                
                <div class="form-group">
                    <label for="customerPhone">📱 Telefonní číslo <span style="color: var(--danger-color);">*</span></label>
                    <input type="tel" id="customerPhone" required placeholder="+420 700 123 456">
                </div>
                
                <div class="form-group">
                    <label for="reservationDate">📅 Datum <span style="color: var(--danger-color);">*</span></label>
                    <input type="date" id="reservationDate" required>
                </div>
                
                <div class="form-group">
                    <label for="reservationTime">⏰ Čas <span style="color: var(--danger-color);">*</span></label>
                    <select id="reservationTime" required>
                        <option value="">-- Vybrat čas --</option>
                        ${generateTimeSlots()}
                    </select>
                </div>
                
                <div class="form-group">
                    <label for="reservationNotes">📝 Poznámky</label>
                    <textarea id="reservationNotes" placeholder="Zvláštní požadavky nebo poznámky..."></textarea>
                </div>
                
                <button type="submit" class="btn btn-primary btn-full-width">
                    ✓ Vytvořit rezervaci
                </button>
            </form>
        </div>
    `;
}

function generateTimeSlots() {
    const slots = [];
    for (let hour = 9; hour <= 17; hour++) {
        for (let minute = 0; minute < 60; minute += 30) {
            const time = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
            slots.push(`<option value="${time}">${time}</option>`);
        }
    }
    return slots.join('');
}

function renderReservationsList() {
    const reservations = storageManager.getReservations();
    const services = storageManager.getServices();
    
    if (reservations.length === 0) {
        return `
            <div class="card">
                <h2 class="card-title">Moje rezervace</h2>
                <div class="alert alert-info">
                    Nemáš zatím žádné rezervace. Vytvoř si novou!
                </div>
            </div>
        `;
    }
    
    return `
        <div class="card">
            <h2 class="card-title">Moje rezervace</h2>
            <div style="margin-bottom: 2rem;">
                ${reservations.map(reservation => {
                    const service = services.find(s => s.id === reservation.serviceId);
                    const resDate = new Date(reservation.dateTime);
                    
                    return `
                        <div class="reservation-item ${reservation.status}">
                            <div class="reservation-header">
                                <div class="reservation-service">${service?.name || 'Neznámá služba'}</div>
                                <span class="reservation-status status-${reservation.status}">
                                    ${getReservationStatusLabel(reservation.status)}
                                </span>
                            </div>
                            <div class="reservation-details">
                                <p><strong>Datum a čas:</strong> ${resDate.toLocaleString('cs-CZ')}</p>
                                <p><strong>Trvání:</strong> ${service?.duration || 0} minut</p>
                                <p><strong>Cena:</strong> ${service?.price || 0} Kč</p>
                                ${reservation.notes ? `<p><strong>Poznámky:</strong> ${reservation.notes}</p>` : ''}
                            </div>
                            <div class="reservation-actions">
                                ${reservation.status !== 'cancelled' ? `
                                    <button class="btn btn-danger" 
                                            onclick="app.cancelReservation(${reservation.id}); return false;">
                                        Zrušit rezervaci
                                    </button>
                                ` : ''}
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;
}

function getReservationStatusLabel(status) {
    const labels = {
        'pending': 'Čekající',
        'confirmed': 'Potvrzeno',
        'completed': 'Dokončeno',
        'cancelled': 'Zrušeno'
    };
    return labels[status] || status;
}

function renderReservationSummary(reservation, service) {
    if (!reservation || !service) {
        return '';
    }
    
    return `
        <div class="card" style="background-color: var(--bg-tertiary); border-left: 4px solid var(--accent-color);">
            <h3 style="color: var(--accent-color); margin-bottom: 1rem;">Shrnutí rezervace</h3>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;">
                <div>
                    <strong>Služba:</strong><br>
                    ${service.name}
                </div>
                <div>
                    <strong>Trvání:</strong><br>
                    ${service.duration} minut
                </div>
                <div>
                    <strong>Cena:</strong><br>
                    ${service.price} Kč
                </div>
            </div>
        </div>
    `;
}
