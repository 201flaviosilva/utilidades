import { Maths } from "./src/main";
const { divideEvenly, divideEvenlyWithSpread } = Maths;

describe("Maths/divideEvenly.js", () => {
	describe("divideEvenly", () => {
		it("returns 5 values from 0 to 10 by default", () => {
			expect(divideEvenly()).toEqual([0, 2.5, 5, 7.5, 10]);
		});

		it.each([
			[0, 10, 2, [0, 10]],
			[-45, 45, 3, [-45, 0, 45]],
			[10, 0, 3, [10, 5, 0]],
			[1, 1, 3, [1, 1, 1]],
		])("divideEvenly(%s, %s, %s) returns %j", (min, max, divisions, expected) => {
			expect(divideEvenly(min, max, divisions)).toEqual(expected);
		});

		it("includes both bounds and keeps the same step between values", () => {
			const result = divideEvenly(0, 1, 11);
			expect(result).toHaveLength(11);
			expect(result[0]).toBe(0);
			expect(result[10]).toBeCloseTo(1, 10);
			for (let i = 1; i < result.length; i++) {
				expect(result[i] - result[i - 1]).toBeCloseTo(0.1, 10);
			}
		});

		it("returns an empty array for 0 divisions", () => {
			expect(divideEvenly(0, 10, 0)).toEqual([]);
		});

		it.fails("known bug: with 1 division it should return [min] instead of [NaN]", () => {
			expect(divideEvenly(0, 10, 1)).toEqual([0]);
		});
	});

	describe("divideEvenlyWithSpread", () => {
		it("returns 3 values from -5 to 5 by default", () => {
			expect(divideEvenlyWithSpread()).toEqual([-5, 0, 5]);
		});

		it.each([
			[5, 10, [-10, -5, 0, 5, 10]],
			[2, 3, [-3, 3]],
		])("divideEvenlyWithSpread(%s, %s) returns %j", (divisions, spread, expected) => {
			expect(divideEvenlyWithSpread(divisions, spread)).toEqual(expected);
		});

		it.each([1, 0, -1])("returns [0] when numberDivisions is %s", (divisions) => {
			expect(divideEvenlyWithSpread(divisions, 5)).toEqual([0]);
		});

		it("returns evenly spaced values, symmetric around 0", () => {
			const result = divideEvenlyWithSpread(10, 5);
			expect(result).toHaveLength(10);
			expect(result[0]).toBe(-5);
			expect(result[9]).toBeCloseTo(5, 10);
			for (let i = 0; i < result.length; i++) {
				expect(result[i] + result[result.length - 1 - i]).toBeCloseTo(0, 10);
			}
			for (let i = 1; i < result.length; i++) {
				expect(result[i] - result[i - 1]).toBeCloseTo(10 / 9, 10);
			}
		});
	});
});