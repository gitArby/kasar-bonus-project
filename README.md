# 💰 Kasař – Tvoje chytrá finanční aplikace

> Prémiová webová appka pro správu osobních financí s AI asistentem, pokročilými animacemi a bank-grade zabezpečením.

---

## ✨ Funkce

### 📊 Přehled a transakce
- **Dashboard** s animovanými kartami – přehled zůstatku, příjmů, výdajů a úspor
- **Transakce** – přidávání, editace a mazání příjmů i výdajů s kategoriemi
- **Grafy** – koláčový a sloupcový graf rozložení výdajů
- **Filtry** a vyhledávání v historii transakcí

### 🎯 Rozpočty a cíle
- **Limity na kategorie** – nastav měsíční strop výdajů a sleduj, jak ho plníš
- **Spořicí cíle** – vizuální progress bary s možností průběžného doplňování

### 🔄 Správce předplatných
- **Automatické platby** – definuj předplatná (Netflix, nájem, telefon…) s frekvencí
- **Chytrý engine** – aplikace sama zaúčtuje platbu ve správný den při spuštění
- **Měsíční zatížení** – přehled kolik tě stojí předplatná přepočteno měsíčně

### 🤖 Kasař Bot (AI Asistent)
Plovoucí chatovací okénko s vestavěným NLP enginem. Podporuje přirozený jazyk **bez diakritiky**:

| Příkaz | Výsledek |
|--------|----------|
| `pomoc` | Zobrazí seznam všech příkazů |
| `jaký mám zůstatek` | Výpočet aktuálního zůstatku |
| `kolik jsem utratil` | Celkové výdaje |
| `kolik jsem vydělal` | Celkové příjmy |
| `největší útrata` | Nejdražší transakce |
| `top 3 výdaje` | Žebříček 3 největších útrát |
| `kolik jsem utratil v lednu` | Výdaje za konkrétní měsíc |
| `kolik za jídlo` | Výdaje dle kategorie |
| `poslední transakce` | Zobrazí naposledy přidaný záznam |
| `zruš poslední transakci` | Undo poslední transakce |
| `přidej výdaj kafe 50` | Přidá transakci přímo z chatu |
| `přidej příjem výplata 25000` | Přidá příjem přímo z chatu |
| `přepni motiv` | Přepne světlý / tmavý režim |

### 🎇 Kasař Wrapped
- **Story prezentace** ve stylu Spotify Wrapped / Instagram Stories
- Fullscreen animované snímky s analýzou celkové finanční situace
- Automatický přechod nebo ovládání kliknutím

### 🔐 Zabezpečení – PIN kód
- Volitelný **4místný PIN** chránící přístup do aplikace
- Vizuální *shake* efekt při chybném zadání
- Uloženo bezpečně v localStorage (nikdy neopouští zařízení)

### 📄 Export a tisk
- **Tiskový výkaz (PDF)** – čistý report s financemi optimalizovaný pro tisk
- Automatické skrytí navigace a ovládacích prvků při tisku

### 🌍 Vícejazyčnost a motivy
- Přepínač **CZ / EN** jazykové mutace
- **Tmavý a světlý motiv** s plynulým přechodem
- Vlastní stylovaný scrollbar

---

## 🛠️ Technologie

| Vrstva | Technologie |
|--------|-------------|
| Struktura | HTML5 + sémantické elementy |
| Styly | Vanilla CSS + CSS proměnné + animace |
| Logika | Vanilla JavaScript (ES2022+) |
| Data | `localStorage` (offline, bez serveru) |
| Ikony | Font Awesome 6 |
| Fonty | Google Fonts – Inter |
| Grafy | Vlastní Canvas API implementace |

> ⚡ **Žádné frameworky, žádné závislosti, žádný server.** Funguje 100% offline.

---

## 🚀 Live Demo

👉 **[kasař.app – spustit online]([https://gitArby.github.io/kasar](https://gitarby.github.io/kasar-bonus-project/))**

---

## 📁 Struktura projektu

```
Kasař/
├── index.html      # Kompletní HTML struktura, stránky, modály, overlay
├── style.css       # Design systém, komponenty, animace, media queries
├── app.js          # Veškerá logika – auth, CRUD, grafy, AI bot, PIN, Wrapped
└── README.md       # Tato dokumentace
```

---

## 🗃️ Datový model (localStorage)

Každý uživatel má vlastní namespace `ksr_<username>`:

```json
{
  "transactions": [ { "id", "type", "description", "amount", "category", "date", "note" } ],
  "budgets":      [ { "id", "category", "amount", "month" } ],
  "goals":        [ { "id", "name", "target", "current", "icon", "color" } ],
  "subscriptions":[ { "id", "name", "amount", "category", "frequency", "nextDate" } ],
  "categories":   [ { "id", "name", "nameEn", "icon", "color", "type" } ],
  "settings":     { "currency", "name", "appPin" }
}
```

Globální klíče: `ksr_users`, `ksr_theme`, `ksr_lang`

---

## 🔒 Bezpečnost a soukromí

- Veškerá data jsou uložena **výhradně na zařízení uživatele** v `localStorage`
- Data **nikdy neopouštějí prohlížeč** – žádný server, žádné API volání
- PIN kód je uložen jako plaintext v uživatelských datech (vhodné pro lokální použití)

---

## 🙏 Credits

Vytvořeno jako prémiový frontend projekt demonstrující možnosti moderního Vanilla JS bez frameworků.

- Ikony: [Font Awesome](https://fontawesome.com/)
- Písmo: [Google Fonts – Inter](https://fonts.google.com/specimen/Inter)
