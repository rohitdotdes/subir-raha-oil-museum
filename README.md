# Subir Raha Oil Museum — website

Plain HTML, CSS and JavaScript. No build step, no installs.

## Run it in VS Code
1. Open this folder in VS Code (File → Open Folder).
2. Install the **Live Server** extension.
3. Right-click `index.html` → **Open with Live Server**.

## Folder tree
```
subir-raha-oil-museum/
├── index.html        Visit & demos (booking + QR entry pass)
├── exhibits.html     Exhibits & QR (sector filters, scan progress)
├── exhibit.html      In-gallery companion (?id=SROM-S1-002)
├── collection.html   Collection register (searchable)
├── passport.html     Quiz + explorer passport
├── css/style.css     All styles and colour tokens
├── js/
│   ├── data.js       Exhibits, slots, quiz — edit content here
│   ├── main.js       Header, footer, accessibility bar
│   └── pages.js      Behaviour for each page
└── images/           Put your pictures here (p1.jpg … p7.jpg)
```

## Images — drop these into `images/`
| File | Used for |
|------|----------|
| `p1.jpg` | Home hero (Patiala House at dusk) |
| `p2.jpg` | Heritage garden machinery (home, passport banner, Sucker Rod exhibit) |
| `p3.jpg` | Booking background + Seismic Prospecting exhibit |
| `p4.jpg` | Digboi Well #1 Diorama |
| `p5.jpg` | Foucault Pendulum (card + companion page) |
| `p6.jpg` | Crude oil samples (card + collection banner) |
| `p7.jpg` | Petroleum molecules & refining |

Use `.jpg`. Missing images are skipped and a green-grey placeholder shows instead.
To add an eighth image, save it as `p8.jpg` and set `img:"p8"` on an exhibit in `js/data.js`.

## QR plaques
Each exhibit page is `exhibit.html?id=SROM-S1-001` (change the ID). Point each QR code at that URL once the site is hosted. Opening the page marks the exhibit as scanned.

## Put it on GitHub
```
git init
git add .
git commit -m "Initial site"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/subir-raha-oil-museum.git
git push -u origin main
```
Then Settings → Pages → deploy from `main` to host it free.

## Notes
- Progress, quiz answers and bookings save in the browser (localStorage). There is no server, so bookings are a demo.
- EN / हिन्दी switches the audio guide voice only; page text is English.
