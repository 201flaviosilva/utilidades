import { Maths } from "./src/main";
const { map } = Maths;

describe("Maths/map.js", () => {
	it.each([
		[-10, -100],
		[0, 0],
		[10, 100],
		[50, 500],
		[100, 1000],
		[1000, 10000],
	])("map(%s, 0, 100, 0, 1000) returns %s (not clamped)", (value, expected) => {
		expect(map(value, 0, 100, 0, 1000)).toBe(expected);
	});

	it("keeps the relative position between ranges that do not start at 0", () => {
		expect(map(15, 10, 20, 0, 1)).toBe(0.5);
		expect(map(0, -1, 1, 100, 200)).toBe(150);
	});

	it("maps onto a reversed target range", () => {
		expect(map(25, 0, 100, 100, 0)).toBe(75);
	});

	it("returns the same value when both ranges are equal", () => {
		expect(map(42, 0, 100, 0, 100)).toBe(42);
	});

	it("returns NaN when the source range has zero width", () => {
		expect(map(5, 5, 5, 0, 1)).toBeNaN();
	});
});