import { Arrays } from "./src/main";
const { findBigObject } = Arrays;

describe("Arrays/findBigObject.js", () => {
	const mockArray = [{ a: 1, b: 100 }, { a: 0, b: 50 }, { a: 0, b: 200 }];

	it("returns the object with the biggest value of the property", () => {
		expect(findBigObject(mockArray, "b")).toEqual({ a: 0, b: 200 });
		expect(findBigObject(mockArray, "a")).toEqual({ a: 1, b: 100 });
	});

	it("returns the same object, not a copy", () => {
		expect(findBigObject(mockArray, "b")).toBe(mockArray[2]);
	});

	it("returns only the biggest value when returnOnlyValue is true", () => {
		expect(findBigObject(mockArray, "b", true)).toBe(200);
		expect(findBigObject(mockArray, "a", true)).toBe(1);
	});

	it("returns the first object when several share the biggest value", () => {
		const array = [{ id: 1, v: 5 }, { id: 2, v: 5 }, { id: 3, v: 1 }];
		expect(findBigObject(array, "v").id).toBe(1);
	});

	it("works with negative values", () => {
		expect(findBigObject([{ v: -5 }, { v: -1 }, { v: -3 }], "v")).toEqual({ v: -1 });
	});

	it("returns undefined for an empty array", () => {
		expect(findBigObject([], "v")).toBeUndefined();
	});

	it("returns -Infinity for an empty array when returnOnlyValue is true", () => {
		expect(findBigObject([], "v", true)).toBe(-Infinity);
	});

	it("does not change the array", () => {
		const array = [{ v: 2 }, { v: 3 }, { v: 1 }];
		findBigObject(array, "v");
		expect(array).toEqual([{ v: 2 }, { v: 3 }, { v: 1 }]);
	});
});