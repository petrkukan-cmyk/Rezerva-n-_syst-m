// Admin Login Component
function renderAdminLogin() {
    const currentTheme = themeManager.getCurrentTheme();
    
    return `
        <div style="display: flex; align-items: center; justify-content: center; min-height: 100vh; background: linear-gradient(135deg, var(--bg-primary) 0%, var(--bg-secondary) 100%); padding: 1rem; transition: background 0.3s ease;">
            <div style="width: 100%; max-width: 450px;">
                <div style="text-align: center; margin-bottom: 2.5rem;">
                    <div style="width: 80px; height: 80px; background: var(--accent-color); border-radius: 16px; margin: 0 auto 1.5rem; display: flex; align-items: center; justify-content: center; font-size: 2.5rem; color: #000; font-weight: 700; box-shadow: 0 4px 12px rgba(212, 175, 55, 0.3);">
                        RC
                    </div>
                    <h1 style="color: var(--text-primary); font-size: 2.2rem; margin-bottom: 0.5rem; font-weight: 700; letter-spacing: -0.5px;">Přihlášení</h1>
                    <p style="color: var(--text-secondary); font-size: 0.95rem; font-style: italic; letter-spacing: 0.3px;">Přístup k administraci</p>
                </div>
                
                <div style="background: var(--bg-secondary); border: 1px solid var(--border-color); border-radius: 16px; padding: 2.5rem; box-shadow: var(--shadow-lg); transition: all 0.3s ease;">
                    <form id="adminLoginForm" onsubmit="app.handleAdminLogin(event); return false;">
                        <div class="form-group">
                            <label for="adminEmail" style="color: var(--text-primary); font-weight: 600; font-size: 1rem; display: block; margin-bottom: 0.6rem;">E-mail</label>
                            <input type="email" id="adminEmail" required 
                                   placeholder="admin@example.com"
                                   style="background: var(--bg-tertiary); color: var(--text-primary); border: 1px solid var(--border-color); border-radius: 8px; padding: 0.9rem; font-size: 1rem; width: 100%; transition: all 0.2s ease; font-family: inherit;"
                                   onfocus="this.style.borderColor = 'var(--accent-color)'; this.style.boxShadow = '0 0 0 3px rgba(212, 175, 55, 0.1)'"
                                   onblur="this.style.borderColor = 'var(--border-color)'; this.style.boxShadow = 'none'">
                        </div>
                        
                        <div class="form-group">
                            <label for="adminPassword" style="color: var(--text-primary); font-weight: 600; font-size: 1rem; display: block; margin-bottom: 0.6rem;">Heslo</label>
                            <input type="password" id="adminPassword" required 
                                   placeholder="Zadej heslo"
                                   style="background: var(--bg-tertiary); color: var(--text-primary); border: 1px solid var(--border-color); border-radius: 8px; padding: 0.9rem; font-size: 1rem; width: 100%; transition: all 0.2s ease; font-family: inherit;"
                                   onfocus="this.style.borderColor = 'var(--accent-color)'; this.style.boxShadow = '0 0 0 3px rgba(212, 175, 55, 0.1)'"
                                   onblur="this.style.borderColor = 'var(--border-color)'; this.style.boxShadow = 'none'">
                        </div>
                        
                        <button type="submit" class="btn btn-primary btn-full-width" 
                                style="background: var(--accent-color); color: #000; font-weight: 700; margin-bottom: 1.5rem; border-radius: 8px; padding: 0.95rem; font-size: 1rem; transition: all 0.3s ease; border: none; cursor: pointer; width: 100%; letter-spacing: 0.3px;"
                                onmouseover="this.style.background = 'var(--accent-hover)'; this.style.transform = 'translateY(-2px)'; this.style.boxShadow = '0 4px 12px rgba(212, 175, 55, 0.3)'"
                                onmouseout="this.style.background = 'var(--accent-color)'; this.style.transform = 'translateY(0)'; this.style.boxShadow = 'none'">
                            Přihlásit se
                        </button>
                    </form>
                    
                    <div style="background: var(--bg-tertiary); padding: 1.2rem; border-radius: 8px; font-size: 0.85rem; color: var(--text-secondary); border: 1px solid var(--border-color); margin-top: 1rem;">
                        <div style="font-weight: 700; color: var(--accent-color); margin-bottom: 0.8rem; letter-spacing: 0.5px;">Testovací údaje:</div>
                        <div style="margin-bottom: 0.5rem; line-height: 1.6;"><strong style="color: var(--text-primary);">Email:</strong> admin@reservacut.cz</div>
                        <div style="line-height: 1.6;"><strong style="color: var(--text-primary);">Heslo:</strong> admin123</div>
                    </div>
                </div>
                
                <div style="display: flex; gap: 1rem; margin-top: 1.8rem;">
                    <button type="button" onclick="app.goBackToReservation(); return false;" 
                            style="flex: 1; padding: 0.8rem; background: transparent; border: 2px solid var(--border-color); color: var(--text-secondary); border-radius: 8px; cursor: pointer; font-size: 0.95rem; font-weight: 600; transition: all 0.3s ease; letter-spacing: 0.3px;"
                            onmouseover="this.style.color = 'var(--accent-color)'; this.style.borderColor = 'var(--accent-color)'"
                            onmouseout="this.style.color = 'var(--text-secondary)'; this.style.borderColor = 'var(--border-color)'">
                        ← Zpět na rezervaci
                    </button>
                </div>
            </div>
        </div>
    `;
}
