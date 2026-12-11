import { Maths } from "./src/main";
const { range } = Maths;

describe("Maths/range.js", () => {
	it("returns every integer from start to end, both included, by default", () => {
		expect(range(1, 5)).toEqual([1, 2, 3, 4, 5]);
		expect(range(-2, 2)).toEqual([-2, -1, 0, 1, 2]);
	});

	it("increases by the given step", () => {
		expect(range(0, 100, 10)).toEqual([0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100]);
	});

	it("includes end only when a step reaches it", () => {
		expect(range(0, 10, 3)).toEqual([0, 3, 6, 9]);
		expect(range(0, 100, 100)).toEqual([0, 100]);
		expect(range(1, 100, 100)).toEqual([1]);
	});

	it("returns a single value when start equals end", () => {
		expect(range(3, 3)).toEqual([3]);
	});

	it("returns an empty array when start is greater than end", () => {
		expect(range(5, 1)).toEqual([]);
	});

	it("leaves out the numbers inside a skip range, both bounds included", () => {
		expect(range(0, 10, 1, [{ start: 2, end: 8 }])).toEqual([0, 1, 9, 10]);
	});

	it("supports several skip ranges", () => {
		expect(range(0, 10, 1, [{ start: 2, end: 4 }, { start: 7, end: 8 }])).toEqual([0, 1, 5, 6, 9, 10]);
	});

	it("leaves out a single number with a one-value skip range", () => {
		expect(range(0, 5, 1, [{ start: 5, end: 5 }])).toEqual([0, 1, 2, 3, 4]);
	});

	it.fails("known bug: a fractional step must not go past end", () => {
		expect(range(0, 1, 0.5)).toEqual([0, 0.5, 1]);
	});

	it.fails("known bug: a fractional end must not be exceeded", () => {
		expect(range(0, 2.5)).toEqual([0, 1, 2]);
	});

	it.todo("known bug: a step of 0 or a negative step never ends (not called here: it would hang the suite)");
});