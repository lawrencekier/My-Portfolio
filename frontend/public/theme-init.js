// Runs before the first paint. Keep behavior aligned with the tested theme store.
(function () {
  var preference = 'system';
  try {
    var saved = localStorage.getItem('portfolio.theme');
    if (saved === 'light' || saved === 'dark' || saved === 'system') preference = saved;
  } catch {
    // The UI remains usable when browser storage is unavailable.
  }
  var dark = preference === 'dark' ||
    (preference === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
})();
