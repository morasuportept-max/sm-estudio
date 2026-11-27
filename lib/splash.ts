/**
 * Runs inline before first paint (see app/layout.tsx). Marks html[data-splash]
 * once per browser session, and never when the visitor prefers reduced motion,
 * so the splash in components/site/Splash.tsx never flashes for anyone else.
 */
export const SPLASH_SCRIPT = `try{if(!sessionStorage.getItem("studio-splash")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.dataset.splash="";sessionStorage.setItem("studio-splash","1")}}catch(e){}`;
