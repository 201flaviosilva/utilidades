/**
 * Picks a random index, where each index has the probability given in `options`.
 *
 * The probabilities are expected to sum to 1. If they sum to less than 1 and the random
 * value falls above the total, no index is picked and `undefined` is returned.
 *
 * @example choiceTrend([0.25, 0.5, 0.25]); // 0, 1 or 2 (1 is picked half of the time)
 * @example choiceTrend([0.1, 0.9]); // 0 or 1 (1 is picked 90% of the time)
 * @example choiceTrend([0, 1]); // 1
 * @example choiceTrend([0.2, 0.2]); // 0, 1 or undefined (60% of the time)
 *
 * @param {number[]} [options=[0.25, 0.5, 0.25]] - The probability (0 to 1) of each index.
 * @returns {number|undefined} The selected index, or `undefined` if the probabilities sum to less than the random value.
 */
export function choiceTrend(options = [0.25, 0.5, 0.25]) {
	let sum = 0
	const random = Math.random();

	for (let i = 0; i < options.length; i++) {
		sum += options[i];
		if (random <= sum) {
			return i;
		}
	}
}