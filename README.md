# Ubytování Ratajová

Pro vývoj použijte Node.js 24 a příkazy `npm ci` a `npm run dev`.
Příkaz `npm run build` zkontroluje TypeScript a vloží hotový obsah stránky do HTML (pro vyhledávače a rychlé načtení), vytvoří obsah složky `dist` pro hosting a náhled `index.html` v kořeni projektu. Pro lokální náhled ponechte složku dist vedle index.html.

Texty jsou v src/main.tsx a src/photos.tsx. Údaje z inzerátu najdete podle komentářů OVĚŘIT.
Fotky jsou v public. Písmo Open Sans je z balíčku @fontsource-variable/open-sans, původní nepoužitá písma jsou v archiv/fonts. Skript fotky.sh obnovuje a zesvětluje WebP ze ZIPu s doostřenými fotkami a vyžaduje ImageMagick a unzip.

Formulář otevírá e-mailovou aplikaci. Pro přímé odeslání nahraďte v komponentě Inquiry funkci prepare požadavkem POST na server. Na serveru ověřte vstupy, omezte počet požadavků a odesílejte přes SMTP na pevně nastavenou adresu t-buh@seznam.cz. Přístupové údaje ponechte na serveru. Po úspěchu zobrazte potvrzení, při chybě zachovejte vyplněné hodnoty a nabídněte telefon.

Web na GitHub Pages aktualizuje příkaz `sh nasadit.sh`. Sestaví web a nahraje složku dist do větve gh-pages.
