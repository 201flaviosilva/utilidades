/**
 * An object with optional `x` and `y` components, used to build or set a {@link Vector2}.
 *
 * @typedef {Object} Vector2Like
 * @property {number} [x] - The x component.
 * @property {number} [y] - The y component.
 */

import { clamp } from "../Maths/clamp.js";
import { negative } from "../Maths/negative.js";
import { radiansToDegrees } from "../Maths/radiansToDegrees.js";

/**
 * @class
 * @classdesc
 * A two-dimensional vector (or point) with `x` and `y` components.
 *
 * Most methods **change this vector** and return it, so calls can be chained:
 * use `clone()` first to keep the original. Methods that take another vector
 * accept any `Vector2`.
 *
 * Code adapted from {@link https://gist.github.com/Dalimil/3daf2a0c531d7d030deb37a7bfeff454}
 * @see {@link https://gist.github.com/Dalimil/3daf2a0c531d7d030deb37a7bfeff454}
 * @see {@link https://github.com/photonstorm/phaser/blob/v3.51.0/src/math/Vector2.js}
 * @see {@link https://docs.unity3d.com/ScriptReference/Vector2.html}
 *
 * @param {number|Vector2Like} [x=0] - The x component, or an object whose `x` and `y` are copied.
 * @param {number} [y=x] - The y component; defaults to `x`.
 *
 * @example new Vector2(56, 78); // (56, 78)
 * @example new Vector2(3); // (3, 3)
 * @example new Vector2({ x: 1, y: 2 }); // (1, 2)
 * @example Vector2.zero(); // (0, 0)
 *
 * @property {number} x - The x component.
 * @property {number} y - The y component.
 *
 * @constructor
 */
export class Vector2 {
	constructor(x = 0, y = x) {
		/** @type {number} */
		this.x = 0;
		/** @type {number} */
		this.y = 0;

		this.set(x, y);
	}

	/**
	 * Sets the x and y components of this vector.
	 *
	 * Accepts two numbers, one number (used for both components) or an object with `x` and `y`.
	 * Missing or falsy values (including `NaN`) become `0`.
	 *
	 * @example new Vector2(1, 2).set(3, 4); // (3, 4)
	 * @example new Vector2(1, 2).set(5); // (5, 5)
	 * @example new Vector2(1, 2).set({ x: 5, y: -10 }); // (5, -10)
	 * @example new Vector2(1, 2).set(new Vector2(-100, 55)); // (-100, 55)
	 *
	 * @param {number|Vector2Like} [x=0] - The new x component, or an object whose `x` and `y` are copied.
	 * @param {number} [y=x] - The new y component; defaults to `x`.
	 * @returns {Vector2} This vector.
	 * @memberof Vector2
	 */
	set(x = 0, y = x) {
		if (typeof x === "object") {
			this.x = x.x || 0;
			this.y = x.y || 0;
		} else {
			this.x = x || 0;
			this.y = y || 0;
		}

		return this;
	}

	/**
	 * Returns a new vector with the same components as this one.
	 *
	 * @example new Vector2(1, 2).clone(); // (1, 2)
	 *
	 * @returns {Vector2} A new vector.
	 * @memberof Vector2
	 */
	clone() { return new Vector2(this.x, this.y); }

	/**
	 * Adds the components of the given vector to this vector.
	 *
	 * @example new Vector2(1, 2).add(new Vector2(10)); // (11, 12)
	 *
	 * @param {Vector2} vector - The vector to add.
	 * @returns {Vector2} This vector.
	 * @memberof Vector2
	 */
	add(vector) {
		this.x += vector.x;
		this.y += vector.y;

		return this;
	}

	/**
	 * Subtracts the components of the given vector from this vector.
	 *
	 * `b.clone().subtract(a)` gives the vector that goes from `a` to `b`.
	 *
	 * @example new Vector2(1, 2).subtract(new Vector2(10)); // (-9, -8)
	 * @example new Vector2(10, 5).subtract(new Vector2(5, 10)); // (5, -5)
	 *
	 * @param {Vector2} vector - The vector to subtract.
	 * @returns {Vector2} This vector.
	 * @memberof Vector2
	 */
	subtract(vector) {
		this.x -= vector.x;
		this.y -= vector.y;

		return this;
	}

	/**
	 * Multiplies both components of this vector by a number.
	 *
	 * @example new Vector2(1, 2).scale(2); // (2, 4)
	 *
	 * @param {number} [value=1] - The scale factor.
	 * @returns {Vector2} This vector.
	 * @memberof Vector2
	 */
	scale(value = 1) {
		this.x *= value;
		this.y *= value;

		return this;
	}

	/**
	 * Multiplies the components of this vector by the components of the given vector (component-wise).
	 *
	 * @example new Vector2(1, 2).multiply(new Vector2(10)); // (10, 20)
	 *
	 * @param {Vector2} vector2 - The vector to multiply by.
	 * @returns {Vector2} This vector.
	 * @memberof Vector2
	 */
	multiply(vector2) {
		this.x *= vector2.x;
		this.y *= vector2.y;

		return this;
	}

	/**
	 * Divides the components of this vector by the components of the given vector (component-wise).
	 *
	 * Dividing by a `0` component gives `Infinity` or `NaN`, like a normal division.
	 *
	 * @example new Vector2(10, 5).divide(new Vector2(5)); // (2, 1)
	 *
	 * @param {Vector2} vector2 - The vector to divide by.
	 * @returns {Vector2} This vector.
	 * @memberof Vector2
	 */
	divide(vector2) {
		this.x /= vector2.x;
		this.y /= vector2.y;

		return this;
	}

	/**
	 * Returns the dot product of this vector and the given vector.
	 *
	 * @example new Vector2(10, 5).dot(new Vector2(5)); // 75
	 *
	 * @param {Vector2} vector - The other vector.
	 * @returns {number} The dot product.
	 * @memberof Vector2
	 */
	dot(vector) { return (this.x * vector.x + this.y * vector.y); }

	/**
	 * Moves this vector towards a target by a fraction of the distance between them (linear interpolation).
	 *
	 * `step` is clamped between `0` (does not move) and `1` (moves onto the target).
	 *
	 * @example new Vector2(5, 10).moveTowards(); // (0, 0)
	 * @example new Vector2(5, 10).moveTowards(new Vector2(5, 10)); // (5, 10)
	 * @example new Vector2(0, 0).moveTowards(new Vector2(10, 20), 0.5); // (5, 10)
	 *
	 * @param {Vector2} [target=Vector2.zero()] - The vector to move towards. Not changed.
	 * @param {number} [step=1] - The fraction of the distance to move, from `0` to `1`.
	 * @returns {Vector2} This vector.
	 * @memberof Vector2
	 */
	moveTowards(target = Vector2.zero(), step = 1) {
		step = clamp(step, 0, 1);

		const diff = target.clone().subtract(this);
		const diffSteep = diff.scale(step);
		return this.add(diffSteep);
	}

	/**
	 * Returns the length (magnitude) of this vector.
	 *
	 * @example new Vector2(0).magnitude(); // 0
	 * @example new Vector2(1).magnitude(); // 1.4142135623730951
	 * @example new Vector2(2).magnitude(); // 2.8284271247461903
	 * @example new Vector2(5, 10).magnitude(); // 11.180339887498949
	 *
	 * @returns {number} The length of the vector.
	 * @memberof Vector2
	 */
	magnitude() { return Math.sqrt(this.magnitudeSqr()); }

	/**
	 * Returns the squared length of this vector. Faster than `magnitude()` when only comparing lengths.
	 *
	 * @example new Vector2(0).magnitudeSqr(); // 0
	 * @example new Vector2(1).magnitudeSqr(); // 2
	 * @example new Vector2(2).magnitudeSqr(); // 8
	 * @example new Vector2(5, 10).magnitudeSqr(); // 125
	 *
	 * @returns {number} The squared length of the vector.
	 * @memberof Vector2
	 */
	magnitudeSqr() { return (this.x * this.x + this.y * this.y); }

	/**
	 * Returns the distance between this vector and the given vector.
	 *
	 * @example new Vector2(5, 10).distance(); // 11.180339887498949
	 * @example new Vector2(5, 10).distance(new Vector2(100, 20)); // 95.524865872714
	 *
	 * @param {Vector2} [vector=Vector2.zero()] - The other vector.
	 * @returns {number} The distance between the two vectors.
	 * @memberof Vector2
	 */
	distance(vector = Vector2.zero()) { return Math.sqrt(this.distanceSqr(vector)); }

	/**
	 * Returns the squared distance between this vector and the given vector. Faster than `distance()` when only comparing distances.
	 *
	 * @example new Vector2(5, 10).distanceSqr(); // 125
	 * @example new Vector2(5, 10).distanceSqr(new Vector2(100, 20)); // 9125
	 *
	 * @param {Vector2} [vector=Vector2.zero()] - The other vector.
	 * @returns {number} The squared distance between the two vectors.
	 * @memberof Vector2
	 */
	distanceSqr(vector = Vector2.zero()) {
		const deltaX = this.x - vector.x;
		const deltaY = this.y - vector.y;
		return (deltaX * deltaX + deltaY * deltaY);
	}

	/**
	 * Scales this vector to a length of 1, keeping its direction. A zero vector stays `(0, 0)`.
	 *
	 * @example new Vector2(5, 10).normalize(); // (0.4472135954999579, 0.8944271909999159)
	 * @example new Vector2(1000, 123).normalize(); // (0.9925202644900105, 0.1220799925322713)
	 * @example Vector2.zero().normalize(); // (0, 0)
	 *
	 * @returns {Vector2} This vector.
	 * @memberof Vector2
	 */
	normalize() {
		const mag = this.magnitude();

		if (Math.abs(mag) < 1e-9) {
			this.x = 0;
			this.y = 0;
		} else {
			this.x /= mag;
			this.y /= mag;
		}

		return this;
	}

	/**
	 * Returns the angle, in degrees, of the line from this vector to the given vector, measured from the positive x axis.
	 *
	 * The result is in the range `-180` to `180`.
	 *
	 * @example new Vector2(5, 10).diferenceAngle(new Vector2(5, 10)); // 0
	 * @example new Vector2(1000, 123).diferenceAngle(new Vector2(5, 10)); // -173.52080244507272
	 * @example Vector2.zero().diferenceAngle(new Vector2(90, 90)); // 45
	 *
	 * @param {Vector2} target - The vector the line points to.
	 * @returns {number} The angle, in degrees.
	 * @memberof Vector2
	 */
	diferenceAngle(target) {
		return radiansToDegrees(Math.atan2(target.y - this.y, target.x - this.x));
	}

	/**
	 * Returns the angle, in degrees, between this vector and the positive x axis.
	 *
	 * The result is in the range `0` to `360`.
	 *
	 * @see {@link https://github.com/photonstorm/phaser/blob/v3.51.0/src/math/Vector2.js#L215}
	 *
	 * @example new Vector2(1, 0).angle(); // 0
	 * @example new Vector2(0, 1).angle(); // 90
	 *
	 * @returns {number} The angle, in degrees.
	 * @memberof Vector2
	 */
	angle() {
		let angle = Math.atan2(this.y, this.x);
		if (angle < 0) angle += 2 * Math.PI;
		return radiansToDegrees(angle);
	}

	/**
	 * Rotates this vector around the origin by an angle in radians.
	 *
	 * @example new Vector2(1, 0).rotate(Math.PI / 2); // (6.123233995736766e-17, 1) (≈ (0, 1))
	 *
	 * @param {number} [radians=0] - The angle to rotate, in radians.
	 * @returns {Vector2} This vector.
	 * @memberof Vector2
	 */
	rotate(radians = 0) {
		const cos = Math.cos(radians);
		const sin = Math.sin(radians);
		const x = this.x * cos - this.y * sin;
		const y = this.x * sin + this.y * cos;
		return this.set(x, y);
	}

	/**
	 * Rounds both components of this vector to the given number of decimal places (with `Number.prototype.toFixed`).
	 *
	 * @example new Vector2(1.234, 5.123456).toPrecision(2); // (1.23, 5.12)
	 * @example new Vector2(1.26, 5.123456).toPrecision(); // (1.3, 5.1)
	 *
	 * @param {number} [precision=1] - The number of decimal places.
	 * @returns {Vector2} This vector.
	 * @memberof Vector2
	 */
	toPrecision(precision = 1) {
		this.x = Number(this.x.toFixed(precision));
		this.y = Number(this.y.toFixed(precision));
		return this;
	}

	/**
	 * Checks if the given vector has exactly the same components as this vector.
	 *
	 * @example new Vector2(5, 10).equals(new Vector2(5, 10)); // true
	 * @example new Vector2(10, 5).equals(new Vector2(5, 10)); // false
	 *
	 * @param {Vector2} vector - The vector to compare.
	 * @returns {boolean} `true` if both components are strictly equal.
	 * @memberof Vector2
	 */
	equals(vector) { return this.x === vector.x && this.y === vector.y }

	/**
	 * Returns this vector as a string, in the format `[x; y]`.
	 *
	 * @example new Vector2(1, 2).toString(); // "[1; 2]"
	 *
	 * @returns {string} The formatted vector.
	 * @memberof Vector2
	 */
	toString() { return ("[" + this.x + "; " + this.y + "]"); }

	/**
	 * Changes both components of this vector to their absolute (positive) values.
	 *
	 * @example new Vector2(-1, 5).absolute(); // (1, 5)
	 *
	 * @see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/abs}
	 * @returns {Vector2} This vector.
	 * @memberof Vector2
	 */
	absolute() {
		this.x = Math.abs(this.x);
		this.y = Math.abs(this.y);
		return this;
	}

	/**
	 * Changes both components of this vector to negative values (positive values become negative, negative values stay negative).
	 *
	 * To flip the sign of each component, use `negate()`.
	 *
	 * @example new Vector2(-1, 5).negative(); // (-1, -5)
	 *
	 * @returns {Vector2} This vector.
	 * @memberof Vector2
	 */
	negative() {
		this.x = negative(this.x);
		this.y = negative(this.y);
		return this;
	}

	/**
	 * Flips the sign of both components of this vector (the vector points the opposite way).
	 *
	 * @example new Vector2(-1, 5).negate(); // (1, -5)
	 *
	 * @returns {Vector2} This vector.
	 * @memberof Vector2
	 */
	negate() {
		this.x = this.x * -1;
		this.y = this.y * -1;

		return this;
	}

	/**
	 * Swaps the x and y components of this vector.
	 *
	 * @example new Vector2(-1, 5).invert(); // (5, -1)
	 *
	 * @returns {Vector2} This vector.
	 * @memberof Vector2
	 */
	invert() {
		const x = this.x;
		this.x = this.y;
		this.y = x;

		return this;
	}

	/**
	 * Shorthand for `new Vector2(0, 0)`.
	 *
	 * @example Vector2.zero(); // (0, 0)
	 *
	 * @returns {Vector2} A new vector.
	 * @memberof Vector2
	 */
	static zero() { return new Vector2(0); }

	/**
	 * Shorthand for `new Vector2(1, 1)`.
	 *
	 * @example Vector2.one(); // (1, 1)
	 *
	 * @returns {Vector2} A new vector.
	 * @memberof Vector2
	 */
	static one() { return new Vector2(1); }

	/**
	 * Shorthand for `new Vector2(Infinity, Infinity)`.
	 *
	 * @example Vector2.positiveInfinity(); // (Infinity, Infinity)
	 *
	 * @returns {Vector2} A new vector.
	 * @memberof Vector2
	 */
	static positiveInfinity() { return new Vector2(Infinity); }

	/**
	 * Shorthand for `new Vector2(-Infinity, -Infinity)`.
	 *
	 * @example Vector2.negativeInfinity(); // (-Infinity, -Infinity)
	 *
	 * @returns {Vector2} A new vector.
	 * @memberof Vector2
	 */
	static negativeInfinity() { return new Vector2(-Infinity); }

	/**
	 * Shorthand for `new Vector2(0, -1)`: up in screen coordinates, where y grows downwards.
	 *
	 * @example Vector2.up(); // (0, -1)
	 *
	 * @returns {Vector2} A new vector.
	 * @memberof Vector2
	 */
	static up() { return new Vector2(0, -1); }

	/**
	 * Shorthand for `new Vector2(0, 1)`: down in screen coordinates, where y grows downwards.
	 *
	 * @example Vector2.down(); // (0, 1)
	 *
	 * @returns {Vector2} A new vector.
	 * @memberof Vector2
	 */
	static down() { return new Vector2(0, 1); }

	/**
	 * Shorthand for `new Vector2(-1, 0)`.
	 *
	 * @example Vector2.left(); // (-1, 0)
	 *
	 * @returns {Vector2} A new vector.
	 * @memberof Vector2
	 */
	static left() { return new Vector2(-1, 0); }

	/**
	 * Shorthand for `new Vector2(1, 0)`.
	 *
	 * @example Vector2.right(); // (1, 0)
	 *
	 * @returns {Vector2} A new vector.
	 * @memberof Vector2
	 */
	static right() { return new Vector2(1, 0); }

	/**
	 * Creates a vector whose components are each a random number from `0` (included) to `1` (excluded).
	 *
	 * The result is not normalized: its length is not necessarily 1.
	 *
	 * @example Vector2.random(); // e.g. (0.42, 0.87)
	 *
	 * @returns {Vector2} A new vector.
	 * @memberof Vector2
	 */
	static random() { return new Vector2(Math.random(), Math.random()); }
}