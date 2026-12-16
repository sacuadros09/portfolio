import { localeCookie, locales } from "@/i18n/config";

/** Marks the links of the language switch, for the script below. */
export const languageAttribute = "data-language";

// The cookie string with the chosen language left as a variable of the script.
const cookie = localeCookie(locales[0]).replace(`=${locales[0]};`, '="+l+";');
const prefix = `^\\/(${locales.join("|")})(?=\\/|$)`;

/**
 * Makes the language links keep the current page and section, and remember the choice,
 * from the first paint. It listens on the document, so a click made before React is
 * active (slow network, busy main thread) behaves like one made after. Capture phase, so
 * it runs before any other handler; React's own handler repeats the same work, which is
 * harmless.
 */
export const languageScript =
  `document.addEventListener("click",function(e){var a=e.target&&e.target.closest&&e.target.closest("a[${languageAttribute}]");` +
  `if(!a)return;var l=a.getAttribute("${languageAttribute}");` +
  `try{document.cookie="${cookie}";var p=location.pathname.replace(/${prefix}/,"");` +
  `a.href="/"+l+(p==="/"?"":p)+location.hash}catch(x){}},true);`;
