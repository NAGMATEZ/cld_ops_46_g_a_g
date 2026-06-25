# Budget Manager PWA — Költségvetés-kezelő

Offline-first Progressive Web App személyes költségvetés-kezeléshez.  
Nincs backend, nincs regisztráció — minden adat a böngészőben (IndexedDB) tárolódik.

---

## Lokális tesztelés

A Service Worker **nem működik** `file://` protokollról. Használj helyi HTTP szervert:

```bash
# Python 3
python -m http.server 8080

# Python 2
python -SimpleHTTPServer 8080

# Node.js (npx)
npx serve .
```

Ezután nyisd meg: **http://localhost:8080**

> **Fontos:** HTTPS nélkül a Service Worker csak `localhost`-on regisztrálható.

---

## PWA telepítés mobilon

### Chrome (Android)

1. Nyisd meg az appot Chrome-ban: `http://<eszköz-ip>:8080`
2. Várj néhány másodpercet — megjelenik a „Telepítsd az appot" sáv
3. Koppints a **Telepítés** gombra
4. Alternatíva: Chrome menü (⋮) → **Hozzáadás a kezdőképernyőhöz**
5. Az app standalone módban nyílik meg (nincs böngésző UI)

### Safari (iOS)

1. Nyisd meg az appot Safari-ban
2. Koppints a **Megosztás** ikonra (□↑)
3. Görgess le → **Hozzáadás a Főképernyőhöz**
4. Nevezd el → **Hozzáadás**
5. Az app teljes képernyőn nyílik meg a Főképernyőről

> **iOS megjegyzés:** A Safari nem támogatja a `beforeinstallprompt` eseményt, ezért az app banner jelzi a telepítés lehetőségét.

---

## OCR teszt

### Ajánlott képformátum
- **PNG** vagy **JPEG** (nem tömörített)
- **Minimális felbontás:** 300 DPI / 720px széles
- Legjobb: képernyőkép (screenshot) bank- vagy wallet-appból

### Tippek a jobb felismeréshez
- Használj jól megvilágított, éles képet
- Kerüld a ferde vagy homályos fotókat
- A szöveg legyen kontrasztos (sötét szöveg világos háttéren)
- Bank-appos screenshotok általában jól működnek

### Támogatott formátumok felismeréshez
- **HUF:** `1 234 567 Ft`, `1234 HUF`
- **EUR:** `€ 1.234,56`, `1234,56 €`
- **USD:** `$1,234.56`, `1234.56 $`
- **Dátum:** `2024-01-15`, `15.01.2024`, `2024/01/15`

> Az OCR eredmény mindig szerkeszthető — az app soha nem ment automatikusan.

---

## Fájlok

| Fájl | Leírás |
|------|--------|
| `index.html` | Teljes alkalmazás (HTML + CSS + JS) |
| `manifest.json` | PWA manifest |
| `service-worker.js` | Cache-first Service Worker |
| `icon-192.png` | App ikon (192×192) |
| `icon-512.png` | App ikon (512×512) |
| `README.md` | Ez a fájl |
