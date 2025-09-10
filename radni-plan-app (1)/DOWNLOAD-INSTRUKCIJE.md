# 📦 Download i Instalacija - Radni Plan App

## 🎯 Šta downloadujete

Kompletnu **JavaScript React aplikaciju** za planiranje radnog vremena sa:

### ✅ Kompletna funkcionalnost:
- 📊 Nedeljni i mesečni prikaz planera
- 👥 Upravljanje radnicima (dodavanje, uklanjanje, uređivanje)
- 🕐 Time picker za radno vreme
- 📈 Automatsko praćenje odmora, bolovanja, slobodnih dana
- 📑 PDF i CSV export
- 📱 Responsive dizajn (desktop + mobile)
- 🎨 Lumino brand stil (ljubičasto-tirkizni gradijent)

### 📁 Struktura foldera:
```
radni-plan-app/
├── src/
│   ├── App.jsx                    # Glavna aplikacija
│   ├── components/                # React komponente
│   │   ├── LeftSidebar.jsx       # Levi sidebar
│   │   ├── RightSidebar.jsx      # Desni sidebar  
│   │   ├── WeeklyView.jsx        # Nedeljni prikaz
│   │   ├── MonthlyView.jsx       # Mesečni prikaz
│   │   ├── WorkerModal.jsx       # Modal za radnike
│   │   ├── AddWorkerForm.jsx     # Forma za dodavanje
│   │   ├── ExportDialog.jsx      # Export dialog
│   │   └── ui/                   # UI komponente
│   ├── utils/                    # Helper funkcije
│   └── index.css                 # Stilovi
├── package.json                  # Dependencies
├── vite.config.js               # Vite konfiguracija
├── tailwind.config.js           # Tailwind konfiguracija
└── README.md                    # Dokumentacija
```

---

## 🚀 KORAK 1: Download

### Opcija A: GitHub Download
1. Idite na GitHub repository
2. Kliknite **Code** → **Download ZIP**
3. Raspakujte u željeni folder

### Opcija B: Git Clone
```bash
git clone https://github.com/YOUR_USERNAME/radni-plan-app.git
cd radni-plan-app
```

---

## 🔧 KORAK 2: Instalacija

### Potrebno:
- **Node.js 18+** - [Download](https://nodejs.org)

### Komande:
```bash
# 1. Otvorite terminal u root folderu aplikacije
cd radni-plan-app

# 2. Instalirajte dependencije (1-2 minuta)
npm install

# 3. Pokrenite development server
npm run dev

# 4. Otvorite u browseru: http://localhost:5173
```

---

## 🎮 KORAK 3: Testiranje

### Test scenario:
1. ✅ **Dodaj radnika** - Klik "Dodaj radnika", unesi ime
2. ✅ **Promeni status** - Klik dropdown za dan, izaberi "Odmor"
3. ✅ **Time picker** - Za "Radni dan" menjaj vreme
4. ✅ **Mesečni prikaz** - Switch u levom sidebaru
5. ✅ **Export** - Klik "Export mesečni pregled"

---

## 📋 Što vam daje aplikacija

### 🎨 Brand dizajn:
- Lumino ljubičasto-tirkizni gradijenti
- Zaobljeni uglovi i meke senke
- Čist beli background

### 📊 Statusi radnika:
- 🟢 **Radni dan** (sa time picker 07:00-15:00)
- 🟡 **Odmor** (računa se protiv 21 dana godišnje)
- 🔴 **Bolovanje** (prati se automatski)
- ⚪ **Neradan dan** (ne utiče na statistike)
- 🔵 **Slobodan dan** (računa se protiv 5 dana)

### 📱 Responsive:
- Desktop: Grid layout sa sidebar-ima
- Mobile: Stack layout optimizovan za touch

---

## 🐛 Troubleshooting

### "npm not found"
```bash
# Instalirajte Node.js sa nodejs.org
```

### Port 5173 zauzet
```bash
npm run dev -- --port 3000
```

### Dependencije ne rade
```bash
npm cache clean --force
rm -rf node_modules
npm install
```

---

## 🚀 Production Build

```bash
# Kreiraj production verziju
npm run build

# Testiraj production build
npm run preview
```

---

## 📞 Podrška

- 🐛 **Problemi**: Kreirajte issue na GitHub-u
- 💡 **Predlozi**: Pull request ili discussion
- 📧 **Email**: support@lumino.com

---

**🎉 Srećno korišćenje Radni Plan aplikacije!**

*Napravljeno sa ❤️ za Lumino tim*