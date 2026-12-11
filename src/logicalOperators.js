/**
 * Checks whether all the given values are truthy (logical AND).
 * Returns `true` when called with no values.
 *
 * @example
 * and(false, false, false); // false
 * and(true, false, true); // false
 * and(true, true, true); // true
 * and(1, "a", {}); // true
 *
 * @param {...*} args - The values to check.
 * @returns {boolean} `true` if every value is truthy.
 */
export function and(...args) {
	for (let i = 0; i < args.length; i++) {
		if (!args[i]) return false;
	}
	return true;
};

/**
 * Checks whether at least one of the given values is truthy (logical OR).
 * Returns `false` when called with no values.
 *
 * @example
 * or(false, false, false); // false
 * or(true, false, true); // true
 * or(false, true, false); // true
 * or(0, "", "a"); // true
 *
 * @param {...*} args - The values to check.
 * @returns {boolean} `true` if at least one value is truthy.
 */
export function or(...args) { return !!args.find(a => !!a) };

/**
 * Checks whether exactly one of the two values is truthy (logical XOR).
 *
 * @example
 * xor(false, false); // false
 * xor(true, false); // true
 * xor(false, true); // true
 * xor(true, true); // false
 *
 * @param {*} value1 - The first value.
 * @param {*} value2 - The second value.
 * @returns {boolean} `true` if one value is truthy and the other is falsy.
 */
export function xor(value1, value2) { return !!value1 !== !!value2 };