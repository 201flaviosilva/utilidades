import { Maths } from "./src/main";
const { percentage } = Maths;

describe("Maths/percentage.js", () => {
	it.each([
		[10, 100, 10],
		[40, 40, 100],
		[40, 20, 200],
		[0, 50, 0],
		[-5, 50, -10],
		[50, -100, -50],
	])("percentage(%s, %s) returns %s", (value, total, expected) => {
		expect(percentage(value, total)).toBe(expected);
	});

	it("returns fractional percentages", () => {
		expect(percentage(1, 3)).toBeCloseTo(33.333333333333336, 10);
	});

	it("returns Infinity, -Infinity or NaN when total is 0", () => {
		expect(percentage(10, 0)).toBe(Infinity);
		expect(percentage(-10, 0)).toBe(-Infinity);
		expect(percentage(0, 0)).toBeNaN();
	});
});