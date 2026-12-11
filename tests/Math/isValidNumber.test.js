import { isValidNumber } from "./src/Maths/isValidNumber";

describe("Maths/isValidNumber.js", () => {
	it.each([42, 0, -1, 3.14, Infinity, -Infinity])("returns true for the number %s", (value) => {
		expect(isValidNumber(value)).toBe(true);
	});

	it.each([[NaN], [null], [undefined], ["42"], [""], [[]], [{}], [true], [1n]])("returns false for %s", (value) => {
		expect(isValidNumber(value)).toBe(false);
	});

	it("returns false when called without arguments", () => {
		expect(isValidNumber()).toBe(false);
	});
});