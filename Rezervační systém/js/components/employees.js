// Employees Component
function renderEmployees(selectedEmployeeId = null) {
    const employees = storageManager.getEmployees();
    
    return `
        <div class="card">
            <h2 class="card-title">Vyber zaměstnance</h2>
            <div class="grid grid-3">
                ${employees.map(employee => `
                    <div class="service-card ${selectedEmployeeId === employee.id ? 'selected' : ''}" 
                         onclick="app.selectEmployee(${employee.id}); return false;">
                        <div class="service-name"> ${employee.name}</div>
                        <div class="service-duration">${employee.specialization}</div>
                        <div style="color: #4CAF50; margin-top: 0.5rem; font-size: 0.9rem;">
                            ${employee.available ? '✓ Dostupný' : '✗ Nedostupný'}
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

function renderEmployeesList() {
    const employees = storageManager.getEmployees();
    
    return `
        <div class="card">
            <h2 class="card-title">Správa zaměstnanců</h2>
            <button class="btn btn-primary" onclick="app.showEmployeeForm(); return false;">
                ➕ Přidat nového zaměstnance
            </button>
            
            <div style="margin-top: 2rem;">
                <table class="table">
                    <thead>
                        <tr>
                            <th>Název</th>
                            <th>Specializace</th>
                            <th>Dostupnost</th>
                            <th>Akce</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${employees.map(employee => `
                            <tr>
                                <td>${employee.name}</td>
                                <td>${employee.specialization}</td>
                                <td>
                                    <span class="reservation-status ${employee.available ? 'status-confirmed' : 'status-cancelled'}">
                                        ${employee.available ? 'Dostupný' : 'Nedostupný'}
                                    </span>
                                </td>
                                <td>
                                    <button class="btn btn-secondary" onclick="app.editEmployee(${employee.id}); return false;">
                                        ✏️ Upravit
                                    </button>
                                    <button class="btn btn-danger" onclick="app.deleteEmployee(${employee.id}); return false;">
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

function renderEmployeeForm(employee = null) {
    const isEdit = employee !== null;
    const title = isEdit ? `Úprava zaměstnance: ${employee.name}` : 'Nový zaměstnanec';
    
    return `
        <div class="card">
            <h2 class="card-title">${title}</h2>
            <form id="employeeForm" onsubmit="app.saveEmployee(event, ${isEdit ? employee.id : 'null'}); return false;">
                <div class="form-group">
                    <label for="employeeName">Jméno zaměstnance *</label>
                    <input type="text" id="employeeName" required 
                           value="${isEdit ? employee.name : ''}" placeholder="Např. Jan Novák">
                </div>
                
                <div class="form-group">
                    <label for="employeeSpecialization">Specializace *</label>
                    <input type="text" id="employeeSpecialization" required 
                           value="${isEdit ? employee.specialization : ''}" placeholder="Např. Střihy vlasů">
                </div>
                
                <div class="form-group">
                    <label for="employeeAvailable">Dostupnost</label>
                    <select id="employeeAvailable">
                        <option value="true" ${isEdit && employee.available ? 'selected' : ''}>Dostupný</option>
                        <option value="false" ${isEdit && !employee.available ? 'selected' : ''}>Nedostupný</option>
                    </select>
                </div>
                
                <div class="btn-group">
                    <button type="submit" class="btn btn-primary">
                        ${isEdit ? '✓ Uložit změny' : '✓ Přidat zaměstnance'}
                    </button>
                    <button type="button" class="btn btn-secondary" onclick="app.cancelAdmin(); return false;">
                        ❌ Zrušit
                    </button>
                </div>
            </form>
        </div>
    `;
}
