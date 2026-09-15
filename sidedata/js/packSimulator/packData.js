//variable for packSimulator
export let rarityDict = {};
export let packcontent = [];

/**
 * function for clearing the current content of rarityDict(removing all cards to their rarity assignment)
 */
export function clearRarityDict() {
  rarityDict = {};
}

/**
 * function for setting the value of the variable rarityDict
 * @param {*} data value to apply to rarityDict
 */
export function setRarityDict(data) {
  rarityDict = data;
}

/**
 * function for retrieving the current value of rarityDict
 * @returns the current value of rarityDict
 */
export function getRarityDict() {
  return rarityDict;
}

/**
 * function for clearing the current content of the packcontent array
 */
export function clearPackContent() {
  packcontent = [];
}

/**
 * function for setting the value of the packcontent array
 * @param {*} content value to set packcontent to
 * @returns 
 */
export function setPackContent(content) {
  if (!Array.isArray(content)) {
    packcontent = [];
    return;
  }
  packcontent = [...content];
}

/**
 * function for removing the first element of the pack
 */
export function shiftPackContent() {
  if (packcontent.length > 0) {
    packcontent.shift();
  }
}

/**
 * function for retrieving the first element of the pack
 * @returns the first element of packcontent
 */
export function getFirstPackContent() {
  return packcontent[0];
}

/**
 * function for retrieving the length of the packconent array variable
 * @returns the length of packcontent
 */
export function getPackContentLength() {
  return packcontent.length;
}