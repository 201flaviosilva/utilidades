import { Maths } from "./src/main";
const { roundNumber } = Maths;

describe("Maths/roundNumber.js", () => {
	it.each([
		[10.5678, 2, 10.57],
		[10.5678, 1, 10.6],
		[10.5678, 0, 11],
		[-10.5678, 2, -10.57],
		[1.23456, 3, 1.235],
		[1.4, 0, 1],
	])("roundNumber(%s, %s) returns %s", (num, decimals, expected) => {
		expect(roundNumber(num, decimals)).toBe(expected);
	});

	it("rounds to 2 decimals by default", () => {
		expect(roundNumber(10.5678)).toBe(10.57);
	});

	it.each([
		[10.5, 2],
		[10.5, 1],
		[1.25, 2],
		[10, 2],
		[10, 0],
		[-3, 0],
	])("returns %s unchanged with maxOfDecimals %s", (num, decimals) => {
		expect(roundNumber(num, decimals)).toBe(num);
	});

	it.each([["not a number"], [null], [undefined], ["1.5"]])("throws a TypeError when num is %j", (num) => {
		expect(() => roundNumber(num)).toThrow(TypeError);
		expect(() => roundNumber(num)).toThrow("The `num` parameter must be a number");
	});

	it.each([["2"], [null]])("throws a TypeError when maxOfDecimals is %j", (decimals) => {
		expect(() => roundNumber(10.5, decimals)).toThrow(TypeError);
		expect(() => roundNumber(10.5, decimals)).toThrow("The `maxOfDecimals` parameter must be a number");
	});

	it("throws a RangeError when maxOfDecimals is lower than 0", () => {
		expect(() => roundNumber(10.5, -1)).toThrow(RangeError);
		expect(() => roundNumber(10.5, -1)).toThrow("The `maxOfDecimals` parameter must be greater than or equal to 0");
	});

	it.fails("known bug: numbers written in exponent notation are not rounded", () => {
		expect(roundNumber(1e-7)).toBe(0);
	});
});