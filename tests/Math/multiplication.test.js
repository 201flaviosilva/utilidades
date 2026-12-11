import { Maths } from "./src/main";
const { multiplication } = Maths;

describe("Maths/multiplication.js", () => {
	it("returns 1 when no number is given", () => {
		expect(multiplication()).toBe(1);
	});

	it("returns the number itself when only one is given", () => {
		expect(multiplication(7)).toBe(7);
	});

	it.each([
		[[1, 2], 2],
		[[-2, 3], -6],
		[[-2, -3], 6],
		[[1, 2, 3, 4, 5, 6, 7, 8, 9, 0], 0],
		[[-1, 2, 3, 4, 5, 6, 7, 8, -9], 362880],
	])("multiplication(...%j) returns %s", (numbers, expected) => {
		expect(multiplication(...numbers)).toBe(expected);
	});

	it("handles decimals (compared with a tolerance)", () => {
		expect(multiplication(1, 2, -5, 2.4, -6.5, 0.5)).toBeCloseTo(78, 10);
	});
});