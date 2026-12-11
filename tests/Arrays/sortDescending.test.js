import { Arrays } from "./src/main";
const { sortDescending } = Arrays;

describe("Arrays/sortDescending.js", () => {
	it("returns a sorted copy and leaves the original unchanged", () => {
		const array = [1, 3, 2];
		const result = sortDescending(array);
		expect(result).toEqual([3, 2, 1]);
		expect(result).not.toBe(array);
		expect(array).toEqual([1, 3, 2]);
	});

	it("sorts numerically, not alphabetically", () => {
		expect(sortDescending([10, 9, 1, 100])).toEqual([100, 10, 9, 1]);
	});

	it("sorts negative and decimal numbers", () => {
		expect(sortDescending([0.5, -2, 3, -0.1])).toEqual([3, 0.5, -0.1, -2]);
	});

	it("keeps duplicated values", () => {
		expect(sortDescending([3, 1, 3, 2, 1])).toEqual([3, 3, 2, 1, 1]);
	});

	it("returns an empty array for an empty input", () => {
		expect(sortDescending([])).toEqual([]);
	});

	it("sorts and returns the original array when mutateOriginal is true", () => {
		const array = [1, 3, 2];
		const result = sortDescending(array, true);
		expect(result).toBe(array);
		expect(array).toEqual([3, 2, 1]);
	});
});