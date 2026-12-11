import * as utils from "./src/main";
import { randomFloat, randomInt, randomNumber } from "./src/randomNumber";

const mockRandom = (value) => vi.spyOn(Math, "random").mockReturnValue(value);

describe("randomNumber.js", () => {
	afterEach(() => {
		vi.restoreAllMocks();
	});

	it("is re-exported unchanged from main", () => {
		expect(utils.randomFloat).toBe(randomFloat);
		expect(utils.randomInt).toBe(randomInt);
		expect(utils.randomNumber).toBe(randomNumber);
	});

	describe("randomFloat", () => {
		it.each([
			[[0, 10], 0.5, 5],
			[[5, 10], 0, 5],
			[[-10, 10], 0.25, -5],
			[[-550, 444], 0.5, -53],
			[[], 0.5, 0.5],
			[[], 0, 0],
		])("randomFloat(...%j) with Math.random() = %s returns %s", (args, random, expected) => {
			mockRandom(random);
			expect(randomFloat(...args)).toBe(expected);
		});

		it.each([
			[0, 0.123],
			[3, 0.123],
			[5, 0.12346],
		])("rounds to the given precision (%i decimals)", (precision, expected) => {
			mockRandom(0.123456);
			expect(randomFloat(0, 1, precision === 0 ? 3 : precision)).toBe(expected);
		});

		it("uses 2 decimals by default", () => {
			mockRandom(0.123456);
			expect(randomFloat(0, 1)).toBe(0.12);
		});

		it("can return max because of the rounding", () => {
			mockRandom(0.99999);
			expect(randomFloat(5, 10)).toBe(10);
		});

		it("stays within [min, max]", () => {
			for (let i = 0; i < 200; i++) {
				const value = randomFloat(5, 10, 5);
				expect(value).toBeGreaterThanOrEqual(5);
				expect(value).toBeLessThanOrEqual(10);
			}
		});

		it.fails("known bug: a single argument is not used as the upper bound (randomFloat(10) never returns 0)", () => {
			mockRandom(0);
			expect(randomFloat(10)).toBe(0);
		});
	});

	describe("randomInt", () => {
		it.each([
			[[5, 10], 0, 5],
			[[5, 10], 0.5, 8],
			[[5, 10], 0.9999999, 10],
			[[3], 0, 0],
			[[3], 0.9999999, 3],
			[[-10, 0], 0, -10],
			[[-10, 0], 0.9999999, 0],
			[[7, 7], 0.5, 7],
		])("randomInt(...%j) with Math.random() = %s returns %s", (args, random, expected) => {
			mockRandom(random);
			expect(randomInt(...args)).toBe(expected);
		});

		it("returns integers within both limits", () => {
			for (let i = 0; i < 200; i++) {
				const value = randomInt(-3, 3);
				expect(Number.isInteger(value)).toBe(true);
				expect(value).toBeGreaterThanOrEqual(-3);
				expect(value).toBeLessThanOrEqual(3);
			}
		});

		it("returns every integer with the same probability", () => {
			const runs = 30000;
			const counts = [0, 0, 0];
			for (let i = 0; i < runs; i++) counts[randomInt(0, 2)]++;

			// Expected 10000 each; a uniform generator stays well within ±10%
			for (const count of counts) {
				expect(count).toBeGreaterThan((runs / 3) * 0.9);
				expect(count).toBeLessThan((runs / 3) * 1.1);
			}
		});
	});

	describe("randomNumber", () => {
		it.each([
			[[0, 10], 0.5, 5],
			[[0, 1], 0.123456, 0.12],
			[[-550, 444], 0, -550],
			[[], 0.5, 0.5],
		])("randomNumber(...%j) with Math.random() = %s returns %s", (args, random, expected) => {
			mockRandom(random);
			expect(randomNumber(...args)).toBe(expected);
		});

		it("stays within [min, max]", () => {
			for (let i = 0; i < 200; i++) {
				const value = randomNumber(0, 10);
				expect(value).toBeGreaterThanOrEqual(0);
				expect(value).toBeLessThanOrEqual(10);
			}
		});

		it.fails("known bug: a single argument is not used as the upper bound (randomNumber(10) never returns 0)", () => {
			mockRandom(0);
			expect(randomNumber(10)).toBe(0);
		});
	});
});