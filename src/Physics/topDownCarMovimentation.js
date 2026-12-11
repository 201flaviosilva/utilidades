import { clamp } from "../Maths/clamp.js";

/**
 * Calculates the next position, rotation and speed of a car seen from above (one update step).
 *
 * Pure function: the given state is not changed; a new state is returned.
 * The rotation is in radians, `0` points up (negative y, screen coordinates) and it grows clockwise.
 * Reverse speed is limited to half of `maxSpeed`.
 *
 * The algorithm is based on {@link https://www.youtube.com/watch?v=Rs_rAxEsAvI}.
 *
 * @see example -> {@link https://codesandbox.io/s/top-down-car-movimentation-sobjn0}
 *
 * @example
 * topDownCarMovimentation({
 * 	keys: { forward: true },
 * 	x: 0, y: 0,
 * 	speed: 0, acceleration: 1,
 * 	rotation: 0, rotationSpeed: 0.1,
 * }); // { x: 0, y: -1, speed: 1, rotation: 0 }
 *
 * @param {Object} state - The current state of the car.
 * @param {Object} [state.keys] - The pressed input keys (all `false` when omitted).
 * @param {boolean} [state.keys.forward=false] - `true` if the forward key is pressed.
 * @param {boolean} [state.keys.left=false] - `true` if the left key is pressed.
 * @param {boolean} [state.keys.right=false] - `true` if the right key is pressed.
 * @param {boolean} [state.keys.reverse=false] - `true` if the reverse key is pressed.
 * @param {number} state.x - The current x position.
 * @param {number} state.y - The current y position.
 * @param {number} state.speed - The current speed (negative when reversing).
 * @param {number} state.acceleration - The speed added or removed per update.
 * @param {number} [state.maxSpeed=Infinity] - The maximum forward speed.
 * @param {number} [state.friction=0] - The speed lost per update (an absolute amount, not a ratio).
 * @param {number} state.rotation - The current rotation, in radians.
 * @param {number} state.rotationSpeed - The rotation change per update, in radians.
 * @param {Object} [state.bounds] - The position limits (unlimited when omitted). When given, both `x` and `y` are required.
 * @param {{min: number, max: number}} state.bounds.x - The minimum and maximum x position.
 * @param {{min: number, max: number}} state.bounds.y - The minimum and maximum y position.
 * @returns {{x: number, y: number, speed: number, rotation: number}} The new state of the car.
 *
 * @function topDownCarMovimentation
 * @memberof Physics
 */
export function topDownCarMovimentation({
	keys = { forward: false, left: false, right: false, reverse: false },
	x, y,
	speed,
	acceleration,
	maxSpeed = Infinity,
	friction = 0,
	rotation,
	rotationSpeed,
	bounds = {
		x: { min: -Infinity, max: Infinity },
		y: { min: -Infinity, max: Infinity },
	}
}) {
	// Add Speed
	if (keys.forward) speed += acceleration;
	else if (keys.reverse) speed -= acceleration;

	// Limit Speed
	const reverseForce = Number(keys.reverse) + 1; // if the forward and reverse are pressed at the same time
	if (speed > maxSpeed) speed = maxSpeed / reverseForce;
	else if (speed < -maxSpeed / 2) speed = -maxSpeed / 2;

	// Friction
	if (speed > 0) speed -= friction;
	else if (speed < 0) speed += friction;
	if (Math.abs(speed) < friction) speed = 0; // if the speed is less than the friction, set it to 0

	// Rotation
	if (speed) {
		const flip = speed > 0 ? 1 : -1; // Check if the forward or reverse
		if (keys.left) rotation -= rotationSpeed * flip;
		if (keys.right) rotation += rotationSpeed * flip;
	}

	// Update position
	const newX = x + Math.sin(rotation) * speed;
	const newY = y - Math.cos(rotation) * speed;

	// Check if the car is out of bounds and return values
	return {
		x: clamp(newX, bounds.x.min, bounds.x.max),
		y: clamp(newY, bounds.y.min, bounds.y.max),
		speed,
		rotation,
	}
}