import { randomWalk } from "./src/main";

describe("randomWalk.js", () => {
	afterEach(() => {
		vi.restoreAllMocks();
	});

	it.each([1, 2, 3, 5])("returns one integer coordinate per axis for dimension %i", (dimension) => {
		const walk = randomWalk(10, dimension);
		expect(walk).toHaveLength(dimension);
		walk.forEach((coordinate) => expect(Number.isInteger(coordinate)).toBe(true));
	});

	it("uses 2 dimensions by default", () => {
		expect(randomWalk(10)).toHaveLength(2);
	});

	it.each([1, 2, 3])("stays at the origin with 0 steps in %iD", (dimension) => {
		expect(randomWalk(0, dimension)).toEqual(new Array(dimension).fill(0));
	});

	it("moves forward when Math.random() is below 0.5", () => {
		vi.spyOn(Math, "random").mockReturnValue(0.25);
		expect(randomWalk(10, 1)).toEqual([10]);
	});

	it("moves backward when Math.random() is 0.5 or above", () => {
		vi.spyOn(Math, "random").mockReturnValue(0.5);
		expect(randomWalk(10, 1)).toEqual([-10]);
	});

	it("moves exactly one unit along one axis per step", () => {
		for (let i = 0; i < 100; i++) {
			const walk = randomWalk(1, 3);
			expect(walk.reduce((total, coordinate) => total + Math.abs(coordinate), 0)).toBe(1);
		}
	});

	it("never ends farther from the origin than the number of steps, with matching parity", () => {
		const walk = randomWalk(101, 3);
		const distance = walk.reduce((total, coordinate) => total + Math.abs(coordinate), 0);
		expect(distance).toBeLessThanOrEqual(101);
		expect(distance % 2).toBe(1);
	});

	it.fails("known bug: a 2D walk can step in all four directions (axis and direction use the same random value)", () => {
		const moves = new Set();
		for (let i = 0; i < 2000; i++) moves.add(randomWalk(1, 2).join(","));
		expect(moves).toEqual(new Set(["1,0", "-1,0", "0,1", "0,-1"]));
	});
});