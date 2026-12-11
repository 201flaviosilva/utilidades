import { Maths } from "./src/main";
const { average } = Maths;

describe("Maths/average.js", () => {
	it("returns 0 when no number is given", () => {
		expect(average()).toBe(0);
	});

	it.each([
		[[1], 1],
		[[10], 10],
		[[0, 0, 0, 0], 0],
		[[1, 2], 1.5],
		[[10, 20, 30], 20],
		[[5, 4, 3, 6, 7, 3, 1, 8], 4.625],
		[[1, 2, 3, 4, 5, 6, 7, 8, 9], 5],
		[[-4, -2], -3],
		[[-1, 1], 0],
	])("average(...%j) returns %s", (numbers, expected) => {
		expect(average(...numbers)).toBe(expected);
	});

	it("handles decimals and negative numbers (compared with a tolerance)", () => {
		expect(average(1, 2, -5, 2.4, -6.5, 0.5)).toBeCloseTo(-0.9333333333333332, 10);
		expect(average(-1, 2, 3, 4, 5, 6, 7, 8, -9)).toBeCloseTo(25 / 9, 10);
	});
});