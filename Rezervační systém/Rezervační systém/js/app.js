/**
 * SUPABASE DATABASE CONNECTION
 * =============================
 * Pro připojení Supabase databáze:
 * 1. Jdeš na js/supabase-config.js
 * 2. Změníš: isUsingSupabase = true
 * 3. Vyplníš: SUPABASE_URL a SUPABASE_KEY
 * 4. Podíváš se na SUPABASE_SETUP.md pro SQL schéma
 * 
 * Všechny rezervace se pak budou synchronizovat do cloudu!
 * Momentálně běží na localStorage (lokálně v prohlížeči).
 */

// Main Application Class - Veřejné + Admin
class ReservationApp {
    constructor() {
        this.root = document.getElementById('root');
        this.isAdminLoggedIn = adminManager.isLoggedIn();
        this.showingAdminLogin = false; // Kontrola zda je zobrazena login stránka
    }

    render() {
        this.root.innerHTML = '';
        
        // Show admin login screen if user clicks login
        if (this.showingAdminLogin) {
            this.root.innerHTML = renderAdminLogin();
            setupThemeToggle();
            return;
        }
        
        // Check if admin is logged in
        if (this.isAdminLoggedIn) {
            this.root.innerHTML = renderAdminDashboard();
        } else {
            // Show public page (s theme sliderem pro zákazníky)
            this.root.innerHTML = renderHeader();
            this.root.innerHTML += this.renderPublicPage();
        }
        
        // Setup theme toggle po kompletním renderu
        setTimeout(() => setupThemeToggle(), 0);
    }

    renderPublicPage() {
        const services = storageManager.getServices();
        
        return `
            <main class="container" style="padding: 2rem 1rem;">
                <div class="card">
                    <h2 class="card-title" style="color: var(--accent-color); margin-bottom: 2rem;">Objednej si svou rezervaci</h2>
                    
                    <form id="reservationForm" onsubmit="app.submitReservation(event); return false;">
                        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; margin-bottom: 1.5rem;">
                            <div class="form-group">
                                <label for="customerName" style="color: var(--text-primary); font-weight: 600;">Jméno <span style="color: var(--danger-color);">*</span></label>
                                <input type="text" id="customerName" required placeholder="Jan Novák"
                                       style="background: var(--bg-tertiary); color: var(--text-primary); border: 1px solid var(--border-color); border-radius: 8px; padding: 0.8rem; width: 100%; font-size: 1rem;">
                            </div>
                            
                            <div class="form-group">
                                <label for="customerEmail" style="color: var(--text-primary); font-weight: 600;">E-mail <span style="color: var(--danger-color);">*</span></label>
                                <input type="email" id="customerEmail" required placeholder="jan@example.com"
                                       style="background: var(--bg-tertiary); color: var(--text-primary); border: 1px solid var(--border-color); border-radius: 8px; padding: 0.8rem; width: 100%; font-size: 1rem;">
                            </div>
                        </div>
                        
                        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; margin-bottom: 1.5rem;">
                            <div class="form-group">
                                <label for="customerPhone" style="color: var(--text-primary); font-weight: 600;">Telefon <span style="color: var(--danger-color);">*</span></label>
                                <input type="tel" id="customerPhone" required placeholder="+420 700 123 456"
                                       style="background: var(--bg-tertiary); color: var(--text-primary); border: 1px solid var(--border-color); border-radius: 8px; padding: 0.8rem; width: 100%; font-size: 1rem;">
                            </div>
                            
                            <div class="form-group">
                                <label for="reservationService" style="color: var(--text-primary); font-weight: 600;">Služba <span style="color: var(--danger-color);">*</span></label>
                                <select id="reservationService" required
                                        style="background: var(--bg-tertiary); color: var(--text-primary); border: 1px solid var(--border-color); border-radius: 8px; padding: 0.8rem; width: 100%; font-size: 1rem;">
                                    <option value="">-- Vyber službu --</option>
                                    ${services.map(s => `<option value="${s.id}">${s.name} (${s.price} Kč, ${s.duration} min)</option>`).join('')}
                                </select>
                            </div>
                        </div>
                        
                        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; margin-bottom: 1.5rem;">
                            <div class="form-group">
                                <label for="reservationDate" style="color: var(--text-primary); font-weight: 600;">Datum <span style="color: var(--danger-color);">*</span></label>
                                <input type="date" id="reservationDate" required
                                       style="background: var(--bg-tertiary); color: var(--text-primary); border: 1px solid var(--border-color); border-radius: 8px; padding: 0.8rem; width: 100%; font-size: 1rem;">
                            </div>
                            
                            <div class="form-group">
                                <label for="reservationTime" style="color: var(--text-primary); font-weight: 600;">Čas <span style="color: var(--danger-color);">*</span></label>
                                <select id="reservationTime" required
                                        style="background: var(--bg-tertiary); color: var(--text-primary); border: 1px solid var(--border-color); border-radius: 8px; padding: 0.8rem; width: 100%; font-size: 1rem;">
                                    <option value="">-- Vyber čas --</option>
                                    ${this.generateTimeSlots()}
                                </select>
                            </div>
                        </div>
                        
                        <div class="form-group">
                            <label for="reservationNotes" style="color: var(--text-primary); font-weight: 600;">Poznámky</label>
                            <textarea id="reservationNotes" placeholder="Zvláštní požadavky?"
                                      style="background: var(--bg-tertiary); color: var(--text-primary); border: 1px solid var(--border-color); border-radius: 8px; padding: 0.8rem; width: 100%; font-size: 1rem; min-height: 100px; font-family: inherit;"></textarea>
                        </div>
                        
                        <button type="submit" class="btn btn-primary btn-full-width" 
                                style="background: var(--accent-color); color: #000; font-weight: 700; padding: 1rem; border-radius: 8px; font-size: 1.1rem; cursor: pointer; border: none; transition: all 0.3s ease; margin-top: 1rem;">
                            Objednat rezervaci
                        </button>
                    </form>
                </div>
            </main>
            
            <footer style="background: var(--bg-secondary); border-top: 1px solid var(--border-color); padding: 2rem 0; margin-top: 3rem; text-align: center; color: var(--text-secondary);">
                <div class="container">
                    <p>&copy; 2024 ReservaCut - Rezervační systém pro kadeřnictví a barberství</p>
                </div>
            </footer>
        `;
    }

    generateTimeSlots() {
        const slots = [];
        for (let hour = 9; hour <= 17; hour++) {
            for (let minute = 0; minute < 60; minute += 30) {
                const time = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
                slots.push(`<option value="${time}">${time}</option>`);
            }
        }
        return slots.join('');
    }

    goToAdminLogin() {
        this.showingAdminLogin = true;
        this.render();
        window.scrollTo(0, 0);
    }

    goBackToReservation() {
        this.showingAdminLogin = false;
        this.render();
    }

    handleAdminLogin(event) {
        event.preventDefault();
        
        const email = document.getElementById('adminEmail').value.trim();
        const password = document.getElementById('adminPassword').value.trim();
        
        console.log('Přihlášení pokus:', email, password);
        
        if (adminManager.login(email, password)) {
            console.log('Přihlášení úspěšné!');
            this.isAdminLoggedIn = true;
            this.showingAdminLogin = false;
            this.render();
        } else {
            console.log('Přihlášení selhalo - špatné údaje');
            alert('Nesprávný e-mail nebo heslo. Zkus: admin@reservacut.cz / admin123');
            document.getElementById('adminPassword').value = '';
        }
    }

    logout() {
        if (confirm('Opravdu se chceš odhlásit?')) {
            adminManager.logout();
            this.isAdminLoggedIn = false;
            this.showingAdminLogin = false;
            this.render();
        }
    }

    editReservationStatus(reservationId) {
        const reservation = storageManager.getReservations().find(r => r.id === reservationId);
        if (!reservation) return;

        const statuses = ['confirmed', 'pending', 'completed', 'cancelled'];
        const currentIndex = statuses.indexOf(reservation.status);
        const nextStatus = statuses[(currentIndex + 1) % statuses.length];

        storageManager.updateReservation(reservationId, { status: nextStatus });
        
        const statusLabel = {
            'confirmed': 'Potvrzeno',
            'pending': 'Čekající',
            'completed': 'Dokončeno',
            'cancelled': 'Zrušeno'
        };
        
        alert(`Status změněn na: ${statusLabel[nextStatus]}`);
        this.render();
    }

    cancelReservationAdmin(reservationId) {
        if (confirm('Opravdu chceš zrušit tuto rezervaci?')) {
            storageManager.updateReservation(reservationId, { status: 'cancelled' });
            alert('Rezervace byla zrušena');
            this.render();
        }
    }

    deleteReservationAdmin(reservationId) {
        if (confirm('POZOR: Opravdu chceš SMAZAT tuto rezervaci? Tato akce se nedá vrátit!')) {
            storageManager.deleteReservation(reservationId);
            alert('Rezervace byla trvale smazána');
            this.render();
        }
    }

    submitReservation(event) {
        event.preventDefault();
        
        const customerName = document.getElementById('customerName').value.trim();
        const customerEmail = document.getElementById('customerEmail').value.trim();
        const customerPhone = document.getElementById('customerPhone').value.trim();
        const serviceId = parseInt(document.getElementById('reservationService').value);
        const reservationDate = document.getElementById('reservationDate').value;
        const reservationTime = document.getElementById('reservationTime').value;
        const reservationNotes = document.getElementById('reservationNotes').value.trim();
        
        if (!customerName || !customerEmail || !customerPhone || !serviceId || !reservationDate || !reservationTime) {
            alert('Prosím vyplň všechna povinná pole');
            return;
        }
        
        // Kontrola duplikátních rezervací - stejný čas, stejná služba
        const dateTime = new Date(`${reservationDate}T${reservationTime}`);
        const dateTimeString = dateTime.toISOString();
        
        const existingReservations = storageManager.getReservations();
        const isDuplicate = existingReservations.some(res => 
            res.serviceId === serviceId && 
            res.dateTime === dateTimeString
        );
        
        if (isDuplicate) {
            alert('Omlouváme se! V tomto čase je služba již zarezervovaná. Prosím vyber jiný čas nebo službu.');
            return;
        }
        
        const reservation = {
            customerName,
            customerEmail,
            customerPhone,
            serviceId: serviceId,
            employeeId: null,
            dateTime: dateTimeString,
            notes: reservationNotes,
            status: 'confirmed'
        };
        
        const saved = storageManager.addReservation(reservation);
        
        alert(`Skvělé! ${customerName}, tvá rezervace byla úspěšně vytvořena. Brzy se ti ozveme na ${customerEmail}. \n\nKód rezervace: ${saved.id}`);
        
        document.getElementById('reservationForm').reset();
        this.render();
    }
}

// Initialize app
const app = new ReservationApp();
document.addEventListener('DOMContentLoaded', () => {
    app.render();
});
