import { allCharactersSame } from "./src/main";

describe("allCharactersSame.js", () => {
	describe("with strings", () => {
		it.each([
			["", true],
			["b", true],
			["aaaaaaaaaaaa", true],
			["beep", false],
			["baa", false],
			["aab", false],
			["Aa", false],
		])("allCharactersSame(%j) returns %s", (input, expected) => {
			expect(allCharactersSame(input)).toBe(expected);
		});
	});

	describe("with arrays", () => {
		it.each([
			[[], true],
			[["a"], true],
			[["a", "a"], true],
			[["beep", "beep"], true],
			[[1, 1, 1], true],
			[["a", "b"], false],
			[[1, 2], false],
			[[1, 1, 2], false],
		])("allCharactersSame(%j) returns %s", (input, expected) => {
			expect(allCharactersSame(input)).toBe(expected);
		});

		it("compares items with loose equality", () => {
			expect(allCharactersSame(["1", 1])).toBe(true);
		});
	});

	it.each([null, undefined])("throws a TypeError for %s", (value) => {
		expect(() => allCharactersSame(value)).toThrow(TypeError);
	});
});