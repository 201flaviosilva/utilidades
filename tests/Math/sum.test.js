import { Maths } from "./src/main";
const { sum } = Maths;

describe("Maths/sum.js", () => {
	it("returns 0 when no number is given", () => {
		expect(sum()).toBe(0);
	});

	it("returns the number itself when only one is given", () => {
		expect(sum(5)).toBe(5);
		expect(sum(-3)).toBe(-3);
	});

	it.each([
		[[1, 1], 2],
		[[-5, -5], -10],
		[[1, 2, 3, 4, 5, 6, 7, 8, 9, 0], 45],
		[[-1, 2, 3, 4, 5, 6, 7, 8, -9], 25],
	])("sum(...%j) returns %s", (numbers, expected) => {
		expect(sum(...numbers)).toBe(expected);
	});

	it("adds decimals (compared with a tolerance)", () => {
		expect(sum(1, 2, -5, 2.4, -6.5)).toBeCloseTo(-6.1, 10);
		expect(sum(0.1, 0.2)).toBeCloseTo(0.3, 10);
	});
});