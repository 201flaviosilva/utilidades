import { Arrays } from "./src/main";
const { sortDescendingObject } = Arrays;

describe("Arrays/sortDescendingObject.js", () => {
	it("returns a sorted copy and leaves the original unchanged", () => {
		const array = [{ prop: 1 }, { prop: 3 }, { prop: 2 }];
		const result = sortDescendingObject(array, "prop");
		expect(result).toEqual([{ prop: 3 }, { prop: 2 }, { prop: 1 }]);
		expect(result).not.toBe(array);
		expect(array).toEqual([{ prop: 1 }, { prop: 3 }, { prop: 2 }]);
	});

	it("sorts by the numeric value of the property, not alphabetically", () => {
		const result = sortDescendingObject([{ p: 10 }, { p: 9 }, { p: 100 }], "p");
		expect(result.map(o => o.p)).toEqual([100, 10, 9]);
	});

	it("sorts by the given property only", () => {
		const result = sortDescendingObject([{ a: 2, b: 1 }, { a: 1, b: 2 }], "b");
		expect(result).toEqual([{ a: 1, b: 2 }, { a: 2, b: 1 }]);
	});

	it("keeps the same object references", () => {
		const array = [{ p: 1 }, { p: 2 }];
		expect(sortDescendingObject(array, "p")[0]).toBe(array[1]);
	});

	it("returns an empty array for an empty input", () => {
		expect(sortDescendingObject([], "p")).toEqual([]);
	});

	it("sorts and returns the original array when mutateOriginal is true", () => {
		const array = [{ prop: 1 }, { prop: 3 }, { prop: 2 }];
		const result = sortDescendingObject(array, "prop", true);
		expect(result).toBe(array);
		expect(array).toEqual([{ prop: 3 }, { prop: 2 }, { prop: 1 }]);
	});
});