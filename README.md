# CrossFit Harju – verkkosivuston prototyyppi

Klikattava prototyyppi CrossFit Harjun uudesta verkkosivustosta pitchiä varten.

- Avaa `index.html` (tai käytä GitHub Pagesia: Settings → Pages → Deploy from branch → `main` / root).
- Sivu on staattinen, ja kaikki polut ovat suhteellisia. Kansion voi siirtää sellaisenaan Netlifyyn, Verceliin tai mille tahansa staattiselle hostille.
- Paikallisesti: `python3 -m http.server` ja avaa http://localhost:8000. Pelkkä file:// voi estää skriptit.

## Huom
- Aikataulu, lainaukset ja osa teksteistä ovat esimerkkisisältöä.
- Kuvapaikat ("Kuvavinkki") korvataan oikeilla kuvilla.
- `support.js` ja `vendor/` ovat mockup-työkalun ajonaikaista koodia. Varsinainen tuotantosivusto rakennetaan pitchin jälkeen (esim. Astro + Netlify/Vercel).
- `noindex` on päällä, jotta prototyyppi ei näy hakukoneissa.
