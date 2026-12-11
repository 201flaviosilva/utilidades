import { Maths } from "./src/main";
const { negative } = Maths;

describe("Maths/negative.js", () => {
	it.each([
		[10, -10],
		[2.5, -2.5],
		[-5, -5],
		[Infinity, -Infinity],
		[-Infinity, -Infinity],
	])("negative(%s) returns %s", (number, expected) => {
		expect(negative(number)).toBe(expected);
	});

	it("returns positive 0 for 0 and -0", () => {
		expect(Object.is(negative(0), 0)).toBe(true);
		expect(Object.is(negative(-0), 0)).toBe(true);
	});

	it("returns NaN for NaN", () => {
		expect(negative(NaN)).toBeNaN();
	});
});