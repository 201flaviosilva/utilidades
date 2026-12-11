import { randomColor, randomColor0X, randomRGBAColor, randomRGBColor } from "./src/main";

const mockRandom = (value) => vi.spyOn(Math, "random").mockReturnValue(value);

describe("randomColor.js", () => {
	afterEach(() => {
		vi.restoreAllMocks();
	});

	describe("randomColor", () => {
		it("converts Math.random() to a hexadecimal color", () => {
			mockRandom(0.5);
			expect(randomColor()).toBe("#7fffff");
		});

		it("returns '#' followed by lowercase hexadecimal digits", () => {
			for (let i = 0; i < 100; i++) expect(randomColor()).toMatch(/^#[0-9a-f]{1,6}$/);
		});

		it.fails("known bug: small values are not padded to 6 hexadecimal digits", () => {
			mockRandom(0.0001);
			expect(randomColor()).toMatch(/^#[0-9a-f]{6}$/);
		});

		it.fails("known bug: white (#ffffff) can never be produced", () => {
			mockRandom(0.9999999999);
			expect(randomColor()).toBe("#ffffff");
		});
	});

	describe("randomColor0X", () => {
		it("converts Math.random() to a hexadecimal number literal", () => {
			mockRandom(0.5);
			expect(randomColor0X()).toBe("0x7fffff");
		});

		it("returns '0x' followed by lowercase hexadecimal digits", () => {
			for (let i = 0; i < 100; i++) expect(randomColor0X()).toMatch(/^0x[0-9a-f]{1,6}$/);
		});

		it.fails("known bug: small values are not padded to 6 hexadecimal digits", () => {
			mockRandom(0.0001);
			expect(randomColor0X()).toMatch(/^0x[0-9a-f]{6}$/);
		});

		it.fails("known bug: white (0xffffff) can never be produced", () => {
			mockRandom(0.9999999999);
			expect(randomColor0X()).toBe("0xffffff");
		});
	});

	describe("randomRGBColor", () => {
		it.each([
			[0, "rgb(0, 0, 0)"],
			[0.5, "rgb(128, 128, 128)"],
			[0.9999999, "rgb(255, 255, 255)"],
		])("returns %s → %s", (random, expected) => {
			mockRandom(random);
			expect(randomRGBColor()).toBe(expected);
		});

		it("returns three integer channels from 0 to 255", () => {
			for (let i = 0; i < 100; i++) {
				const match = randomRGBColor().match(/^rgb\((\d{1,3}), (\d{1,3}), (\d{1,3})\)$/);
				expect(match).not.toBeNull();
				match.slice(1).forEach((channel) => expect(Number(channel)).toBeLessThanOrEqual(255));
			}
		});
	});

	describe("randomRGBAColor", () => {
		it.each([
			[0, "rgba(0, 0, 0, 0.00000)"],
			[0.5, "rgba(128, 128, 128, 0.50000)"],
		])("returns %s → %s", (random, expected) => {
			mockRandom(random);
			expect(randomRGBAColor()).toBe(expected);
		});

		it("returns three integer channels from 0 to 255 and an alpha from 0 to 1 with 5 decimals", () => {
			for (let i = 0; i < 100; i++) {
				const match = randomRGBAColor().match(/^rgba\((\d{1,3}), (\d{1,3}), (\d{1,3}), ([01]\.\d{5})\)$/);
				expect(match).not.toBeNull();
				match.slice(1, 4).forEach((channel) => expect(Number(channel)).toBeLessThanOrEqual(255));
				expect(Number(match[4])).toBeLessThanOrEqual(1);
			}
		});
	});
});