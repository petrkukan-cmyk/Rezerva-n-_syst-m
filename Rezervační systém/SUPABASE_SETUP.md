# ReservaCut - Instrukce pro Supabase

## Místní režim (výchozí)
Aplikace běží s `localStorage` - všechna data jsou uložena v prohlížeči.

**Jak aktivovat Supabase:**

### 1. Vytvoř si účet na Supabase
- Jdi na https://supabase.com
- Přihlásit se / Registrace
- Vytvoř nový projekt

### 2. Zkopíruj údaje z Supabase
- V Supabase jdi do Settings → API
- Zkopíruj:
  - **Project URL** (pro SUPABASE_URL)
  - **anon public key** (pro SUPABASE_KEY)

### 3. Vytvoř tabulky v Supabase
V SQL Editor spusť:

```sql
-- Tabulka pro rezervace
CREATE TABLE reservations (
  id BIGINT PRIMARY KEY,
  customerName VARCHAR NOT NULL,
  customerEmail VARCHAR NOT NULL,
  customerPhone VARCHAR NOT NULL,
  serviceId INT NOT NULL,
  employeeId INT,
  dateTime TIMESTAMP NOT NULL,
  notes TEXT,
  status VARCHAR DEFAULT 'confirmed',
  createdAt TIMESTAMP,
  FOREIGN KEY (serviceId) REFERENCES services(id)
);

-- Tabulka pro služby
CREATE TABLE services (
  id INT PRIMARY KEY,
  name VARCHAR NOT NULL,
  duration INT NOT NULL,
  price INT NOT NULL
);

-- Tabulka pro zaměstnance
CREATE TABLE employees (
  id INT PRIMARY KEY,
  name VARCHAR NOT NULL,
  specialization VARCHAR,
  available BOOLEAN DEFAULT true
);
```

### 4. Otevři `js/supabase-config.js` a uprav:

```javascript
static SUPABASE_URL = 'https://tvuj-projekt.supabase.co';  // Tvé URL
static SUPABASE_KEY = 'tvoj-api-key';  // Tvůj public key
static isUsingSupabase = true;  // ZAPNOUT!
```

### 5. Hotovo!
- Teď se všechna data automaticky posílají do Supabase
- localStorage zůstane jako backup
- Pokud Supabase selže, používá se localStorage

## Bezpečnost
- Vždy používej **anon public key** (ne secret key!)
- Zajisti Row Level Security (RLS) v Supabase
- Nikdy nepleť public key s secret key

## Tipy
- Při problémech se podívej do Developer Console (F12)
- Všechny API volání jsou logované
- Supabase má 500KB storage v free planu
