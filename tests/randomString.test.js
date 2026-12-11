import { randomString } from "./src/main";

const CAPITAL = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const SMALL = "abcdefghijklmnopqrstuvwxyz";
const NUMBERS = "0123456789";
const SYMBOLS = "!\"@#€$£%‰&¶/([)]=≠'?+*";
const ONLY = { capital: false, small: false, numbers: false, symbols: false };
const mockRandom = (value) => vi.spyOn(Math, "random").mockReturnValue(value);

const onlyFrom = (text, allowed) => [...text].every((character) => allowed.includes(character));

describe("randomString.js", () => {
	afterEach(() => {
		vi.restoreAllMocks();
	});

	it("returns 12 characters by default", () => {
		expect(randomString()).toHaveLength(12);
	});

	it("uses only characters of the four groups by default", () => {
		for (let i = 0; i < 50; i++) {
			expect(onlyFrom(randomString(), CAPITAL + SMALL + NUMBERS + SYMBOLS)).toBe(true);
		}
	});

	it("uses all four groups by default", () => {
		const text = Array.from({ length: 200 }, () => randomString()).join("");
		[CAPITAL, SMALL, NUMBERS, SYMBOLS].forEach((group) => {
			expect([...text].some((character) => group.includes(character))).toBe(true);
		});
	});

	it("keeps the default options for the ones not given", () => {
		const result = randomString({ numberCharacters: 8 });
		expect(result).toHaveLength(8);
		expect(result).not.toContain("undefined");
	});

	it.each([0, 1, 100])("returns %i characters when numberCharacters is %i", (length) => {
		expect(randomString({ numberCharacters: length })).toHaveLength(length);
	});

	it.each([
		["capital", CAPITAL],
		["small", SMALL],
		["numbers", NUMBERS],
		["symbols", SYMBOLS],
	])("only uses the %s group when it is the only one enabled", (group, allowed) => {
		for (let i = 0; i < 20; i++) {
			const result = randomString({ ...ONLY, [group]: true, numberCharacters: 100 });
			expect(result).toHaveLength(100);
			expect(onlyFrom(result, allowed)).toBe(true);
		}
	});

	it("combines the enabled groups", () => {
		const result = randomString({ ...ONLY, capital: true, numbers: true, numberCharacters: 200 });
		expect(result).toMatch(/^[A-Z0-9]{200}$/);
	});

	it("returns an empty string when every group is disabled", () => {
		expect(randomString({ ...ONLY, numberCharacters: 10 })).toBe("");
	});

	it("picks characters in group order (capital, small, numbers, symbols)", () => {
		mockRandom(0);
		expect(randomString({ numberCharacters: 3 })).toBe("AAA");
		vi.restoreAllMocks();

		mockRandom(0.9999999);
		expect(randomString({ numberCharacters: 3 })).toBe("***");
	});

	it("does not change the options object", () => {
		const options = { numberCharacters: 5 };
		randomString(options);
		expect(options).toEqual({ numberCharacters: 5 });
	});
});