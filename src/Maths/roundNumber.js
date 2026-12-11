/**
 * Rounds a number to at most `maxOfDecimals` decimal places.
 *
 * Numbers that already have that many decimals or fewer are returned unchanged.
 *
 * @example roundNumber(10.5678); // 10.57
 * @example roundNumber(10.5678, 1); // 10.6
 * @example roundNumber(10.5678, 0); // 11
 * @example roundNumber(1.5); // 1.5
 * @example roundNumber(10); // 10
 *
 * @param {number} num - The number to round.
 * @param {number} [maxOfDecimals=2] - The maximum number of decimal places to keep.
 * @returns {number} The rounded number.
 *
 * @throws {TypeError} If `num` is not a number.
 * @throws {TypeError} If `maxOfDecimals` is not a number.
 * @throws {RangeError} If `maxOfDecimals` is lower than 0.
 *
 * @function roundNumber
 * @memberof Maths
 */
export function roundNumber(num, maxOfDecimals = 2) {
	if (typeof num !== "number") throw new TypeError("The `num` parameter must be a number");
	if (typeof maxOfDecimals !== "number") throw new TypeError("The `maxOfDecimals` parameter must be a number");
	if (maxOfDecimals < 0) throw new RangeError("The `maxOfDecimals` parameter must be greater than or equal to 0");

	const numberOfDecimals = num.toString().indexOf(".") + 1;
	if (numberOfDecimals > 0 && num.toString().substring(numberOfDecimals).length > maxOfDecimals)
		return parseFloat(num.toFixed(maxOfDecimals));
	else return num;
}