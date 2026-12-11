import { isObjectEmpty } from "./src/main";

describe("isObjectEmpty.js", () => {
	it.each([
		["an empty object", {}, true],
		["an empty array", [], true],
		["an empty string", "", true],
		["an object with a key", { beep: "Boop" }, false],
		["an object whose value is undefined", { value: undefined }, false],
		["a non-empty array", [1, 2], false],
		["a non-empty string", "a", false],
	])("returns %s → %s", (_, value, expected) => {
		expect(isObjectEmpty(value)).toBe(expected);
	});

	it("ignores non-enumerable own properties", () => {
		const obj = {};
		Object.defineProperty(obj, "hidden", { value: 1, enumerable: false });
		expect(isObjectEmpty(obj)).toBe(true);
	});

	it("ignores inherited properties", () => {
		expect(isObjectEmpty(Object.create({ inherited: 1 }))).toBe(true);
	});

	it.each([null, undefined])("throws a TypeError for %s", (value) => {
		expect(() => isObjectEmpty(value)).toThrow(TypeError);
	});
});