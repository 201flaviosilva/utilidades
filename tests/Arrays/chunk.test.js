import { Arrays } from "./src/main";
const { chunk } = Arrays;

describe("Arrays/chunk.js", () => {
	it("splits an array into chunks of the given size", () => {
		expect(chunk([1, 2, 3, 4, 5, 6], 2)).toEqual([[1, 2], [3, 4], [5, 6]]);
	});

	it("puts the remaining elements in a smaller last chunk", () => {
		expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
	});

	it("uses chunks of one element by default", () => {
		expect(chunk(["a", "b", "c", "d"])).toEqual([["a"], ["b"], ["c"], ["d"]]);
	});

	it("returns one chunk when the size equals the array length", () => {
		expect(chunk([1, 2, 3], 3)).toEqual([[1, 2, 3]]);
	});

	it("returns one chunk when the size is bigger than the array", () => {
		expect(chunk([1, 2, 3], 10)).toEqual([[1, 2, 3]]);
	});

	it("returns an empty array for an empty input", () => {
		expect(chunk([], 3)).toEqual([]);
	});

	it("does not change the original array", () => {
		const array = [1, 2, 3, 4];
		chunk(array, 3);
		expect(array).toEqual([1, 2, 3, 4]);
	});

	it("returns new arrays, not the original", () => {
		const array = [1, 2];
		const [first] = chunk(array, 2);
		expect(first).not.toBe(array);
		expect(first).toEqual(array);
	});

	it.todo("known bug: a size of 0 or a negative size loops forever (not called on purpose)");
});