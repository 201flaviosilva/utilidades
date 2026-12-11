import { Arrays } from "./src/main";
const { moveLeft, moveRight } = Arrays;

describe("Arrays/move.js", () => {
	describe("moveLeft", () => {
		it.each([
			[[1, 2, 3, 4, 5], 1, [2, 3, 4, 5, 1]],
			[[1, 2, 3, 4, 5], 2, [3, 4, 5, 1, 2]],
			[["a", "b", "c", "d", "e"], 7, ["c", "d", "e", "a", "b"]],
			[["a", "b"], 3, ["b", "a"]],
			[[1, 2, 3], 3, [1, 2, 3]],
			[[1, 2, 3], 0, [1, 2, 3]],
			[[1], 5, [1]],
		])("moveLeft(%j, %i) gives %j", (array, times, expected) => {
			expect(moveLeft(array, times)).toEqual(expected);
		});

		it("rotates one position by default", () => {
			expect(moveLeft([1, 2, 3])).toEqual([2, 3, 1]);
		});

		it("changes and returns the original array", () => {
			const array = [1, 2, 3];
			const result = moveLeft(array);
			expect(result).toBe(array);
			expect(array).toEqual([2, 3, 1]);
		});

		it.fails("known bug: leaves an empty array untouched (writes array[-1])", () => {
			const array = [];
			moveLeft(array);
			expect(array).toHaveLength(0);
			expect(Object.keys(array)).toEqual([]);
		});
	});

	describe("moveRight", () => {
		it.each([
			[[1, 2, 3, 4, 5], 1, [5, 1, 2, 3, 4]],
			[[1, 2, 3, 4, 5], 2, [4, 5, 1, 2, 3]],
			[["a", "b", "c", "d", "e"], 7, ["d", "e", "a", "b", "c"]],
			[["a", "b"], 3, ["b", "a"]],
			[[1, 2, 3], 3, [1, 2, 3]],
			[[1, 2, 3], 0, [1, 2, 3]],
			[[1], 5, [1]],
		])("moveRight(%j, %i) gives %j", (array, times, expected) => {
			expect(moveRight(array, times)).toEqual(expected);
		});

		it("rotates one position by default", () => {
			expect(moveRight([1, 2, 3])).toEqual([3, 1, 2]);
		});

		it("changes and returns the original array", () => {
			const array = [1, 2, 3];
			const result = moveRight(array);
			expect(result).toBe(array);
			expect(array).toEqual([3, 1, 2]);
		});

		it.fails("known bug: leaves an empty array untouched (writes array[0])", () => {
			const array = [];
			moveRight(array);
			expect(array).toHaveLength(0);
			expect(Object.keys(array)).toEqual([]);
		});
	});
});