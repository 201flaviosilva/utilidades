import { Arrays } from "./src/main";
const { choice } = Arrays;

describe("Arrays/choice.js", () => {
	let spy;

	beforeEach(() => {
		spy = vitest.spyOn(global.Math, "random").mockReturnValue(0.1);
	});
	afterEach(() => {
		spy.mockRestore();
	});

	it("should return A", () => {
		expect(choice(["A", "B", "C"])).toBe("A");
	});

	it("should return 10", () => {
		expect(choice([10, 5, 123])).toBe(10);
	});

	it("should return the last item when Math.random is close to 1", () => {
		spy.mockReturnValue(0.99);
		expect(choice(["A", "B", "C"])).toBe("C");
	});

	it("should never return undefined for a non-empty array", () => {
		spy.mockRestore();
		const items = ["A", "B", "C"];
		for (let i = 0; i < 1000; i++) {
			expect(items).toContain(choice(items));
		}
	});
});