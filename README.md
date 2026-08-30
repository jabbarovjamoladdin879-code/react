# SentinelSec — landing page

Pentest jamoalari uchun mo'ljallangan "hujum sirtini boshqarish" platformasining
landing sahifasi maketi. React 19 + Vite, tashqi UI kutubxonalarsiz, sof CSS.

## Ishga tushirish

```bash
npm install
npm run dev
```

## Skriptlar

| Buyruq | Vazifasi |
| --- | --- |
| `npm run dev` | Dev server (HMR bilan) |
| `npm run build` | Production build → `dist/` |
| `npm run preview` | Build natijasini lokal ko'rish |
| `npm run lint` | Oxlint tekshiruvi |

## Tuzilma

```
src/
  App.jsx              sahifa tartibi
  App.css              barcha bo'lim uslublari
  index.css            dizayn tokenlari (ranglar, shrift, radius)
  components/
    Navbar.jsx         sticky menyu, mobil burger
    Hero.jsx           sarlavha + jonli skanerlash paneli
    Logos.jsx          mijozlar qatori
    Features.jsx       6 ta imkoniyat kartasi
    Workflow.jsx       4 qadamli interaktiv terminal
    Stats.jsx          raqamlar bloki
    Pricing.jsx        oylik/yillik tariflar
    Testimonials.jsx   mijoz fikrlari
    Faq.jsx            accordion savollar
    Cta.jsx            email formasi
    Footer.jsx         footer
```

Ranglar va o'lchamlar `src/index.css` dagi CSS o'zgaruvchilaridan boshqariladi —
brendni almashtirish uchun shu fayldagi qiymatlarni o'zgartirish yetarli.
