/**
 * Runs before the page is drawn, on every page. Motion is on, unless the device asks for less ("soft").
 * A choice made with the button on the page comes first. public/map, cards and puzzle hold the same line.
 */
export const MOTION = `(function(){var m;try{m=localStorage.getItem("tingle-motion")}catch(e){}document.documentElement.dataset.motion=m||(matchMedia("(prefers-reduced-motion: reduce)").matches?"soft":"on")})()`;
