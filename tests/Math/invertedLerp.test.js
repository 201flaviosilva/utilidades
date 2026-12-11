import { Maths } from "./src/main";
const { invertedLerp, lerp } = Maths;

describe("Maths/invertedLerp.js", () => {
	it.each([
		[-10, 0],
		[0, 0],
		[2.5, 0.25],
		[5, 0.5],
		[10, 1],
		[100, 1],
	])("invertedLerp(%s, 0, 10) returns %s", (value, expected) => {
		expect(invertedLerp(value, 0, 10)).toBe(expected);
	});

	it("works with ranges that do not start at 0", () => {
		expect(invertedLerp(15, 10, 20)).toBe(0.5);
		expect(invertedLerp(-5, -10, 0)).toBe(0.5);
	});

	it("works with a reversed range", () => {
		expect(invertedLerp(2.5, 10, 0)).toBe(0.75);
		expect(invertedLerp(20, 10, 0)).toBe(0);
	});

	it("is the inverse of lerp", () => {
		expect(invertedLerp(lerp(0.3, 20, 80), 20, 80)).toBeCloseTo(0.3, 10);
	});

	it("returns NaN when start equals end", () => {
		expect(invertedLerp(5, 5, 5)).toBeNaN();
	});
});