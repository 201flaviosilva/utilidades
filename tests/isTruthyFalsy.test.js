import { isFalsy, isTruthy } from "./src/main";

const falsyValues = [
	["false", false],
	["an empty string", ""],
	["0", 0],
	["-0", -0],
	["0n", 0n],
	["null", null],
	["undefined", undefined],
	["NaN", NaN],
	["an empty array", []],
	["an empty object", {}],
];

const truthyValues = [
	["true", true],
	["a non-empty string", "Beep"],
	["a space", " "],
	["1", 1],
	["-1", -1],
	["Infinity", Infinity],
	["an object with keys", { dog: "Lua" }],
	["a non-empty array", ["Snoopy", "Ninica", "Lua"]],
	["a function", () => { }],
];

describe("isTruthyFalsy.js", () => {
	describe("isFalsy", () => {
		it.each(falsyValues)("returns true for %s", (_, value) => {
			expect(isFalsy(value)).toBe(true);
		});

		it.each(truthyValues)("returns false for %s", (_, value) => {
			expect(isFalsy(value)).toBe(false);
		});

		it("treats objects without own enumerable keys (Date, Map) as falsy", () => {
			expect(isFalsy(new Date())).toBe(true);
			expect(isFalsy(new Map([["a", 1]]))).toBe(true);
		});

		it("returns true when reading the keys of the object throws", () => {
			const throwing = new Proxy({}, { ownKeys() { throw new Error("no keys"); } });
			expect(isFalsy(throwing)).toBe(true);
		});
	});

	describe("isTruthy", () => {
		it.each(falsyValues)("returns false for %s", (_, value) => {
			expect(isTruthy(value)).toBe(false);
		});

		it.each(truthyValues)("returns true for %s", (_, value) => {
			expect(isTruthy(value)).toBe(true);
		});

		it("is always the opposite of isFalsy", () => {
			[...falsyValues, ...truthyValues].forEach(([, value]) => {
				expect(isTruthy(value)).toBe(!isFalsy(value));
			});
		});
	});
});