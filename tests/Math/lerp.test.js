import { Maths } from "./src/main";
const { lerp } = Maths;

describe("Maths/lerp.js", () => {
	it.each([
		[0, 0],
		[0.25, 25],
		[0.5, 50],
		[1, 100],
	])("lerp(%s, 0, 100) returns %s", (value, expected) => {
		expect(lerp(value, 0, 100)).toBe(expected);
	});

	it("extrapolates for values outside 0..1 (not clamped)", () => {
		expect(lerp(2, 0, 100)).toBe(200);
		expect(lerp(-1, 0, 100)).toBe(-100);
	});

	it("works with ranges that do not start at 0", () => {
		expect(lerp(0.5, 10, 20)).toBe(15);
		expect(lerp(0.5, -10, 10)).toBe(0);
	});

	it("works with a reversed range", () => {
		expect(lerp(0.25, 100, 0)).toBe(75);
	});

	it("returns min for any value when min equals max", () => {
		expect(lerp(0.7, 5, 5)).toBe(5);
	});
});