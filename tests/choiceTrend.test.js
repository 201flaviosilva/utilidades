import { choiceTrend } from "./src/main";

describe("choiceTrend.js", () => {
	const mockRandom = (value) => vi.spyOn(Math, "random").mockReturnValue(value);

	afterEach(() => {
		vi.restoreAllMocks();
	});

	describe("with the default probabilities [0.25, 0.5, 0.25]", () => {
		it.each([
			[0.1, 0],
			[0.25, 0],
			[0.26, 1],
			[0.5, 1],
			[0.75, 1],
			[0.76, 2],
			[0.99, 2],
		])("Math.random() = %s picks index %s", (random, expected) => {
			mockRandom(random);
			expect(choiceTrend()).toBe(expected);
		});
	});

	it.each([
		[[0.5, 0.5], 0.5, 0],
		[[0.5, 0.5], 0.51, 1],
		[[0.25, 0.75], 0.5, 1],
		[[0.1, 0.9], 0.05, 0],
		[[0.1, 0.9], 0.11, 1],
		[[1], 0.99, 0],
	])("choiceTrend(%j) with Math.random() = %s picks index %s", (options, random, expected) => {
		mockRandom(random);
		expect(choiceTrend(options)).toBe(expected);
	});

	it("returns undefined when the probabilities sum to less than the random value", () => {
		mockRandom(0.5);
		expect(choiceTrend([0.2, 0.2])).toBeUndefined();
	});

	it("returns undefined for an empty array", () => {
		mockRandom(0.5);
		expect(choiceTrend([])).toBeUndefined();
	});

	it("draws a single random number per call", () => {
		const spy = mockRandom(0.5);
		choiceTrend([0.1, 0.2, 0.7]);
		expect(spy).toHaveBeenCalledTimes(1);
	});

	it("follows the given probabilities", () => {
		const samples = 30000;
		const counts = [0, 0, 0];
		for (let i = 0; i < samples; i++) counts[choiceTrend([0.2, 0.3, 0.5])]++;

		expect(counts[0] / samples).toBeGreaterThan(0.17);
		expect(counts[0] / samples).toBeLessThan(0.23);
		expect(counts[1] / samples).toBeGreaterThan(0.27);
		expect(counts[1] / samples).toBeLessThan(0.33);
		expect(counts[2] / samples).toBeGreaterThan(0.47);
		expect(counts[2] / samples).toBeLessThan(0.53);
	});

	it.fails("known bug: picks an option with probability 0 when Math.random() returns exactly 0", () => {
		mockRandom(0);
		expect(choiceTrend([0, 1])).toBe(1);
	});
});