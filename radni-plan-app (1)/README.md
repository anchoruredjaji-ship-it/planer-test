# 📅 Radni Plan - Lumino

Moderna aplikacija za planiranje radnog vremena sa Lumino brand dizajnom (ljubičasto-tirkizni gradijenti).

![Radni Plan App](https://img.shields.io/badge/Status-Complete-brightgreen)
![React](https://img.shields.io/badge/React-18.2.0-blue)
![Vite](https://img.shields.io/badge/Vite-4.4.5-purple)
![Tailwind](https://img.shields.io/badge/TailwindCSS-3.3.0-cyan)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow)

## ✨ Funkcionalnosti

- 📊 **Nedeljni i mesečni prikaz** - Prebacivanje između detaljnog nedeljnog i šireg mesečnog prikaza
- 👥 **Upravljanje radnicima** - Dodavanje, uređivanje i brisanje radnika
- 🕐 **Praćenje radnog vremena** - Time picker za početak i kraj radnog dana
- 📈 **Automatsko praćenje** - Odmor (21 dan), bolovanje, slobodni dani (5 dana)
- 📑 **Export funkcionalnost** - PDF i CSV izvoz mesečnih pregleda
- 📱 **Responsive dizajn** - Optimizovano za desktop i mobilne uređaje
- 🎨 **Lumino brand stil** - Ljubičasto-tirkizni gradijenti, zaobljeni uglovi, meke senke
- 🌐 **PWA ready** - Instalabilno na mobilnim uređajima

## 🚀 Lokalno pokretanje

### Preduslov
- **Node.js 18+** ([download](https://nodejs.org))
- **npm** (dolazi sa Node.js)

### Brza instalacija

```bash
# 1. Downlodujte folder sa GitHuba
# 2. Raspakujte u željeni direktorij
# 3. Otvorite terminal u root direktoriju aplikacije

# Instaliraj dependencije
npm install

# Pokreni development server
npm run dev

# Aplikacija će biti dostupna na http://localhost:5173
```

### Alternative - Git clone
```bash
git clone https://github.com/YOUR_USERNAME/radni-plan-app.git
cd radni-plan-app
npm install
npm run dev
```

### Build za produkciju

```bash
# Kreiraj production build
npm run build

# Preview production build-a
npm run preview
```

## 📁 Struktura projekta

```
src/
├── App.jsx                 # Main aplikacija
├── main.jsx               # Entry point
├── index.css              # Globalni stilovi
├── components/
│   ├── ui/               # UI komponente
│   ├── LeftSidebar.jsx   # Levi sidebar
│   ├── RightSidebar.jsx  # Desni sidebar
│   ├── WeeklyView.jsx    # Nedeljni prikaz
│   ├── MonthlyView.jsx   # Mesečni prikaz (TODO)
│   ├── WorkerModal.jsx   # Modal za radnike (TODO)
│   ├── AddWorkerForm.jsx # Forma za nove radnike (TODO)
│   └── ExportDialog.jsx  # Export dialog (TODO)
├── utils/
│   ├── dateUtils.js      # Date utilities
│   └── exportUtils.js    # Export functions
└── lib/
    └── utils.js          # Helper functions
```

## 🎨 Statusi radnika

- 🟢 **Radni dan** - Standardni radni dan sa time picker-ima (07:00-15:00 default)
- 🟡 **Odmor** - Računa se protiv 21 dana godišnje
- 🔴 **Bolovanje** - Praćeno automatski
- ⚪ **Neradan dan** - Ne utiče na statistike (praznici, vikendi)
- 🔵 **Slobodan dan** - Računa se protiv kvote od 5 dana

## 🔧 Tehnologije

- **React 18** - UI framework
- **Vite** - Build tool i dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Headless UI primitives
- **Lucide React** - Beautiful icons
- **jsPDF** - PDF export funkcionalnost
- **React Hook Form** - Form state management

## 📱 PWA Support

Aplikacija podržava instalaciju kao PWA (Progressive Web App):

1. Otvori u Chrome/Edge/Safari
2. Kliknuti "Install" u address bar-u ili browser menu
3. Koristi kao native aplikaciju na desktop-u ili mobile-u

## 🌐 Deployment opcije

### Netlify (najjednostavnije)
1. Forkuj repo
2. Connektuj sa Netlify
3. Auto-deploy na svaki push

### Vercel
```bash
npm install -g vercel
vercel --prod
```

### GitHub Pages
```bash
npm run build
# Upload 'dist' folder
```

## 🎯 Planirane funkcionalnosti

- [ ] MonthlyView komponenta
- [ ] WorkerModal za detaljan pregled radnika
- [ ] AddWorkerForm za dodavanje novih radnika
- [ ] ExportDialog za PDF/CSV export
- [ ] Dark mode tema
- [ ] Offline funkcionalnost
- [ ] Notifikacije za radnike
- [ ] API integracija sa backend servisom
- [ ] Multi-company support

## 🤝 Kako doprineti

1. Fork repository
2. Kreiraj feature branch (`git checkout -b feature/nova-funkcionalnost`)
3. Commit izmene (`git commit -am 'Dodaj novu funkcionalnost'`)
4. Push u branch (`git push origin feature/nova-funkcionalnost`)
5. Kreiraj Pull Request

## 📄 Licenca

MIT License - slobodno koristite u komercijalne svrhe.

## 📞 Podrška

- 🐛 Bugs: [GitHub Issues](https://github.com/YOUR_USERNAME/radni-plan-app/issues)
- 💡 Feature requests: [GitHub Discussions](https://github.com/YOUR_USERNAME/radni-plan-app/discussions)
- 📧 Email: support@lumino.com

---

Napravljeno sa ❤️ od strane Lumino Team