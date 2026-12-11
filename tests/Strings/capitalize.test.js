import { Strings } from "./src/main";
const { capitalize } = Strings;

describe("Strings/capitalize.js", () => {
	it.each([
		["beep", "Beep"],
		["Boop", "Boop"],
		["a", "A"],
		["beep boop", "Beep boop"],
		["hELLO", "HELLO"],
		["élan", "Élan"],
		["1st place", "1st place"],
		[" leading space", " leading space"],
	])("capitalize(%j) returns %j", (input, expected) => {
		expect(capitalize(input)).toBe(expected);
	});

	it("returns an empty string for an empty string", () => {
		expect(capitalize("")).toBe("");
	});

	it.each([[123], [null], [undefined], [{}], [["a"]], [true]])("throws a TypeError for the non-string input %j", (input) => {
		expect(() => capitalize(input)).toThrow(TypeError);
		expect(() => capitalize(input)).toThrow("Input must be a string");
	});
});