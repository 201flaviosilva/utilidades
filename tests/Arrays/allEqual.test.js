import { Arrays } from "./src/main";
const { allEqual } = Arrays;

describe("Arrays/allEqual.js", () => {
	it.each([
		["numbers", [0, 0, 0, 0]],
		["booleans", [false, false]],
		["strings", ["a", "a", "a"]],
		["nested arrays", [[1, 1], [1, 1]]],
		["objects with the same keys and values", [{ a: "b", c: 1 }, { a: "b", c: 1 }, { a: "b", c: 1 }]],
	])("returns true when all %s are equal", (_, arr) => {
		expect(allEqual(arr)).toBe(true);
	});

	it.each([
		["a different last element", [0, 0, 0, 1]],
		["a different first element", [1, 0, 0, 0]],
		["the same value with a different type", [1, "1"]],
		["different types", [0, "a", "a"]],
		["different nested arrays", [[1, 1], [1, 0]]],
		["an object with a missing key", [{ a: "b", c: 1 }, { a: "b" }]],
		["an object with a different value", [{ a: "b", c: 1 }, { a: "b", c: 1 }, { a: "c", c: 1 }]],
		["null and undefined", [null, undefined]],
	])("returns false for %s", (_, arr) => {
		expect(allEqual(arr)).toBe(false);
	});

	it("returns true for an empty array", () => {
		expect(allEqual([])).toBe(true);
	});

	it("returns true for a single element", () => {
		expect(allEqual([{ a: 1 }])).toBe(true);
	});

	it("treats objects with the keys in a different order as different (JSON.stringify comparison)", () => {
		expect(allEqual([{ a: 1, b: 2 }, { b: 2, a: 1 }])).toBe(false);
	});

	it("does not change the array", () => {
		const arr = [1, 1, 2];
		allEqual(arr);
		expect(arr).toEqual([1, 1, 2]);
	});

	it.fails("known bug: NaN and null are considered equal (both stringify to \"null\")", () => {
		expect(allEqual([NaN, null])).toBe(false);
	});
});