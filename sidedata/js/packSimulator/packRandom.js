let chancelist = [];

/**
 * function for retrieving an list, which has the keys(rewardchance and rewardid) and a value taken from two different arrays which have the same length
 * @param {*} rewardchancearray array with all reward-chances
 * @param {*} idofreward array with all reward id's
 * @returns a list with a int from rewardchancearray as rewardchance and int from idofreward as rewardid
 */
export function setchancelist(rewardchancearray, idofreward) {
  const result = [];
  if (!Array.isArray(rewardchancearray) || !Array.isArray(idofreward)) {
    return result;
  }
  const amount = Math.min(rewardchancearray.length, idofreward.length);
  for (let i = 0; i < amount; i++) {
    result.push({
      rewardchance: rewardchancearray[i],
      rewardid: idofreward[i],
    });
  }
  return result;
}

/**
 * function for retrieving a reward value from a chance array x number of times with a max chance range a base10 value
 * @param {*} count number of times a reward should be retrieved from the given chance array
 * @param {*} chances chance array with all chances and their corresponding rewards
 * @param {*} scalein10 number of 0 added to the calculation range(z.b.1=1-10,2=1-100,3=1-1000,4=1-10000,...)
 * @returns the results of the retrieved rewards as an array containing the reward id from chances array
 */
export function calculateChance(count, chances, scalein10) {
  const results = [];
  if (!Array.isArray(chances) || chances.length === 0) {
    return results;
  }
  const max = 10 ** scalein10;
  const sortedChances = [...chances].sort((a, b) => a.rewardchance - b.rewardchance);
  for (let i = 0; i < count; i++) {
    const roll = Math.floor(Math.random() * max);
    for (const chanceitem of sortedChances) {
      if (roll <= chanceitem.rewardchance) {
        results.push(chanceitem.rewardid);
        break;
      }
    }
  }
  return results;
}