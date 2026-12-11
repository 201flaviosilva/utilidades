import { Arrays } from "./src/main";
const { isSorted } = Arrays;

describe("Arrays/isSorted.js", () => {
	it.each([
		[[]],
		[[1]],
		[[0, 0, 0, 0]],
		[[1, 2, 3]],
		[[1, 2, 2]],
		[[-3, -1, 0, 5]],
		[[2, 10]],
		[["A", "B", "C"]],
	])("returns true for %j", (arr) => {
		expect(isSorted(arr)).toBe(true);
	});

	it.each([
		[[2, 1, 4]],
		[[3, 2, 1]],
		[[1, 2, 3, 0]],
		[[10, 2]],
		[["B", "A", "D"]],
	])("returns false for %j", (arr) => {
		expect(isSorted(arr)).toBe(false);
	});

	it("returns true when called without an array", () => {
		expect(isSorted()).toBe(true);
	});

	it("does not change the array", () => {
		const arr = [3, 1, 2];
		isSorted(arr);
		expect(arr).toEqual([3, 1, 2]);
	});
});