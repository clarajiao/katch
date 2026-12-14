export const SITE_URL='https://clarajiao.github.io/katch/';
export const SITE_LABEL='clarajiao.github.io/katch';
export function migratedURL(hash=''){const url=new URL(SITE_URL);url.hash=hash;return url.href;}
