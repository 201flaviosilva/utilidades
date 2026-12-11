import { Arrays } from "./src/main";
const { findLowObject } = Arrays;

describe("Arrays/findLowObject.js", () => {
	const mockArray = [{ a: 1, b: 100 }, { a: 10, b: 50 }, { a: 0, b: 200 }];

	it("returns the object with the lowest value of the property", () => {
		expect(findLowObject(mockArray, "b")).toEqual({ a: 10, b: 50 });
		expect(findLowObject(mockArray, "a")).toEqual({ a: 0, b: 200 });
	});

	it("returns the same object, not a copy", () => {
		expect(findLowObject(mockArray, "b")).toBe(mockArray[1]);
	});

	it("returns only the lowest value when returnOnlyValue is true", () => {
		expect(findLowObject(mockArray, "b", true)).toBe(50);
		expect(findLowObject(mockArray, "a", true)).toBe(0);
	});

	it("returns the first object when several share the lowest value", () => {
		const array = [{ id: 1, v: 9 }, { id: 2, v: 1 }, { id: 3, v: 1 }];
		expect(findLowObject(array, "v").id).toBe(2);
	});

	it("works with negative values", () => {
		expect(findLowObject([{ v: -1 }, { v: -5 }, { v: -3 }], "v")).toEqual({ v: -5 });
	});

	it("returns undefined for an empty array", () => {
		expect(findLowObject([], "v")).toBeUndefined();
	});

	it("returns Infinity for an empty array when returnOnlyValue is true", () => {
		expect(findLowObject([], "v", true)).toBe(Infinity);
	});

	it("does not change the array", () => {
		const array = [{ v: 2 }, { v: 3 }, { v: 1 }];
		findLowObject(array, "v");
		expect(array).toEqual([{ v: 2 }, { v: 3 }, { v: 1 }]);
	});
});