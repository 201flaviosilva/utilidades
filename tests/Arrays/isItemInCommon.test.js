import { Arrays } from "./src/main";
const { isItemInCommon } = Arrays;

describe("Arrays/isItemInCommon.js", () => {
	it.each([
		[[1, 2, 3], [2, 3, 4]],
		[["A", "B", "C"], ["B", "C", "D"]],
		[[0], [0]],
		[[0], [1, 2, 3, 0, 4]],
		[[1, 2, 9], [9]],
		[[NaN], [1, NaN]],
	])("returns true for %j and %j", (arr1, arr2) => {
		expect(isItemInCommon(arr1, arr2)).toBe(true);
	});

	it.each([
		[[1, 2, 3], [4, 5, 6]],
		[["A", "B", "C"], ["D", "E", "F"]],
		[[0], [1]],
		[[], []],
		[[1, 2], []],
		[[], [1, 2]],
		[[1], ["1"]],
	])("returns false for %j and %j", (arr1, arr2) => {
		expect(isItemInCommon(arr1, arr2)).toBe(false);
	});

	it("matches objects by reference, not by content", () => {
		const shared = { a: 1 };
		expect(isItemInCommon([shared], [{ b: 2 }, shared])).toBe(true);
		expect(isItemInCommon([{ a: 1 }], [{ a: 1 }])).toBe(false);
	});
});