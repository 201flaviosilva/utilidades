import { Maths } from "./src/main";
const { isNarcissisticNumber } = Maths;

describe("Maths/isNarcissisticNumber.js", () => {
	it.each([0, 1, 5, 9, 153, 370, 371, 407, 1634, 8208, 9474, 54748])("returns true for %s", (n) => {
		expect(isNarcissisticNumber(n)).toBe(true);
	});

	it.each([10, 100, 324, 435, 3248, 4328, 9475])("returns false for %s", (n) => {
		expect(isNarcissisticNumber(n)).toBe(false);
	});

	it.each([-153, -1, 1.5])("returns false for a negative or non-integer number: %s", (n) => {
		expect(isNarcissisticNumber(n)).toBe(false);
	});
});