export const MOTION_KEY = "dmgolden-motion";

/** Runs before first paint, so a visitor who turned animation off never sees it start. */
export const motionScript = `try{if(localStorage.getItem("${MOTION_KEY}")==="off")document.documentElement.dataset.motion="off"}catch(e){}`;
