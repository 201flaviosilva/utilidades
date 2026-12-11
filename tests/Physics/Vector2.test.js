import { Maths, Physics } from "./src/main";
const { degreesToRadians } = Maths;
const { Vector2 } = Physics;

/**
 * Asserts both components exactly (Object.is per component through toEqual on a plain object).
 * Avoid inputs that produce -0, which toEqual distinguishes from 0.
 */
function expectXY(vector, x, y) {
	expect({ x: vector.x, y: vector.y }).toEqual({ x, y });
}

/** Asserts both components with a floating-point tolerance. */
function expectXYClose(vector, x, y, digits = 10) {
	expect(vector.x).toBeCloseTo(x, digits);
	expect(vector.y).toBeCloseTo(y, digits);
}

describe("Physics/Vector2.js", () => {
	afterEach(() => {
		vi.restoreAllMocks();
	});

	describe("constructor()", () => {
		it.each([
			["no arguments", [], 0, 0],
			["one number (used for both)", [5], 5, 5],
			["two numbers", [5, 10], 5, 10],
			["a negative x and a zero y", [-3, 0], -3, 0],
			["an object", [{ x: -11, y: 100 }], -11, 100],
			["an object with only x", [{ x: 3 }], 3, 0],
			["an object with only y", [{ y: 4 }], 0, 4],
			["an empty object", [{}], 0, 0],
			["an object with null components", [{ x: null, y: null }], 0, 0],
			["NaN components", [NaN, 4], 0, 4],
			["another Vector2", [new Vector2(7, 8)], 7, 8],
		])("creates the vector from %s", (_name, args, x, y) => {
			const vector = new Vector2(...args);
			expect(vector).toBeInstanceOf(Vector2);
			expectXY(vector, x, y);
		});

		it("copies the components of an object instead of keeping a reference to it", () => {
			const source = { x: 1, y: 2 };
			const vector = new Vector2(source);
			source.x = 99;
			expectXY(vector, 1, 2);
		});

		it("creates a new vector when given another Vector2", () => {
			const source = new Vector2(7, 8);
			expect(new Vector2(source)).not.toBe(source);
		});

		it.fails("known bug: new Vector2(null) throws a TypeError, although falsy values should become 0", () => {
			expectXY(new Vector2(null), 0, 0);
		});
	});

	describe("set()", () => {
		it.each([
			["no arguments", [], 0, 0],
			["one number (used for both)", [5], 5, 5],
			["two numbers", [5, 10], 5, 10],
			["an object", [{ x: -11, y: 100 }], -11, 100],
			["an object with only x", [{ x: 3 }], 3, 0],
			["an object with null components", [{ x: null, y: null }], 0, 0],
			["another Vector2", [new Vector2(-100, 55)], -100, 55],
			["an object and a second argument (the second is ignored)", [{ x: 1, y: 2 }, 50], 1, 2],
		])("sets the components from %s", (_name, args, x, y) => {
			const vector = new Vector2(30, 40);
			vector.set(...args);
			expectXY(vector, x, y);
		});

		it("does not change the object it copies from", () => {
			const source = new Vector2(3, 7);
			new Vector2(1, 2).set(source);
			expectXY(source, 3, 7);
		});

		it.fails("known bug: set(null) throws a TypeError, although falsy values should become 0", () => {
			expectXY(new Vector2(1, 2).set(null), 0, 0);
		});
	});

	describe("methods that change this vector return it (chainable)", () => {
		it.each([
			["set", [3, 4]],
			["add", [new Vector2(1, 1)]],
			["subtract", [new Vector2(1, 1)]],
			["scale", [2]],
			["multiply", [new Vector2(2, 2)]],
			["divide", [new Vector2(2, 2)]],
			["moveTowards", [new Vector2(5, 5), 0.5]],
			["normalize", []],
			["rotate", [1]],
			["toPrecision", [2]],
			["absolute", []],
			["negative", []],
			["negate", []],
			["invert", []],
		])("%s returns the same instance", (method, args) => {
			const vector = new Vector2(2, 5);
			expect(vector[method](...args)).toBe(vector);
		});

		it("supports chaining", () => {
			expectXY(new Vector2(1, 2).add(new Vector2(1, 1)).scale(2), 4, 6);
		});
	});

	describe("methods that take a vector do not change it", () => {
		it.each([
			["add", []],
			["subtract", []],
			["multiply", []],
			["divide", []],
			["dot", []],
			["moveTowards", [0.5]],
			["distance", []],
			["distanceSqr", []],
			["diferenceAngle", []],
			["equals", []],
		])("%s leaves the argument unchanged", (method, extraArgs) => {
			const argument = new Vector2(3, 7);
			new Vector2(2, 5)[method](argument, ...extraArgs);
			expectXY(argument, 3, 7);
		});
	});

	describe("query methods do not change this vector", () => {
		it.each([
			["clone", []],
			["dot", [new Vector2(3, 7)]],
			["magnitude", []],
			["magnitudeSqr", []],
			["distance", [new Vector2(3, 7)]],
			["distanceSqr", [new Vector2(3, 7)]],
			["diferenceAngle", [new Vector2(3, 7)]],
			["angle", []],
			["equals", [new Vector2(3, 7)]],
			["toString", []],
		])("%s leaves this vector unchanged", (method, args) => {
			const vector = new Vector2(2, 5);
			vector[method](...args);
			expectXY(vector, 2, 5);
		});
	});

	describe("clone()", () => {
		it("returns a new Vector2 with the same components", () => {
			const vector = new Vector2(1, 2);
			const copy = vector.clone();
			expect(copy).toBeInstanceOf(Vector2);
			expect(copy).not.toBe(vector);
			expectXY(copy, 1, 2);
		});

		it("returns an independent copy", () => {
			const vector = new Vector2(1, 2);
			vector.clone().set(50, 60);
			expectXY(vector, 1, 2);
		});
	});

	describe("add()", () => {
		it("adds each component to the matching component", () => {
			expectXY(new Vector2(1, 2).add(new Vector2(10, 20)), 11, 22);
		});

		it("works with negative components", () => {
			expectXY(new Vector2(1, 2).add(new Vector2(-4, -6)), -3, -4);
		});
	});

	describe("subtract()", () => {
		it("subtracts the given vector from this vector (this - given)", () => {
			expectXY(new Vector2(10, 20).subtract(new Vector2(1, 2)), 9, 18);
		});

		it("gives the vector from a to b with b.clone().subtract(a)", () => {
			const a = new Vector2(10, 5);
			const b = new Vector2(5, 10);
			expectXY(b.clone().subtract(a), -5, 5);
		});
	});

	describe("scale()", () => {
		it.each([
			[3, 3, 6],
			[-2, -2, -4],
			[0.5, 0.5, 1],
			[0, 0, 0],
		])("scale(%d) multiplies both components", (factor, x, y) => {
			expectXY(new Vector2(1, 2).scale(factor), x, y);
		});

		it("defaults to a factor of 1", () => {
			expectXY(new Vector2(1, 2).scale(), 1, 2);
		});
	});

	describe("multiply()", () => {
		it("multiplies component by component", () => {
			expectXY(new Vector2(2, 3).multiply(new Vector2(4, 5)), 8, 15);
		});
	});

	describe("divide()", () => {
		it("divides component by component", () => {
			expectXY(new Vector2(8, 15).divide(new Vector2(4, 5)), 2, 3);
		});

		it("gives Infinity when dividing a non-zero component by 0", () => {
			expectXY(new Vector2(1, -1).divide(new Vector2(0, 0)), Infinity, -Infinity);
		});

		it("gives NaN when dividing 0 by 0", () => {
			const vector = new Vector2(0, 6).divide(new Vector2(0, 3));
			expect(vector.x).toBeNaN();
			expect(vector.y).toBe(2);
		});
	});

	describe("dot()", () => {
		it("returns x1 * x2 + y1 * y2", () => {
			expect(new Vector2(2, 3).dot(new Vector2(4, 5))).toBe(23);
		});

		it("is commutative", () => {
			const a = new Vector2(2, 3);
			const b = new Vector2(-4, 5);
			expect(a.dot(b)).toBe(b.dot(a));
		});

		it("returns 0 for perpendicular vectors", () => {
			expect(new Vector2(1, 0).dot(new Vector2(0, 1))).toBe(0);
		});

		it("is negative for opposite directions", () => {
			expect(new Vector2(1, 2).dot(new Vector2(-1, -2))).toBe(-5);
		});
	});

	describe("moveTowards()", () => {
		it("moves the given fraction of the distance to the target", () => {
			expectXY(new Vector2(0, 0).moveTowards(new Vector2(10, 20), 0.25), 2.5, 5);
			expectXY(new Vector2(10, 5).moveTowards(new Vector2(5, 10), 0.5), 7.5, 7.5);
		});

		it("moves onto the target by default (step = 1)", () => {
			expectXY(new Vector2(10, 5).moveTowards(new Vector2(5, 10)), 5, 10);
		});

		it("moves towards (0, 0) when no target is given", () => {
			expectXY(new Vector2(10, 5).moveTowards(), 0, 0);
		});

		it.each([
			["0 does not move", 0, 10, 5],
			["below 0 is clamped to 0", -100, 10, 5],
			["1 moves onto the target", 1, 5, 10],
			["above 1 is clamped to 1", 100, 5, 10],
		])("a step of %s", (_name, step, x, y) => {
			expectXY(new Vector2(10, 5).moveTowards(new Vector2(5, 10), step), x, y);
		});
	});

	describe("magnitude()", () => {
		it.each([
			[0, 0, 0],
			[3, 4, 5],
			[-3, -4, 5],
			[1, 1, Math.SQRT2],
			[5, 10, 11.180339887498949],
		])("(%d, %d) has length %d", (x, y, expected) => {
			expect(new Vector2(x, y).magnitude()).toBeCloseTo(expected, 10);
		});
	});

	describe("magnitudeSqr()", () => {
		it.each([
			[0, 0, 0],
			[3, 4, 25],
			[-3, 4, 25],
			[1, 1, 2],
			[5, 10, 125],
		])("(%d, %d) has squared length %d", (x, y, expected) => {
			expect(new Vector2(x, y).magnitudeSqr()).toBe(expected);
		});

		it("is the square of magnitude()", () => {
			const vector = new Vector2(1000, 123);
			expect(vector.magnitudeSqr()).toBeCloseTo(vector.magnitude() ** 2, 6);
		});
	});

	describe("distance()", () => {
		it("returns the euclidean distance between the two points", () => {
			expect(new Vector2(1, 2).distance(new Vector2(4, 6))).toBe(5);
			expect(new Vector2(5, 10).distance(new Vector2(100, 20))).toBeCloseTo(95.524865872714, 10);
		});

		it("is the same in both directions", () => {
			const a = new Vector2(1, 2);
			const b = new Vector2(-7, 11);
			expect(a.distance(b)).toBe(b.distance(a));
		});

		it("returns 0 for the same point", () => {
			expect(new Vector2(3, -4).distance(new Vector2(3, -4))).toBe(0);
		});

		it("measures from (0, 0) when no vector is given", () => {
			expect(new Vector2(5, 10).distance()).toBeCloseTo(11.180339887498949, 10);
		});
	});

	describe("distanceSqr()", () => {
		it("returns the squared distance between the two points", () => {
			expect(new Vector2(1, 2).distanceSqr(new Vector2(4, 6))).toBe(25);
			expect(new Vector2(5, 10).distanceSqr(new Vector2(100, 20))).toBe(9125);
		});

		it("measures from (0, 0) when no vector is given", () => {
			expect(new Vector2(5, 10).distanceSqr()).toBe(125);
		});
	});

	describe("normalize()", () => {
		it.each([
			[3, 4, 0.6, 0.8],
			[0, -5, 0, -1],
			[5, 10, 0.4472135954999579, 0.8944271909999159],
			[1000, 123, 0.9925202644900105, 0.1220799925322713],
		])("(%d, %d) becomes (%d, %d)", (x, y, expectedX, expectedY) => {
			expectXYClose(new Vector2(x, y).normalize(), expectedX, expectedY);
		});

		it("gives a vector of length 1", () => {
			expect(new Vector2(-7, 24).normalize().magnitude()).toBeCloseTo(1, 10);
		});

		it("keeps the zero vector at (0, 0) instead of producing NaN", () => {
			expectXY(Vector2.zero().normalize(), 0, 0);
		});

		it("turns a vector shorter than 1e-9 into (0, 0)", () => {
			expectXY(new Vector2(1e-10, 0).normalize(), 0, 0);
		});
	});

	describe("diferenceAngle()", () => {
		it.each([
			["to the right", 10, 0, 0],
			["down (positive y)", 0, 10, 90],
			["to the left", -10, 0, 180],
			["up (negative y)", 0, -10, -90],
			["diagonally", 90, 90, 45],
		])("returns the angle of the line from this vector to a target %s", (_name, x, y, expected) => {
			expect(Vector2.zero().diferenceAngle(new Vector2(x, y))).toBeCloseTo(expected, 10);
		});

		it("measures from this vector to the target, not the other way round", () => {
			const a = new Vector2(0, 0);
			const b = new Vector2(1, 1);
			expect(a.diferenceAngle(b)).toBeCloseTo(45, 10);
			expect(b.diferenceAngle(a)).toBeCloseTo(-135, 10);
		});

		it("uses the offset between the two vectors", () => {
			expect(new Vector2(1000, 123).diferenceAngle(new Vector2(5, 10))).toBeCloseTo(-173.52080244507272, 10);
		});

		it("returns 0 for the same point", () => {
			expect(new Vector2(5, 10).diferenceAngle(new Vector2(5, 10))).toBe(0);
		});
	});

	describe("angle()", () => {
		it.each([
			[1, 0, 0],
			[1, 1, 45],
			[0, 1, 90],
			[-1, 0, 180],
			[0, -1, 270],
			[3, -3, 315],
			[5, 10, 63.43494882292201],
			[-5, -10, 243.434948822922],
		])("(%d, %d) has an angle of %d degrees", (x, y, expected) => {
			expect(new Vector2(x, y).angle()).toBeCloseTo(expected, 10);
		});

		it("returns 0 for the zero vector", () => {
			expect(Vector2.zero().angle()).toBe(0);
		});

		it("is never negative", () => {
			expect(new Vector2(1, -0.001).angle()).toBeGreaterThan(359);
		});
	});

	describe("rotate()", () => {
		it("rotates by the given angle in radians", () => {
			expectXYClose(new Vector2(1, 0).rotate(Math.PI / 2), 0, 1);
			expectXYClose(new Vector2(1, 2).rotate(Math.PI), -1, -2);
			expectXYClose(new Vector2(5, 10).rotate(degreesToRadians(45)), -3.5355339059327378, 10.606601717798213);
		});

		it("rotates the other way with a negative angle", () => {
			expectXYClose(new Vector2(0, 1).rotate(-Math.PI / 2), 1, 0);
		});

		it("keeps the length of the vector", () => {
			expect(new Vector2(3, 4).rotate(1.234).magnitude()).toBeCloseTo(5, 10);
		});

		it("does not rotate by default", () => {
			expectXY(new Vector2(3, 4).rotate(), 3, 4);
		});
	});

	describe("toPrecision()", () => {
		it("rounds to 1 decimal place by default", () => {
			expectXY(new Vector2(1.26, 5.123456).toPrecision(), 1.3, 5.1);
		});

		it("rounds to the given number of decimal places", () => {
			expectXY(new Vector2(1.234, 5.123456).toPrecision(2), 1.23, 5.12);
			expectXY(new Vector2(1.0987654321, 10).toPrecision(5), 1.09877, 10);
		});

		it("rounds to integers with a precision of 0", () => {
			expectXY(new Vector2(1.6, -2.4).toPrecision(0), 2, -2);
		});
	});

	describe("equals()", () => {
		it.each([
			["the same components", 5, 10, true],
			["swapped components", 10, 5, false],
			["a different x", 6, 10, false],
			["a different y", 5, 11, false],
		])("compared with %s returns %s", (_name, x, y, expected) => {
			expect(new Vector2(5, 10).equals(new Vector2(x, y))).toBe(expected);
		});

		it("returns true when compared with itself", () => {
			const vector = new Vector2(5, 10);
			expect(vector.equals(vector)).toBe(true);
		});
	});

	describe("toString()", () => {
		it.each([
			[5, 10, "[5; 10]"],
			[0, 0, "[0; 0]"],
			[-1.5, 2, "[-1.5; 2]"],
		])("(%d, %d) gives %s", (x, y, expected) => {
			expect(new Vector2(x, y).toString()).toBe(expected);
		});
	});

	describe("absolute()", () => {
		it.each([
			[-5, 10, 5, 10],
			[3, -4, 3, 4],
			[-5, -0, 5, 0],
			[2, 7, 2, 7],
		])("(%d, %d) becomes (%d, %d)", (x, y, expectedX, expectedY) => {
			expectXY(new Vector2(x, y).absolute(), expectedX, expectedY);
		});
	});

	describe("negative()", () => {
		it.each([
			[-5, 10, -5, -10],
			[3, -4, -3, -4],
			[2, 7, -2, -7],
			[-2, -7, -2, -7],
		])("(%d, %d) becomes (%d, %d)", (x, y, expectedX, expectedY) => {
			expectXY(new Vector2(x, y).negative(), expectedX, expectedY);
		});
	});

	describe("negate()", () => {
		it.each([
			[-5, 10, 5, -10],
			[1, -2, -1, 2],
			[3, 4, -3, -4],
		])("(%d, %d) becomes (%d, %d)", (x, y, expectedX, expectedY) => {
			expectXY(new Vector2(x, y).negate(), expectedX, expectedY);
		});

		it("gives back the original vector when applied twice", () => {
			expectXY(new Vector2(1, -2).negate().negate(), 1, -2);
		});
	});

	describe("invert()", () => {
		it.each([
			[-5, 10, 10, -5],
			[1, 2, 2, 1],
			[5, 5, 5, 5],
		])("(%d, %d) becomes (%d, %d)", (x, y, expectedX, expectedY) => {
			expectXY(new Vector2(x, y).invert(), expectedX, expectedY);
		});

		it("gives back the original vector when applied twice", () => {
			expectXY(new Vector2(1, 2).invert().invert(), 1, 2);
		});
	});

	describe("static shorthands", () => {
		it.each([
			["zero", 0, 0],
			["one", 1, 1],
			["positiveInfinity", Infinity, Infinity],
			["negativeInfinity", -Infinity, -Infinity],
			["up", 0, -1],
			["down", 0, 1],
			["left", -1, 0],
			["right", 1, 0],
		])("%s() returns (%d, %d)", (name, x, y) => {
			const vector = Vector2[name]();
			expect(vector).toBeInstanceOf(Vector2);
			expectXY(vector, x, y);
		});

		it.each(["zero", "one", "up", "down", "left", "right"])("%s() returns a new vector on every call", (name) => {
			const first = Vector2[name]();
			expect(Vector2[name]()).not.toBe(first);
			first.set(50, 60);
			expect(Vector2[name]().x).not.toBe(50);
		});
	});

	describe("random()", () => {
		it("uses one Math.random() value per component, x first", () => {
			const spy = vi.spyOn(Math, "random").mockReturnValueOnce(0.25).mockReturnValueOnce(0.75);
			const vector = Vector2.random();
			expect(vector).toBeInstanceOf(Vector2);
			expectXY(vector, 0.25, 0.75);
			expect(spy).toHaveBeenCalledTimes(2);
		});

		it("returns components from 0 (included) to 1 (excluded)", () => {
			vi.spyOn(Math, "random").mockReturnValueOnce(0).mockReturnValueOnce(0.9999999);
			expectXY(Vector2.random(), 0, 0.9999999);
		});

		it("is not normalized", () => {
			vi.spyOn(Math, "random").mockReturnValue(0.1);
			expect(Vector2.random().magnitude()).toBeCloseTo(Math.hypot(0.1, 0.1), 10);
		});
	});
});