import { Maths } from "./src/main";
const { degreesToRadians, radiansToDegrees } = Maths;

describe("Maths/degreesToRadians.js", () => {
	it.each([
		[0, 0],
		[90, Math.PI / 2],
		[180, Math.PI],
		[360, 2 * Math.PI],
		[-90, -Math.PI / 2],
		[500, 8.726646259971648],
	])("degreesToRadians(%s) returns %s", (degrees, expected) => {
		expect(degreesToRadians(degrees)).toBeCloseTo(expected, 10);
	});

	it("is the inverse of radiansToDegrees", () => {
		expect(radiansToDegrees(degreesToRadians(123.4))).toBeCloseTo(123.4, 10);
	});
});