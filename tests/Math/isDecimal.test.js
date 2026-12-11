import { Maths } from "./src/main";
const { isDecimal } = Maths;

describe("Maths/isDecimal.js", () => {
	it.each([1.5, -2.5, -0.1, 0.0000001, Number.EPSILON])("returns true for %s", (number) => {
		expect(isDecimal(number)).toBe(true);
	});

	it.each([1, 0, -0, -2, 2.0, 1e21, Number.MAX_SAFE_INTEGER])("returns false for %s", (number) => {
		expect(isDecimal(number)).toBe(false);
	});

	it.each([["abc"], [NaN], [Infinity], [-Infinity], [null], [undefined], ["1.5"], [[]]])("throws an Error for %j", (input) => {
		expect(() => isDecimal(input)).toThrow(Error);
		expect(() => isDecimal(input)).toThrow("Input must be a finite number");
	});
});