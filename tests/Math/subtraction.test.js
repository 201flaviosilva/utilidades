import { Maths } from "./src/main";
const { subtraction } = Maths;

describe("Maths/subtraction.js", () => {
	it("returns 0 when no number is given", () => {
		expect(subtraction()).toBe(0);
	});

	it.each([1, -5, 0])("returns the number itself when only %s is given", (number) => {
		expect(subtraction(number)).toBe(number);
	});

	it.each([
		[[1, 2], -1],
		[[1, 2, 3, 4, 5, 6, 7, 8, 9, 0], -43],
		[[-1, 2, 3, 4, 5, 6, 7, 8, -9], -27],
	])("subtraction(...%j) returns %s", (numbers, expected) => {
		expect(subtraction(...numbers)).toBe(expected);
	});

	it("subtracts from left to right", () => {
		// (10 - 3) - 2 = 5, while 10 - (3 - 2) would be 9
		expect(subtraction(10, 3, 2)).toBe(5);
	});

	it("handles decimals (compared with a tolerance)", () => {
		expect(subtraction(1, 2, -5, 2.4, -6.5, 0.5)).toBeCloseTo(7.6, 10);
	});

	it.each([
		[[1, "2"], 1],
		[[1, 2, "a"], 2],
		[[1, 2, null], 2],
	])("throws an Error naming the position of the non-number: subtraction(...%j)", (numbers, position) => {
		expect(() => subtraction(...numbers)).toThrow(Error);
		expect(() => subtraction(...numbers)).toThrow(`The element at position ${position} is not a number`);
	});
});