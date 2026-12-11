import { Maths } from "./src/main";
const { degreesToRadians, radiansToDegrees } = Maths;

describe("Maths/radiansToDegrees.js", () => {
	it.each([
		[0, 0],
		[Math.PI / 4, 45],
		[Math.PI / 2, 90],
		[Math.PI, 180],
		[-Math.PI / 2, -90],
		[1.58, 90.52733163067008],
		[2.5, 143.2394487827058],
	])("radiansToDegrees(%s) returns %s", (radians, expected) => {
		expect(radiansToDegrees(radians)).toBeCloseTo(expected, 10);
	});

	it("is the inverse of degreesToRadians", () => {
		expect(degreesToRadians(radiansToDegrees(1.234))).toBeCloseTo(1.234, 10);
	});
});