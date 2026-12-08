/** Light / dark theme. Stored choice wins; otherwise follow the operating system. */
export type Theme = "light" | "dark";
export const THEME_KEY = "rs-theme";

/** Runs in <head> before first paint so the page never flashes the wrong theme. */
export const THEME_BOOT_SCRIPT = `(function(){try{
var t=localStorage.getItem("${THEME_KEY}");
if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}
document.documentElement.setAttribute("data-theme",t);
}catch(e){document.documentElement.setAttribute("data-theme","light")}})();`;
