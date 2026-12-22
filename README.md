# 7 Sisters menu

Mobile menu page for https://7sisters.domsglobal.co. The printed QR code points there, so that address must never change.

- **Change the menu:** edit `public/menu.js`, run `node check.mjs`, then publish.
- **Change a photo:** replace the file in `public/img/` (WebP, transparent background, about 560px wide) and its small copy in `public/img/thumb/` (200px).
- **Christmas theme:** ends by itself after the `christmasUntil` date in `public/menu.js`. Change the date to end or extend it.
- **Preview:** `python3 -m http.server 4177 -d public`, then open http://localhost:4177
- **QR code:** `qr/7sisters-qr.svg` for print, `qr/7sisters-qr.png` for everything else. Print at least 3 cm wide and keep the white border.
