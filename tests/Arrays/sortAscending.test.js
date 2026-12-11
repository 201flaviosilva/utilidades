import { Arrays } from "./src/main";
const { sortAscending } = Arrays;

describe("Arrays/sortAscending.js", () => {
	it("returns a sorted copy and leaves the original unchanged", () => {
		const array = [3, 1, 2];
		const result = sortAscending(array);
		expect(result).toEqual([1, 2, 3]);
		expect(result).not.toBe(array);
		expect(array).toEqual([3, 1, 2]);
	});

	it("sorts numerically, not alphabetically", () => {
		expect(sortAscending([10, 9, 1, 100])).toEqual([1, 9, 10, 100]);
	});

	it("sorts negative and decimal numbers", () => {
		expect(sortAscending([0.5, -2, 3, -0.1])).toEqual([-2, -0.1, 0.5, 3]);
	});

	it("keeps duplicated values", () => {
		expect(sortAscending([3, 1, 3, 2, 1])).toEqual([1, 1, 2, 3, 3]);
	});

	it("returns an empty array for an empty input", () => {
		expect(sortAscending([])).toEqual([]);
	});

	it("sorts and returns the original array when mutateOriginal is true", () => {
		const array = [3, 1, 2];
		const result = sortAscending(array, true);
		expect(result).toBe(array);
		expect(array).toEqual([1, 2, 3]);
	});
});