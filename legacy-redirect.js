// Runs before the application/catalog loads. Keep the destination aligned with site-config.js.
(() => {
 const from=new URL(location.href);
 const oldSite=['katch.claudiastuart.chatgpt.site','on-repeat-kpop.claudiastuart.chatgpt.site'].includes(from.hostname);
 const oldProject=from.hostname==='clarajiao.github.io'&&['/katch','/katch/','/katch/index.html'].includes(from.pathname);
 // Explicitly visiting the old collection allows listeners to export browser-local saves.
 if((!oldSite&&!oldProject)||from.searchParams.get('stay')==='1')return;
 const to=new URL('https://katchpop.github.io/');
 to.search=from.search;
 to.hash=from.hash;
 location.replace(to.href);
})();
