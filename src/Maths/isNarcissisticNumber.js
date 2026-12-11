/**
 * Checks whether a number is narcissistic: equal to the sum of its digits, each raised to the power of the number of digits.
 *
 * For example, 153 has 3 digits and 1³ + 5³ + 3³ = 153.
 * Intended for non-negative integers; negative numbers return `false`.
 *
 * @see {@link https://en.wikipedia.org/wiki/Narcissistic_number}
 * @see {@link https://www.codewars.com/kata/56b22765e1007b79f2000079/}
 *
 * @example
 * isNarcissisticNumber(153); // true
 * isNarcissisticNumber(1); // true
 * isNarcissisticNumber(435); // false
 * isNarcissisticNumber(370); // true
 * isNarcissisticNumber(324); // false
 * isNarcissisticNumber(371); // true
 * isNarcissisticNumber(4328); // false
 * isNarcissisticNumber(407); // true
 * isNarcissisticNumber(3248); // false
 *
 * @param {number} n - The number to check.
 * @returns {boolean} `true` when the number is narcissistic.
 *
 * @function isNarcissisticNumber
 * @memberof Maths
 */
export function isNarcissisticNumber(n) {
	const stringN = String(n);
	let sum = 0;

	for (let i = 0; i < stringN.length; i++) {
		sum += Math.pow(stringN[i], stringN.length);
	}

	return sum === n;
}