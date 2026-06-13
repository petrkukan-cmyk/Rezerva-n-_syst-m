// Admin Login System
class AdminManager {
  constructor() {
    this.ADMIN_KEY = "admin_user";
  }

  async login(email, password) {
    try {
      const { data, error } = await DatabaseConfig.supabase.auth.signInWithPassword({
        email: email,
        password: password,
      });
      if (error) throw error;
      
      const userSalonId = data.user.user_metadata?.salon_id;
      
      if (!userSalonId || Number(userSalonId) !== DatabaseConfig.SALON_ID) {
        await DatabaseConfig.supabase.auth.signOut();
        alert("Přihlášení selhalo: Tento účet nemá oprávnění k přístupu do administrace tohoto salonu.");
        return false;
      }
      
      const userData = { email: data.user.email, name: data.user.user_metadata?.name || "Administrátor" };
      localStorage.setItem(this.ADMIN_KEY, JSON.stringify(userData));
      
      // --- NASTARTOVÁNÍ REALTIME AŽ PO PŘIHLÁŠENÍ ---
      DatabaseConfig.startRealtime();
      
      return true;
    } catch (e) {
      console.error("[Auth] Chyba přihlášení:", e.message);
      alert("Přihlášení selhalo: Nesprávný e-mail nebo heslo.");
      return false;
    }
  }

  logout() { 
    localStorage.removeItem(this.ADMIN_KEY); 
    DatabaseConfig.supabase.auth.signOut(); 
    DatabaseConfig.supabase.removeAllChannels(); // Vypnutí realtime po odhlášení
  }
  isLoggedIn() { return !!localStorage.getItem(this.ADMIN_KEY); }
  getAdmin() { return JSON.parse(localStorage.getItem(this.ADMIN_KEY)); }
}

// ===============================
// Supabase integration
// ===============================
const { createClient } = supabase;

class DatabaseConfig {
  static isUsingSupabase = true;
  static SUPABASE_URL = "https://smlsylucujqatasxfqyz.supabase.co";
  static SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNtbHN5bHVjdWpxYXRhc3hmcXl6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk4NzI0MDAsImV4cCI6MjA5NTQ0ODQwMH0.zs8pBP5NvPpRbjsaUUvwZ9aqS5xrOWsI6ha0ObtbHNI";
  static supabase = null;

  static SALON_ID = 100000;

  static init() {
    if (!this.isUsingSupabase) return;
    this.supabase = createClient(this.SUPABASE_URL, this.SUPABASE_ANON_KEY, { auth: { persistSession: true } });
  }

  // --- ODDĚLENÁ FUNKCE PRO ZAPNUTÍ ŽIVÝCH AKTUALIZACÍ ---
  static startRealtime() {
    console.log("[Realtime] Inicializace připojení k živým aktualizacím databáze...");
    this.supabase.removeAllChannels(); // Prevence dvojitého připojení

    this.supabase.channel('public:reservations')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'reservations', filter: `salon_id=eq.${this.SALON_ID}` }, async (payload) => {
          console.log("[Realtime] Detekována změna v databázi, probíhá aktualizace dat...", payload);
          const dbReservations = await this.fetchReservations();
          if (dbReservations) {
              localStorage.setItem("reservations_data_" + this.SALON_ID, JSON.stringify(dbReservations));
              if (typeof app !== 'undefined' && app.render) app.render(); // Okamžité překreslení webu
          }
      })
      .subscribe((status) => {
          console.log("[Realtime] Stav připojení:", status);
      });
  }

  static async fetchReservations() {
    try {
      const { data, error } = await this.supabase.from("reservations").select("*").eq("salon_id", this.SALON_ID).order("created_at", { ascending: false });
      if (error) throw error;
      return data.map(dbRes => ({
        id: dbRes.id, serviceId: dbRes.service_id, employeeId: dbRes.employee_id,
        startTime: dbRes.start_time, endTime: dbRes.end_time, dateTime: dbRes.start_time,
        status: dbRes.status, createdAt: dbRes.created_at, customerName: dbRes.customer_name || 'Neznámý',
        customerEmail: dbRes.customer_email || '', customerPhone: dbRes.customer_phone || '', notes: dbRes.notes || ''
      }));
    } catch (e) { console.error("[Database] Chyba načítání rezervací:", e); return null; }
  }

  static async saveReservation(reservation) {
    const payload = {
      salon_id: this.SALON_ID, service_id: reservation.serviceId ?? null, employee_id: reservation.employeeId ?? null,
      start_time: reservation.startTime ?? null, end_time: reservation.endTime ?? null,
      status: reservation.status ?? "confirmed", customer_name: reservation.customerName ?? null, 
      customer_email: reservation.customerEmail ?? null, customer_phone: reservation.customerPhone ?? null, notes: reservation.notes ?? null
    };
    try {
      const { data, error } = await this.supabase.from("reservations").insert(payload).select().single();
      if (error) throw error;
      return { ...reservation, id: data.id, dateTime: data.start_time };
    } catch (e) { console.error("[Database] Chyba uložení rezervace:", e); return null; }
  }

  static async updateReservation(id, updates) {
    const payload = {}; 
    if (updates.status) payload.status = updates.status;
    if (updates.startTime) payload.start_time = updates.startTime;
    if (updates.endTime) payload.end_time = updates.endTime;
    await this.supabase.from("reservations").update(payload).eq("id", id).eq("salon_id", this.SALON_ID);
  }

  static async deleteReservation(id) { 
    await this.supabase.from("reservations").delete().eq("id", id).eq("salon_id", this.SALON_ID); 
  }

  static async fetchServices() {
    try {
      const { data, error } = await this.supabase.from("services").select("*").eq("salon_id", this.SALON_ID).order("id", { ascending: true });
      if (error) throw error; return data;
    } catch (e) { console.error("[Database] Chyba načítání služeb:", e); return null; }
  }

  static async saveService(service) {
    try {
      const { data, error } = await this.supabase.from("services").insert({ salon_id: this.SALON_ID, name: service.name, duration: service.duration, price: service.price }).select().single();
      if (error) throw error; return data;
    } catch (e) { console.error("[Database] Chyba uložení služby:", e); return null; }
  }

  static async deleteService(id) { await this.supabase.from("services").delete().eq("id", id).eq("salon_id", this.SALON_ID); }

  static async fetchEmployees() {
    try {
      const { data, error } = await this.supabase.from("employees").select("*").eq("salon_id", this.SALON_ID).order("id", { ascending: true });
      if (error) throw error; return data;
    } catch (e) { console.error("[Database] Chyba načítání zaměstnanců:", e); return null; }
  }

  static async saveEmployee(employee) {
    try {
      const { data, error } = await this.supabase.from("employees").insert({ salon_id: this.SALON_ID, name: employee.name, available: employee.available }).select().single();
      if (error) throw error; return data;
    } catch (e) { console.error("[Database] Chyba uložení zaměstnance:", e); return null; }
  }

  static async deleteEmployee(id) { await this.supabase.from("employees").delete().eq("id", id).eq("salon_id", this.SALON_ID); }

  static async fetchSettings() {
    try {
      const { data, error } = await this.supabase.from("salon_settings").select("*").eq("salon_id", this.SALON_ID).maybeSingle();
      if (error && error.code !== 'PGRST116') throw error; return data;
    } catch (e) { console.error("[Database] Chyba načítání nastavení:", e); return null; }
  }

  static async updateSettings(settings) {
    try {
      const payload = { salon_id: this.SALON_ID, open_time: settings.openTime, close_time: settings.closeTime, vacation_start: settings.vacationStart || null, vacation_end: settings.vacationEnd || null };
      const { data } = await this.supabase.from("salon_settings").select("id").eq("salon_id", this.SALON_ID).maybeSingle();
      if (data) { await this.supabase.from("salon_settings").update(payload).eq("salon_id", this.SALON_ID); } 
      else { await this.supabase.from("salon_settings").insert(payload); }
    } catch (e) { console.error("[Database] Chyba uložení nastavení:", e); alert("Chyba systému: Nelze uložit nastavení do databáze."); }
  }
}

DatabaseConfig.init();
const adminManager = new AdminManager();

// ===============================
// Storage Manager
// ===============================
class StorageManager {
  constructor() {
    this.STORAGE_KEY_RESERVATIONS = "reservations_data_" + DatabaseConfig.SALON_ID;
    this.STORAGE_KEY_SERVICES = "services_data_" + DatabaseConfig.SALON_ID;
    this.STORAGE_KEY_EMPLOYEES = "employees_data_" + DatabaseConfig.SALON_ID;
    this.STORAGE_KEY_SETTINGS = "salon_settings_data_" + DatabaseConfig.SALON_ID;
  }

  getServices() { return JSON.parse(localStorage.getItem(this.STORAGE_KEY_SERVICES)) || []; }
  getEmployees() { return JSON.parse(localStorage.getItem(this.STORAGE_KEY_EMPLOYEES)) || []; }
  getReservations() { return JSON.parse(localStorage.getItem(this.STORAGE_KEY_RESERVATIONS)) || []; }
  getSettings() { return JSON.parse(localStorage.getItem(this.STORAGE_KEY_SETTINGS)) || { openTime: '09:00', closeTime: '17:00', vacationStart: '', vacationEnd: '' }; }

  async updateSettings(settings) { localStorage.setItem(this.STORAGE_KEY_SETTINGS, JSON.stringify(settings)); if (DatabaseConfig.isUsingSupabase) await DatabaseConfig.updateSettings(settings); }
  async addReservation(reservation) {
    if (DatabaseConfig.isUsingSupabase) { const saved = await DatabaseConfig.saveReservation(reservation); if (saved) reservation = saved; } else { reservation.id = Date.now(); }
    const res = this.getReservations(); res.push(reservation); localStorage.setItem(this.STORAGE_KEY_RESERVATIONS, JSON.stringify(res)); return reservation;
  }
  async updateReservation(id, updates) {
    const res = this.getReservations(); const idx = res.findIndex(r => r.id === id);
    if (idx !== -1) { res[idx] = { ...res[idx], ...updates }; localStorage.setItem(this.STORAGE_KEY_RESERVATIONS, JSON.stringify(res)); if (DatabaseConfig.isUsingSupabase) await DatabaseConfig.updateReservation(id, updates); }
  }
  async deleteReservation(id) {
    const res = this.getReservations().filter(r => r.id !== id); localStorage.setItem(this.STORAGE_KEY_RESERVATIONS, JSON.stringify(res)); if (DatabaseConfig.isUsingSupabase) await DatabaseConfig.deleteReservation(id);
  }
  async addService(service) {
    if (DatabaseConfig.isUsingSupabase) { const saved = await DatabaseConfig.saveService(service); if (saved) service = saved; } else { service.id = Date.now(); }
    const srv = this.getServices(); srv.push(service); localStorage.setItem(this.STORAGE_KEY_SERVICES, JSON.stringify(srv)); return service;
  }
  async deleteService(id) { const srv = this.getServices().filter(s => s.id !== id); localStorage.setItem(this.STORAGE_KEY_SERVICES, JSON.stringify(srv)); if (DatabaseConfig.isUsingSupabase) await DatabaseConfig.deleteService(id); }
  async addEmployee(employee) {
    if (DatabaseConfig.isUsingSupabase) { const saved = await DatabaseConfig.saveEmployee(employee); if (saved) employee = saved; } else { employee.id = Date.now(); }
    const emp = this.getEmployees(); emp.push(employee); localStorage.setItem(this.STORAGE_KEY_EMPLOYEES, JSON.stringify(emp)); return employee;
  }
  async deleteEmployee(id) { const emp = this.getEmployees().filter(e => e.id !== id); localStorage.setItem(this.STORAGE_KEY_EMPLOYEES, JSON.stringify(emp)); if (DatabaseConfig.isUsingSupabase) await DatabaseConfig.deleteEmployee(id); }
}

const storageManager = new StorageManager();

// ===============================
// Synchronizace dat při startu
// ===============================
if (DatabaseConfig.isUsingSupabase) {
  Promise.all([DatabaseConfig.fetchReservations(), DatabaseConfig.fetchServices(), DatabaseConfig.fetchEmployees(), DatabaseConfig.fetchSettings()]).then(async ([dbReservations, dbServices, dbEmployees, dbSettings]) => {
    
    const isAdmin = adminManager.isLoggedIn();

    if (dbServices && dbServices.length === 0 && isAdmin) {
      const defaultServices = [{ name: "Střih vlasů", duration: 30, price: 300 }, { name: "Holení", duration: 20, price: 200 }];
      dbServices = await Promise.all(defaultServices.map(s => DatabaseConfig.saveService(s)));
    }
    if (dbEmployees && dbEmployees.length === 0 && isAdmin) {
      const defaultEmployee = { name: "Kadeřník Honza", available: true };
      const savedEmp = await DatabaseConfig.saveEmployee(defaultEmployee); dbEmployees = savedEmp ? [savedEmp] : [defaultEmployee];
    }
    if (!dbSettings) {
      if (isAdmin) { const defaultSettings = { openTime: '09:00', closeTime: '17:00', vacationStart: '', vacationEnd: '' }; await DatabaseConfig.updateSettings(defaultSettings); }
      dbSettings = { open_time: '09:00', close_time: '17:00', vacation_start: null, vacation_end: null };
    }

    if (dbReservations) localStorage.setItem("reservations_data_" + DatabaseConfig.SALON_ID, JSON.stringify(dbReservations));
    if (dbServices && dbServices.length > 0) localStorage.setItem("services_data_" + DatabaseConfig.SALON_ID, JSON.stringify(dbServices));
    if (dbEmployees && dbEmployees.length > 0) localStorage.setItem("employees_data_" + DatabaseConfig.SALON_ID, JSON.stringify(dbEmployees));
    if (dbSettings) { localStorage.setItem("salon_settings_data_" + DatabaseConfig.SALON_ID, JSON.stringify({ openTime: dbSettings.open_time, closeTime: dbSettings.close_time, vacationStart: dbSettings.vacation_start, vacationEnd: dbSettings.vacation_end })); }
    
    if (typeof app !== 'undefined' && app.render) app.render();

    // --- ZAPNEME REALTIME AŽ TEĎ, POKUD JE ADMIN PŘIHLÁŠEN ---
    if (isAdmin) {
        DatabaseConfig.startRealtime();
    }
  });
}