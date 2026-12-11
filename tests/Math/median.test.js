import { Maths } from "./src/main";
const { median } = Maths;

describe("Maths/median.js", () => {
	it("returns 0 when no number is given", () => {
		expect(median()).toBe(0);
	});

	it.each([
		[[1], 1],
		[[1, 2], 1.5],
		[[1, 2, 3], 2],
		[[1, 2, 3, 4], 2.5],
		[[1, 2, 3, 4, 5], 3],
		[[-5, -1, -3], -3],
		[[1.5, 2.5], 2],
		[[7, 7, 7, 7], 7],
	])("median(...%j) returns %s", (numbers, expected) => {
		expect(median(...numbers)).toBe(expected);
	});

	it("sorts the numbers first, so their order does not matter", () => {
		expect(median(3, 1, 2)).toBe(2);
		expect(median(10, 1, 4, 3)).toBe(3.5);
		expect(median(5, 4, 3, 2, 1)).toBe(3);
	});

	it("sorts numerically, not as strings", () => {
		// a string sort would give [1, 10, 2] and a median of 10
		expect(median(10, 2, 1)).toBe(2);
	});

	it("does not mutate the array spread into it", () => {
		const numbers = [3, 1, 2];
		median(...numbers);
		expect(numbers).toEqual([3, 1, 2]);
	});
});