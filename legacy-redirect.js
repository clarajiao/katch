// Runs before the application/catalog loads. Keep the destination aligned with site-config.js.
(() => {
 const from=new URL(location.href);
 const legacyHosts=['katch.claudiastuart.chatgpt.site','on-repeat-kpop.claudiastuart.chatgpt.site'];
 // Explicitly visiting the old collection allows listeners to export browser-local saves.
 if(!legacyHosts.includes(from.hostname)||from.searchParams.get('stay')==='1')return;
 const to=new URL('https://clarajiao.github.io/katch/');
 to.search=from.search;
 to.hash=from.hash;
 location.replace(to.href);
})();
