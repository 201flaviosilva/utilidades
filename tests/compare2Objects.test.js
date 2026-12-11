import { compare2Objects } from "./src/main";

describe("compare2Objects.js", () => {
	describe("primitives", () => {
		it.each([
			[0, 0],
			[1, 1],
			["", ""],
			["A", "A"],
			[true, true],
			[null, null],
			[undefined, undefined],
			[NaN, NaN],
		])("compare2Objects(%j, %j) returns true", (a, b) => {
			expect(compare2Objects(a, b)).toBe(true);
		});

		it.each([
			[0, 1],
			["", "A"],
			["a", "A"],
			[true, false],
			[1, "1"],
			[null, undefined],
			[null, ""],
			[NaN, 1],
			[1, NaN],
		])("compare2Objects(%j, %j) returns false", (a, b) => {
			expect(compare2Objects(a, b)).toBe(false);
		});
	});

	describe("objects", () => {
		it.each([
			[{}, {}],
			[{ a: 1, b: 2 }, { a: 1, b: 2 }],
			[{ a: 1, b: 2 }, { b: 2, a: 1 }],
			[{ x: { a: 1, b: 2 } }, { x: { b: 2, a: 1 } }],
			[{ a: undefined }, { a: undefined }],
			[{ a: NaN }, { a: NaN }],
		])("compare2Objects(%j, %j) returns true", (a, b) => {
			expect(compare2Objects(a, b)).toBe(true);
		});

		it.each([
			[{ a: 1 }, {}],
			[{}, { a: 1 }],
			[{ a: 1, b: 2 }, { a: 3, b: 2 }],
			[{ a: undefined }, { b: undefined }],
			[{ x: { a: 1 } }, { x: { a: 2 } }],
			[{ a: 1 }, { a: "1" }],
		])("compare2Objects(%j, %j) returns false", (a, b) => {
			expect(compare2Objects(a, b)).toBe(false);
		});

		it("is symmetric", () => {
			const a = { a: 1, b: { c: [1, 2] } };
			const b = { a: 1, b: { c: [1, 3] } };
			expect(compare2Objects(a, b)).toBe(compare2Objects(b, a));
			expect(compare2Objects(a, structuredClone(a))).toBe(true);
			expect(compare2Objects(structuredClone(a), a)).toBe(true);
		});
	});

	describe("arrays", () => {
		it.each([
			[[], []],
			[[1, 2], [1, 2]],
			[["A", "B", "c"], ["A", "B", "c"]],
			[[1, [2, 3]], [1, [2, 3]]],
			[[{ a: 1, b: 2 }], [{ b: 2, a: 1 }]],
		])("compare2Objects(%j, %j) returns true", (a, b) => {
			expect(compare2Objects(a, b)).toBe(true);
		});

		it.each([
			[[1, 2], [1]],
			[[1], [1, 2]],
			[[1, 2], [2, 1]],
			[["A", "B", "c"], ["A", "B", "C"]],
			[[1, [2, 3]], [1, [2, 4]]],
		])("compare2Objects(%j, %j) returns false", (a, b) => {
			expect(compare2Objects(a, b)).toBe(false);
		});
	});

	describe("mixed types", () => {
		it.each([
			["an array and an object", [], {}],
			["an array and an object with the same keys", [1], { 0: 1 }],
			["an object and null", {}, null],
			["null and an object", null, {}],
			["an object and a string", {}, "{}"],
			["a date and an object", new Date(0), {}],
			["an object and a date", {}, new Date(0)],
			["a date and its timestamp", new Date(0), 0],
		])("returns false for %s", (_, a, b) => {
			expect(compare2Objects(a, b)).toBe(false);
		});
	});

	describe("dates", () => {
		it("compares dates by their time", () => {
			expect(compare2Objects(new Date(0), new Date(0))).toBe(true);
			expect(compare2Objects(new Date(0), new Date(1))).toBe(false);
		});

		it("compares nested dates by their time", () => {
			expect(compare2Objects({ d: new Date(5) }, { d: new Date(5) })).toBe(true);
			expect(compare2Objects({ d: new Date(5) }, { d: new Date(6) })).toBe(false);
		});
	});

	it.fails("known bug: two Maps with different entries are reported equal", () => {
		expect(compare2Objects(new Map([["a", 1]]), new Map([["a", 2]]))).toBe(false);
	});

	it.fails("known bug: two Sets with different values are reported equal", () => {
		expect(compare2Objects(new Set([1]), new Set([2]))).toBe(false);
	});
});