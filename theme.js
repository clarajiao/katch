// A small blocking head script applies the preference before the first paint.
// It stays independent of the catalog so slow song loading cannot flash a theme.
(() => {
 const key = 'katch-theme';
 // Previous “system” preferences now use the site's dark default.
 const normalize = value => value === 'light' ? 'light' : 'dark';
 let preference = 'dark';
 try { preference = normalize(localStorage.getItem(key)); } catch { /* Storage is optional. */ }
 let button;
 function apply() {
  const theme = preference;
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = theme === 'dark' ? '#191b19' : '#efeee7';
  if (button) {
   const label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
   button.setAttribute('aria-label', label);
   button.setAttribute('title', label);
  }
 }
 apply();
 window.addEventListener('storage', event => {
  if (event.key !== key && event.key !== null) return;
  preference = normalize(event.newValue);
  apply();
 });
 document.addEventListener('DOMContentLoaded', () => {
  button = document.querySelector('#theme-toggle');
  if (!button) return;
  apply();
  button.addEventListener('click', () => {
   preference = preference === 'dark' ? 'light' : 'dark';
   try { localStorage.setItem(key, preference); } catch { /* Keep the choice for this visit. */ }
   apply();
  });
 });
})();
