import { Maths } from "./src/main";
const { isMultipleOf } = Maths;

describe("Maths/isMultipleOf.js", () => {
	it.each([
		[1, 2, false],
		[1, 1, true],
		[10, 2, true],
		[0, 2, true],
		[7, 21, false],
		[100, 21, false],
		[15, 5, true],
		[14, 5, false],
		[16, 5, false],
		[-10, 5, true],
		[10, -5, true],
		[-7, 2, false],
		[1.5, 0.5, true],
	])("isMultipleOf(%s, %s) returns %s", (dividend, divisor, expected) => {
		expect(isMultipleOf(dividend, divisor)).toBe(expected);
	});

	it.each([
		[0, 0],
		[5, 0],
	])("returns false when the divisor is 0: isMultipleOf(%s, %s)", (dividend, divisor) => {
		expect(isMultipleOf(dividend, divisor)).toBe(false);
	});
});