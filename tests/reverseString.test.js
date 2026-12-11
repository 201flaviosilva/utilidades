import { reverseString } from "./src/main";

describe("reverseString.js", () => {
	it.each([
		["beep", "peeb"],
		["Beep Boop", "pooB peeB"],
		["beep boop 1 20", "02 1 poob peeb"],
		["", ""],
		["a", "a"],
		["ab", "ba"],
		["racecar", "racecar"],
	])("reverseString(%j) returns %j", (input, expected) => {
		expect(reverseString(input)).toBe(expected);
	});

	it("returns the original text when reversed twice", () => {
		expect(reverseString(reverseString("Beep Boop 42"))).toBe("Beep Boop 42");
	});

	it("works on UTF-16 code units, so surrogate pairs (emoji) are split", () => {
		expect(reverseString("a\u{1F600}")).toBe("\uDE00\uD83Da");
	});

	it.each([null, undefined, 123])("throws a TypeError for %s", (value) => {
		expect(() => reverseString(value)).toThrow(TypeError);
	});
});