export const SITE_URL='https://katchpop.github.io/';
export const SITE_LABEL=new URL(SITE_URL).host;
export function migratedURL(hash=''){const url=new URL(SITE_URL);url.hash=hash;return url.href;}
