//first codeword
export const CreatorModeEncrypted = "e4VwIR0045OoQ5uKg6lZVvMcYb3VrqAR6EUogMSBBvzZTgIg3P0=";

//second codeword
export const CreatorCodeEncrypted2 = "ky/b4phOl3GsQqoMA/LToixnwu9xrnix9zyjtSEFoLrBCOX8";

//variable for storing the enabling of the creator mode during session
export let CreatorMode = JSON.parse(sessionStorage.getItem("CreatorMode")) || false;

/**
 * function for setting the creator mode session variable
 * @param {*} value boolean value to set the variable to
 */
export function setCreatorMode(value) {
  CreatorMode = Boolean(value);
  sessionStorage.setItem("CreatorMode", JSON.stringify(CreatorMode));
}

//variable for storing the current background image during browser session
export let imageBack = JSON.parse(sessionStorage.getItem("imageBack")) || "galaxy";

/**
 * function for setting the background image session variable
 * @param {*} value background name value to set the variable to
 */
export function setImageBack(value) {
  imageBack = value;
  sessionStorage.setItem("imageBack", JSON.stringify(value));
}

//variable for storing the current selected language during session
export let languagesave = JSON.parse(sessionStorage.getItem("selectedLang")) || "en";

/**
 * function for setting the current language during browser session
 * @param {*} value language value to set the variable to
 */
export function setLanguageSave(value) {
  languagesave = value;
  sessionStorage.setItem("selectedLang", JSON.stringify(value));
}