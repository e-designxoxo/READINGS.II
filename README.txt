Fiche de lectures — décembre 2026

Fichiers : index.html, styles.css, app.js, manifest.webmanifest, sw.js, icons/

Utilisation simple
  Double-cliquez sur index.html. La page fonctionne, mais l’installation
  comme application et le mode hors ligne exigent un serveur (http).

Installer comme application de bureau (Chrome ou Edge)
  1. Dans ce dossier : python3 -m http.server 8080
  2. Ouvrez http://localhost:8080 dans Chrome ou Edge.
  3. Cliquez sur l’icône « Installer » dans la barre d’adresse
     (ou menu > Installer l’application).
  La progression est enregistrée dans le navigateur (localStorage) ;
  elle est liée à l’adresse utilisée : gardez toujours le même port.

Polices : Fraunces et Instrument Sans viennent de Google Fonts ; sans connexion,
la page utilise des polices de secours.
Les liens du classeur peuvent changer ; vérifiez la disponibilité.
