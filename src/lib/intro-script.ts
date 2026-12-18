/** Runs before first paint: the home page opens with the kolam, unless motion is reduced. If anything fails, the curtain leaves by itself. */
export const introScript = `try{var d=document.documentElement;if(location.pathname==="/"&&!matchMedia("(prefers-reduced-motion: reduce)").matches){d.dataset.intro="play";setTimeout(function(){delete d.dataset.intro},14000)}}catch(e){}`;
