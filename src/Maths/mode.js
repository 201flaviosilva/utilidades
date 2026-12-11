/**
 * Returns the most repeated of the given elements (the mode).
 *
 * On a tie, the element that first reached the highest count wins. Elements are compared
 * by identity (`1` and `"1"` are different elements). Returns `undefined` when nothing is given.
 *
 * @example
 * mode(1, 2, 2, 3, 4); // 2
 * mode(1, 2, 2, 1); // 2
 * mode("apple", "banana", "banana", "cherry"); // "banana"
 * mode(...[1, 2, 2]); // 2
 * mode(); // undefined
 *
 * @param {...*} args - The elements to get the mode of.
 * @returns {*} The most repeated element, or `undefined` when no element is given.
 *
 * @function mode
 * @memberof Maths
 */
export function mode(...args) {
	if (args.length === 1) return args[0];

	const counts = new Map();
	let max = args[0];
	let count = 0;

	for (const el of args) {
		const current = (counts.get(el) || 0) + 1;
		counts.set(el, current);

		if (count < current) {
			max = el;
			count = current;
		}
	}

	return max;
}