# 🏪 Kabayan Oriental Market — Website

**Filipino & Asian Grocery Store | Bradenton, FL**

A modern, professional, fully responsive React + Tailwind + Framer Motion website for Kabayan Oriental Market.

---

## 📁 Project Structure

```
kabayan/
├── index.html                  ← Entry HTML (SEO meta, schema markup, fonts)
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── src/
│   ├── main.jsx                ← React entry point
│   ├── App.jsx                 ← Router + layout
│   ├── index.css               ← Global styles, animations, utilities
│   ├── constants.js            ← All real store data (hours, products, reviews)
│   ├── components/
│   │   ├── Navbar.jsx          ← Sticky responsive nav with real logo
│   │   └── Footer.jsx          ← Full footer with links, hours, social
│   └── pages/
│       ├── HomePage.jsx        ← Hero, categories, bestsellers, reviews, CTA
│       ├── AboutPage.jsx       ← Story, mission, values, commitments
│       ├── ProductsPage.jsx    ← 28+ products, live search, category filter
│       ├── GalleryPage.jsx     ← Store gallery with logo feature
│       └── ContactPage.jsx     ← Form, map, hours, phone, social links
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** v18+ ([nodejs.org](https://nodejs.org))
- **npm** v9+ (bundled with Node)

### Installation

```bash
# 1. Navigate to the project folder
cd "C:\Users\Lenovo\OneDrive\Desktop\FestimCodes\Kabayan Oriental Market"

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Open **http://localhost:5173** in your browser.

### Build for Production

```bash
npm run build
```

Output goes to the `dist/` folder — ready to deploy.

---

## 🌐 Deployment

### Option A — Netlify (Free, Recommended)
1. Go to [netlify.com](https://netlify.com) → Sign up free
2. Drag & drop the `dist/` folder after running `npm run build`
3. Your site is live in seconds with a free `.netlify.app` URL

### Option B — Vercel (Free)
```bash
npm install -g vercel
vercel
```

### Option C — Netlify CLI
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

---

## 🏪 Real Store Data Used

| Field      | Value                                    |
|------------|------------------------------------------|
| Name       | Kabayan Oriental Market                  |
| Address    | 6513 14th St W #141, Bradenton FL 34207  |
| Phone      | +1 (727) 481-8655                        |
| Plaza      | Sarabay Plaza                            |
| Mon        | Closed                                   |
| Tue–Sat    | 9:30 AM – 7:30 PM                        |
| Sunday     | 11:00 AM – 6:00 PM                       |
| Facebook   | facebook.com/kabayanorientalmarket       |
| Coordinates| 27.4244773, -82.5744442                  |

---

## 🔑 Google Maps API Key

The contact page uses Google Maps Embed API. To get a real interactive map:

1. Go to [console.cloud.google.com](https://console.cloud.google.com)
2. Enable **Maps Embed API**
3. Create an API key
4. Replace the key in `src/pages/ContactPage.jsx`:
   ```
   key=YOUR_API_KEY_HERE
   ```

Without an API key, the map falls back to a standard embed that still works.

---

## ✨ Features

- ✅ **5 fully-designed pages**: Home, About, Products, Gallery, Contact
- ✅ **Real store logo** from official GrazeCart store
- ✅ **Real customer reviews** from Google & Yelp
- ✅ **Correct store hours** (Tue–Sat 9:30–7:30, Sun 11–6, Mon Closed)
- ✅ **Today's hours highlighted** on Contact page
- ✅ **28+ products** with live search + 9 category filters
- ✅ **Framer Motion animations** throughout
- ✅ **Fully responsive** — mobile, tablet, desktop
- ✅ **SEO optimized** — meta tags, Open Graph, Local Business schema
- ✅ **Contact form** with validation and success state
- ✅ **Google Maps embed** with directions button
- ✅ **Sticky navbar** with scroll behavior
- ✅ **Red + Gold + Dark** Filipino-inspired color palette

---

## 🎨 Tech Stack

| Tool             | Purpose                          |
|------------------|----------------------------------|
| React 18         | UI framework                     |
| Vite 5           | Build tool / dev server          |
| Tailwind CSS 3   | Utility-first styling            |
| Framer Motion 11 | Animations & transitions         |
| Google Fonts     | Playfair Display + Montserrat    |

---

## 📞 Store Contact

- **Phone**: +1 (727) 481-8655
- **Address**: 6513 14th St W #141, Bradenton, FL 34207
- **Facebook**: [facebook.com/kabayanorientalmarket](https://www.facebook.com/kabayanorientalmarket/)

---

*Built with ❤️ for the Filipino community in Bradenton, Florida. Mabuhay! 🇵🇭*
