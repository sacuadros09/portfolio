export const introStorageKey = "intro";

/** Runs before first paint, so a returning visitor never sees the entrance replay. */
export const introScript = `try{if(sessionStorage.getItem("${introStorageKey}"))document.documentElement.dataset.intro="seen"}catch(e){}`;
