import { Maths } from "./src/main";
const { division } = Maths;

describe("Maths/division.js", () => {
	it("returns 0 when no number is given", () => {
		expect(division()).toBe(0);
	});

	it.each([1, -7, 0])("returns the number itself when only %s is given", (number) => {
		expect(division(number)).toBe(number);
	});

	it.each([
		[[1, 2], 0.5],
		[[1000, 10], 100],
		[[-10, 2], -5],
		[[20, 10, 5], 0.4],
	])("division(...%j) returns %s", (numbers, expected) => {
		expect(division(...numbers)).toBe(expected);
	});

	it("divides from left to right", () => {
		// (100 / 2) / 5 = 10, while 100 / (2 / 5) would be 250
		expect(division(100, 2, 5)).toBe(10);
	});

	it("handles decimals and negative numbers (compared with a tolerance)", () => {
		expect(division(1, 2, -5, 2.4, -6.5, 0.5)).toBeCloseTo(0.012820512820512822, 10);
	});

	it("returns Infinity or -Infinity when dividing a non-zero number by 0", () => {
		expect(division(1, 0)).toBe(Infinity);
		expect(division(-1, 0)).toBe(-Infinity);
	});

	it("returns NaN for 0 divided by 0", () => {
		expect(division(0, 0)).toBeNaN();
	});
});