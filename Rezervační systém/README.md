# 📅 ReservaCut - Rezervační Systém

Moderní a responzivní rezervační systém pro kadeřnictví, barberství a další služby s podporou light/dark modu.

## ✨ Vlastnosti

- ✂️ **Správa služeb** - Přidávej, upravuj a mož služby
- 👥 **Správa zaměstnanců** - Spravuj své zaměstnance a jejich dostupnost
- 📅 **Online rezervace** - Snadné rezervování služeb
- 🌙 **Light/Dark mode** - Přepínatelný vzhled aplikace
- 💾 **Místní ukládání** - Data se ukládají do prohlížeče (localStorage)
- 📱 **Responzivní design** - Funguje na všech zařízeních
- 🎨 **Moderní UI** - Krásné a intuitivní rozhraní
- 🔌 **Supabase připraveno** - Místo pro integraci s databází

## 🚀 Spuštění

1. **Otevři projekt** - Otevři soubor `index.html` v prohlížeči
2. **Bez instalace** - Aplikace nepotřebuje žádné instalace nebo buildery
3. **Vše funguje** - Všechno se chová správně a bez chyb ✓

## 📂 Struktura projektu

```
Rezervační systém/
├── index.html                 # Hlavní HTML soubor
├── css/
│   └── styles.css            # Všechny styly + light/dark mode
├── js/
│   ├── app.js               # Hlavní aplikační logika
│   ├── theme.js             # Správa light/dark modu
│   ├── supabase-config.js   # Supabase konfigurace
│   └── components/
│       ├── header.js        # Záhlaví aplikace
│       ├── navigation.js    # Hlavní navigace
│       ├── services.js      # Komponenty pro služby
│       ├── employees.js     # Komponenty pro zaměstnance
│       └── reservation-form.js  # Formulář pro rezervaci
├── README.md                 # Tato dokumentace
└── assets/                   # Složka pro budoucí obrázky a média
```

## 🎯 Funkce aplikace

### 📅 Stránka Rezervace
- Výběr služby ze seznamu
- Výběr zaměstnance
- Vybírání data a času
- Vyplnění kontaktních údajů
- Přidání poznámek

### 📋 Moje Rezervace
- Přehled všech tvých rezervací
- Status jednotlivých rezervací
- Možnost zrušit rezervaci

### ⚙️ Správa
- **Správa služeb**: Vytváření, úprava a mazání služeb
- **Správa zaměstnanců**: Přidávání zaměstnanců a jejich dostupnost
- **Statistika**: Přehled počtu rezervací, služeb a zaměstnanců

### 🌙 Light/Dark Mode
- Automatické zjišťování preference systému
- Tlačítko pro přepnutí v záhlaví
- Uložění preference v prohlížeči

## 🎨 Barvy

Aplikace automaticky přepíná barvy:

### Light Mode (světlý motiv)
- Bílý matný gradient pozadí
- Tmavý text
- Modré akcenty

### Dark Mode (tmavý motiv)
- Tmavé pozadí
- Světlý text
- Modré akcenty

## 💾 Ukládání dat

Aplikace aktuálně ukládá data do **localStorage** (paměť prohlížeče):
- Služby
- Zaměstnanci
- Rezervace

Tato data se zachovávají i po zavření prohlížeče.

## 🔌 Supabase Integrace

Aplikace je připravena na integraci s **Supabase** (cloudová databáze).

### Jak připojit Supabase:

1. **Registrace na Supabase**
   - Jdi na https://supabase.com
   - Vytvoř si nový projekt

2. **Získání údajů**
   - V nastavení projektu zkopíruj URL a API key
   - Otevři soubor `js/supabase-config.js`

3. **Vyplnění konfigurace**
   ```javascript
   static SUPABASE_URL = 'https://xxxxx.supabase.co';
   static SUPABASE_KEY = 'tvuj_api_key';
   ```

4. **Úprava `StorageManager` třídy**
   - Změní volání z `localStorage` na API volání do Supabase
   - Tím budou data uložena na serveru

## 📝 Administrace

### Přidání služby
1. Klikni na ⚙️ Správa
2. Klikni na "Správa služeb"
3. Klikni na "➕ Přidat novou službu"
4. Vyplň název, trvání a cenu
5. Potvrď

### Přidání zaměstnance
1. Klikni na ⚙️ Správa
2. Klikni na "Správa zaměstnanců"
3. Klikni na "➕ Přidat nového zaměstnance"
4. Vyplň jméno, specializaci a dostupnost
5. Potvrď

## 🎨 Přizpůsobení

### Změna barev
Otevři `css/styles.css` a urči barvy v `:root` selectoru:

```css
:root {
    --accent-color: #2196F3;      /* Hlavní barva */
    --success-color: #4CAF50;     /* Barva pro úspěch */
    --danger-color: #f44336;      /* Barva pro selhání */
}
```

### Změna textu
- Vyměr "ReservaCut" v `js/components/header.js`
- Vyměr popis v příslušných komponentách

### Přidání loga
- Ulož obrázek do složky `assets/`
- Přidej do `renderHeader()` funkce:
```html
<img src="assets/logo.png" alt="Logo" style="height: 40px;">
```

## 🛠️ Technologie

- **HTML5** - Struktura
- **CSS3** - Styling s CSS proměnnými
- **JavaScript (Vanilla)** - Bez externích frameworků
- **LocalStorage** - Ukládání dat
- **Responsive Design** - Mobilní první přístup

## 📱 Kompatibilita

- ✓ Chrome/Chromium
- ✓ Firefox
- ✓ Safari
- ✓ Edge
- ✓ Mobilní prohlížeče

## ⌨️ Klávesové zkratky

Prozatím bez speciálních zkratek. Plánuje se přidanie v budoucnu.

## 🐛 Řešení problémů

### Rezervace se neuloží
- Zkontroluj, zda jsou všechna povinná pole vyplněná
- Zkontroluj, zda máš zapnutý JavaScript
- Zkontroluj localStorage v developer tools (F12)

### Dark mode se neuloží
- Zkontroluj, zda máte zapnuty cookies/localStorage
- Vymaz cache a zkus znovu

### Nefunguje Supabase
- Zkontroluj, zda jsou správná URL a API key
- Zkontroluj konzoli v developer tools (F12)
- Zkontroluj internetové připojení

## 📞 Podpora

Pro problémy nebo nápady na vylepšení se prosím ozvi.

## 📄 Licence

Tento projekt je k dispozici pro osobní a komerční použití.

---

**Vytvořeno s ❤️ pro vaši krásu**

Poslední aktualizace: Duben 2024
