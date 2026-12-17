/* Applique le thème choisi avant le premier affichage, pour éviter un flash.
   Fichier externe (pas de script inline) afin de garder une CSP stricte. */
(function () {
  try {
    var raw = localStorage.getItem('tictactoe:v2') || localStorage.getItem('ticTactoe-storage')
    var state = raw && JSON.parse(raw).state
    var theme = state && ((state.settings && state.settings.theme) || state.theme)
    if (theme === 'light' || theme === 'dark') document.documentElement.setAttribute('data-theme', theme)
  } catch (e) {
    /* stockage indisponible : thème du système */
  }
})()
