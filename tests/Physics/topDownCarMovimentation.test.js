import { Physics } from "./src/main";
const { topDownCarMovimentation } = Physics;

const state = (overrides = {}) => ({
	keys: { forward: false, left: false, right: false, reverse: false },
	x: 0,
	y: 0,
	speed: 0,
	acceleration: 1,
	rotation: 0,
	rotationSpeed: 0.5,
	...overrides,
});

const keys = (pressed) => ({ forward: false, left: false, right: false, reverse: false, ...pressed });

describe("Physics/topDownCarMovimentation.js", () => {
	describe("speed", () => {
		it("adds the acceleration when forward is pressed and moves up", () => {
			expect(topDownCarMovimentation(state({ keys: keys({ forward: true }) }))).toEqual({ x: 0, y: -1, speed: 1, rotation: 0 });
		});

		it("subtracts the acceleration when reverse is pressed", () => {
			expect(topDownCarMovimentation(state({ keys: keys({ reverse: true }), speed: 3 })).speed).toBe(2);
		});

		it("lets forward win when forward and reverse are both pressed", () => {
			expect(topDownCarMovimentation(state({ keys: keys({ forward: true, reverse: true }) })).speed).toBe(1);
		});

		it("keeps the speed when no key is pressed", () => {
			const result = topDownCarMovimentation(state({ speed: 2 }));
			expect(result.speed).toBe(2);
			expect(result.y).toBe(-2);
		});

		it("treats omitted keys as not pressed", () => {
			const withoutKeys = state({ speed: 2 });
			delete withoutKeys.keys;
			expect(topDownCarMovimentation(withoutKeys).speed).toBe(2);
		});

		it("has no maximum speed and no friction by default", () => {
			expect(topDownCarMovimentation(state({ keys: keys({ forward: true }), speed: 1000 })).speed).toBe(1001);
		});
	});

	describe("speed limits", () => {
		it("caps the forward speed at maxSpeed", () => {
			expect(topDownCarMovimentation(state({ keys: keys({ forward: true }), speed: 5, maxSpeed: 5 })).speed).toBe(5);
		});

		it("halves the capped speed when forward and reverse are both pressed", () => {
			expect(topDownCarMovimentation(state({ keys: keys({ forward: true, reverse: true }), speed: 5, maxSpeed: 5 })).speed).toBe(2.5);
		});

		it("caps the reverse speed at half of maxSpeed", () => {
			expect(topDownCarMovimentation(state({ keys: keys({ reverse: true }), speed: -2, maxSpeed: 4 })).speed).toBe(-2);
		});

		it("allows a reverse speed of exactly half of maxSpeed", () => {
			expect(topDownCarMovimentation(state({ keys: keys({ reverse: true }), speed: -1, maxSpeed: 4 })).speed).toBe(-2);
		});

		it.fails("known bug: caps the speed when keys omit the reverse flag (Number(undefined) gives NaN)", () => {
			expect(topDownCarMovimentation(state({ keys: { forward: true }, speed: 5, maxSpeed: 5 })).speed).toBe(5);
		});
	});

	describe("friction", () => {
		it("reduces a forward speed", () => {
			expect(topDownCarMovimentation(state({ speed: 3, friction: 1 })).speed).toBe(2);
		});

		it("reduces a reverse speed", () => {
			expect(topDownCarMovimentation(state({ speed: -3, friction: 1 })).speed).toBe(-2);
		});

		it("stops a car slower than the friction", () => {
			expect(topDownCarMovimentation(state({ speed: 0.5, friction: 1 })).speed).toBe(0);
		});

		it.fails("known bug: friction is applied twice for speeds between friction and 2 * friction", () => {
			expect(topDownCarMovimentation(state({ speed: 1.5, friction: 1 })).speed).toBe(0.5);
		});
	});

	describe("rotation", () => {
		it.each([
			["left", 1, -0.5],
			["right", 1, 0.5],
			["left", -1, 0.5],
			["right", -1, -0.5],
		])("turning %s with speed %i changes the rotation to %d", (key, speed, expected) => {
			expect(topDownCarMovimentation(state({ keys: keys({ [key]: true }), speed })).rotation).toBe(expected);
		});

		it("does not rotate a stopped car", () => {
			expect(topDownCarMovimentation(state({ keys: keys({ left: true, right: false }) })).rotation).toBe(0);
		});

		it("moves in the direction of the new rotation", () => {
			const result = topDownCarMovimentation(state({ keys: keys({ left: true }), speed: 1, rotationSpeed: Math.PI / 2 }));
			expect(result.x).toBeCloseTo(-1, 10);
			expect(result.y).toBeCloseTo(0, 10);
		});
	});

	describe("position", () => {
		it("moves right when the rotation is PI/2", () => {
			const result = topDownCarMovimentation(state({ speed: 2, rotation: Math.PI / 2 }));
			expect(result.x).toBeCloseTo(2, 10);
			expect(result.y).toBeCloseTo(0, 10);
		});

		it("moves down when the rotation is PI", () => {
			const result = topDownCarMovimentation(state({ speed: 2, rotation: Math.PI }));
			expect(result.x).toBeCloseTo(0, 10);
			expect(result.y).toBeCloseTo(2, 10);
		});

		it("clamps x to the bounds", () => {
			const bounds = { x: { min: 0, max: 10 }, y: { min: -100, max: 100 } };
			expect(topDownCarMovimentation(state({ x: 9, speed: 5, rotation: Math.PI / 2, bounds })).x).toBe(10);
		});

		it("clamps y to the bounds", () => {
			const bounds = { x: { min: -100, max: 100 }, y: { min: -2, max: 2 } };
			expect(topDownCarMovimentation(state({ speed: 5, bounds })).y).toBe(-2);
		});
	});

	it("does not change the given state", () => {
		const input = state({ keys: keys({ forward: true, left: true }), speed: 2, friction: 0.5 });
		const copy = structuredClone(input);
		topDownCarMovimentation(input);
		expect(input).toEqual(copy);
	});
});