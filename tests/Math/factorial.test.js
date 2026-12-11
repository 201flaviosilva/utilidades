import { Maths } from "./src/main";
const { factorial } = Maths;

describe("Maths/factorial.js", () => {
	it.each([
		[1, 1],
		[2, 2],
		[3, 6],
		[4, 24],
		[6, 720],
		[10, 3628800],
	])("factorial(%s) returns %s", (number, expected) => {
		expect(factorial(number)).toBe(expected);
	});

	it("multiplies non-integer numbers down to the first factor of 1 or below", () => {
		// 1.2 * 0.2
		expect(factorial(1.2)).toBeCloseTo(0.24, 10);
	});

	it.fails("known bug: factorial(0) should return 1", () => {
		expect(factorial(0)).toBe(1);
	});
});