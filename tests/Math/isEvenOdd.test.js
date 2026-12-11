import { Maths } from "./src/main";
const { isEven, isOdd } = Maths;

describe("Maths/isEvenOdd.js", () => {
	describe("isEven", () => {
		it.each([0, -0, 2, -2, -4, 100, 2 ** 52])("returns true for the even number %s", (n) => {
			expect(isEven(n)).toBe(true);
		});

		it.each([1, -1, -3, 99])("returns false for the odd number %s", (n) => {
			expect(isEven(n)).toBe(false);
		});

		it.each([2.5, 0.5, -1.5, NaN, Infinity, -Infinity])("returns false for the non-integer %s", (n) => {
			expect(isEven(n)).toBe(false);
		});
	});

	describe("isOdd", () => {
		it.each([1, -1, 3, -3, 99, 2 ** 52 + 1])("returns true for the odd number %s", (n) => {
			expect(isOdd(n)).toBe(true);
		});

		it.each([0, -0, 2, -2, 100])("returns false for the even number %s", (n) => {
			expect(isOdd(n)).toBe(false);
		});

		it.each([2.5, 1.5, -1.5, NaN, Infinity, -Infinity])("returns false for the non-integer %s", (n) => {
			expect(isOdd(n)).toBe(false);
		});
	});

	it.each([-3, -2, -1, 0, 1, 2, 3, 10, 11])("isEven and isOdd disagree for the integer %s", (n) => {
		expect(isEven(n)).toBe(!isOdd(n));
	});
});