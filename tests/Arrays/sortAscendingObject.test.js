import { Arrays } from "./src/main";
const { sortAscendingObject } = Arrays;

describe("Arrays/sortAscendingObject.js", () => {
	it("returns a sorted copy and leaves the original unchanged", () => {
		const array = [{ prop: 3 }, { prop: 1 }, { prop: 2 }];
		const result = sortAscendingObject(array, "prop");
		expect(result).toEqual([{ prop: 1 }, { prop: 2 }, { prop: 3 }]);
		expect(result).not.toBe(array);
		expect(array).toEqual([{ prop: 3 }, { prop: 1 }, { prop: 2 }]);
	});

	it("sorts by the numeric value of the property, not alphabetically", () => {
		const result = sortAscendingObject([{ p: 10 }, { p: 9 }, { p: 100 }], "p");
		expect(result.map(o => o.p)).toEqual([9, 10, 100]);
	});

	it("sorts by the given property only", () => {
		const result = sortAscendingObject([{ a: 1, b: 2 }, { a: 2, b: 1 }], "b");
		expect(result).toEqual([{ a: 2, b: 1 }, { a: 1, b: 2 }]);
	});

	it("keeps the same object references", () => {
		const array = [{ p: 2 }, { p: 1 }];
		expect(sortAscendingObject(array, "p")[0]).toBe(array[1]);
	});

	it("returns an empty array for an empty input", () => {
		expect(sortAscendingObject([], "p")).toEqual([]);
	});

	it("sorts and returns the original array when mutateOriginal is true", () => {
		const array = [{ prop: 3 }, { prop: 1 }, { prop: 2 }];
		const result = sortAscendingObject(array, "prop", true);
		expect(result).toBe(array);
		expect(array).toEqual([{ prop: 1 }, { prop: 2 }, { prop: 3 }]);
	});
});