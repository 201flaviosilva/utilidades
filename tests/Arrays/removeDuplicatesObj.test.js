import { Arrays } from "./src/main";
const { removeDuplicatesObj } = Arrays;

describe("Arrays/removeDuplicatesObj.js", () => {
	it("removes the objects that repeat the property, keeping the first occurrence", () => {
		const array = [
			{ id: 1, name: "John" },
			{ id: 2, name: "Jane" },
			{ id: 3, name: "John" },
			{ id: 4, name: "Jane" },
			{ id: 5, name: "Jane" },
			{ id: 6, name: "Beep" },
		];
		expect(removeDuplicatesObj(array, "name").map(o => o.id)).toEqual([1, 2, 6]);
	});

	it("returns an empty array for an empty input", () => {
		expect(removeDuplicatesObj([], "name")).toEqual([]);
	});

	it("returns a new, equal array when there are no duplicates", () => {
		const array = [
			{ id: 1, name: "John" },
			{ id: 2, name: "Jane" },
			{ id: 3, name: "Michael" },
		];
		const result = removeDuplicatesObj(array, "name");
		expect(result).toEqual(array);
		expect(result).not.toBe(array);
	});

	it("does not change the original array and keeps the same object references", () => {
		const array = [{ id: 1, v: "a" }, { id: 2, v: "a" }];
		const result = removeDuplicatesObj(array, "v");
		expect(array).toHaveLength(2);
		expect(result[0]).toBe(array[0]);
	});

	it("compares values strictly (1 and \"1\" are different)", () => {
		expect(removeDuplicatesObj([{ v: 1 }, { v: "1" }], "v")).toHaveLength(2);
	});

	it("treats NaN values as duplicates", () => {
		expect(removeDuplicatesObj([{ v: NaN }, { v: NaN }], "v")).toHaveLength(1);
	});

	it("keeps only the first object when none has the property", () => {
		expect(removeDuplicatesObj([{ id: 1 }, { id: 2 }], "name")).toEqual([{ id: 1 }]);
	});
});