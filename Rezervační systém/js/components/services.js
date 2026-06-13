// Services Component
function renderServices(selectedServiceId = null) {
    const services = storageManager.getServices();
    
    return `
        <div class="card">
            <h2 class="card-title">Vyber službu</h2>
            <div class="grid grid-2">
                ${services.map(service => `
                    <div class="service-card ${selectedServiceId === service.id ? 'selected' : ''}" 
                         onclick="app.selectService(${service.id}); return false;">
                        <div class="service-name">${service.name}</div>
                        <div class="service-duration">⏱️ ${service.duration} minut</div>
                        <div class="service-price">${service.price} Kč</div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

function renderServicesList() {
    const services = storageManager.getServices();
    
    return `
        <div class="card">
            <h2 class="card-title">Správa služeb</h2>
            <button class="btn btn-primary" onclick="app.showServiceForm(); return false;">
                ➕ Přidat novou službu
            </button>
            
            <div style="margin-top: 2rem;">
                <table class="table">
                    <thead>
                        <tr>
                            <th>Název</th>
                            <th>Trvání (min)</th>
                            <th>Cena (Kč)</th>
                            <th>Akce</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${services.map(service => `
                            <tr>
                                <td>${service.name}</td>
                                <td>${service.duration}</td>
                                <td>${service.price}</td>
                                <td>
                                    <button class="btn btn-secondary" onclick="app.editService(${service.id}); return false;">
                                        ✏️ Upravit
                                    </button>
                                    <button class="btn btn-danger" onclick="app.deleteService(${service.id}); return false;">
                                        🗑️ Smazat
                                    </button>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function renderServiceForm(service = null) {
    const isEdit = service !== null;
    const title = isEdit ? `Úprava služby: ${service.name}` : 'Nová služba';
    
    return `
        <div class="card">
            <h2 class="card-title">${title}</h2>
            <form id="serviceForm" onsubmit="app.saveService(event, ${isEdit ? service.id : 'null'}); return false;">
                <div class="form-group">
                    <label for="serviceName">Název služby *</label>
                    <input type="text" id="serviceName" required 
                           value="${isEdit ? service.name : ''}" placeholder="Např. Střih vlasů">
                </div>
                
                <div class="form-group">
                    <label for="serviceDuration">Trvání (minuty) *</label>
                    <input type="number" id="serviceDuration" required min="5" max="240"
                           value="${isEdit ? service.duration : '30'}" placeholder="30">
                </div>
                
                <div class="form-group">
                    <label for="servicePrice">Cena (Kč) *</label>
                    <input type="number" id="servicePrice" required min="0" step="10"
                           value="${isEdit ? service.price : '300'}" placeholder="300">
                </div>
                
                <div class="btn-group">
                    <button type="submit" class="btn btn-primary">
                        ${isEdit ? '✓ Uložit změny' : '✓ Přidat službu'}
                    </button>
                    <button type="button" class="btn btn-secondary" onclick="app.cancelAdmin(); return false;">
                        ❌ Zrušit
                    </button>
                </div>
            </form>
        </div>
    `;
}
