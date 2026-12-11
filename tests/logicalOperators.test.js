import { and, or, xor } from "./src/main";

describe("logicalOperators.js", () => {
	describe("and", () => {
		it.each([
			[[true], true],
			[[true, true, true, true], true],
			[[{}, [], true, 1, "B"], true],
			[[false], false],
			[[true, true, false, true], false],
			[[1, false, "Beep"], false],
			[[0, 1, 2], false],
			[[1, 2, ""], false],
			[[1, null], false],
			[[1, undefined], false],
		])("and(...%j) returns %s", (args, expected) => {
			expect(and(...args)).toBe(expected);
		});

		it("returns true when called with no values", () => {
			expect(and()).toBe(true);
		});
	});

	describe("or", () => {
		it.each([
			[[true], true],
			[[false, true, false], true],
			[[false, 0, "", {}], true],
			[[0, "a"], true],
			[[false], false],
			[[false, null, 0, "", undefined, NaN], false],
		])("or(...%j) returns %s", (args, expected) => {
			expect(or(...args)).toBe(expected);
		});

		it("returns a boolean, not the truthy value", () => {
			expect(or(0, "a")).toBe(true);
		});

		it("returns false when called with no values", () => {
			expect(or()).toBe(false);
		});
	});

	describe("xor", () => {
		it.each([
			[false, false, false],
			[true, false, true],
			[false, true, true],
			[true, true, false],
			[0, {}, true],
			["", "a", true],
			[0, null, false],
			[{}, [], false],
			["a", 1, false],
		])("xor(%j, %j) returns %s", (value1, value2, expected) => {
			expect(xor(value1, value2)).toBe(expected);
		});

		it("returns false when called with no values", () => {
			expect(xor()).toBe(false);
		});
	});
});