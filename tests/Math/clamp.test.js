import { Maths } from "./src/main";
const { clamp } = Maths;

describe("Maths/clamp.js", () => {
	it.each([
		[-10, 0],
		[-0.0001, 0],
		[0, 0],
		[50, 50],
		[100, 100],
		[100.0001, 100],
		[200, 100],
	])("clamp(%s, 0, 100) returns %s", (value, expected) => {
		expect(clamp(value, 0, 100)).toBe(expected);
	});

	it("clamps between 0 and 1 by default", () => {
		expect(clamp(0.5)).toBe(0.5);
		expect(clamp(2)).toBe(1);
		expect(clamp(-1)).toBe(0);
	});

	it("works with negative ranges", () => {
		expect(clamp(-50, -100, -10)).toBe(-50);
		expect(clamp(0, -100, -10)).toBe(-10);
		expect(clamp(-200, -100, -10)).toBe(-100);
	});

	it("returns max when min is greater than max (documented behaviour)", () => {
		expect(clamp(5, 10, 0)).toBe(0);
		expect(clamp(50, 10, 0)).toBe(0);
	});
});