# 🚀 Brzo Pokretanje - Radni Plan Aplikacija

## 📋 Pre nego što počnete

Uverite se da imate:
- **Node.js 18+** - [Download ovde](https://nodejs.org)
- Bilo koji terminal (Command Prompt, PowerShell, Git Bash)

## 🎯 Korak po korak

### 1. Download aplikacije
- Downloadujte ovaj folder na računar
- Raspakujte u željeni direktorij (npr. `C:\Projects\radni-plan-app`)

### 2. Otvorite terminal
```bash
# Windows (Command Prompt ili PowerShell)
cd C:\Projects\radni-plan-app

# macOS/Linux
cd ~/Projects/radni-plan-app
```

### 3. Instalirajte dependencije
```bash
npm install
```
⏱️ *Ovo može potrajati 1-2 minuta...*

### 4. Pokrenite aplikaciju
```bash
npm run dev
```

### 5. Otvorite u browseru
Idite na: **http://localhost:5173**

---

## ✅ Ako sve radi kako treba...

Trebali biste videti:
- ✅ Lumino gradijent u header-u
- ✅ 3 test radnika u desnom sidebaru
- ✅ Kalendar nedeljni prikaz
- ✅ Dugmići za dodavanje radnika
- ✅ Export opcije

## 🐛 Ako nešto ne radi...

### Problem: "npm not found"
**Rešenje:** Instalirajte Node.js sa [nodejs.org](https://nodejs.org)

### Problem: Port 5173 je zauzet
**Rešenje:** Zatvorite druge Vite aplikacije ili koristite:
```bash
npm run dev -- --port 3000
```

### Problem: Dependencije se ne instaliraju
**Rešenje:** Očistite cache:
```bash
npm cache clean --force
npm install
```

## 🎮 Testiranje funkcionalnosti

1. **Dodajte radnika** - Klik na "Dodaj radnika"
2. **Promenite status** - Klik na dropdown za dan
3. **Time picker** - Samo za "Radni dan" status
4. **Mesečni prikaz** - Switch u levom sidebaru
5. **Export** - Klik na "Export mesečni pregled"

---

**🎉 Uživajte u korišćenju Radni Plan aplikacije!**