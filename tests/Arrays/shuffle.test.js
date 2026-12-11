import { Arrays } from "./src/main";
const { shuffle } = Arrays;

describe("Arrays/shuffle.js", () => {
	it("should not change the original array if the `mutateOriginal` parm is false", () => {
		const mockArr = [{ a: 1 }, { b: 2 }, { c: 3 }];
		shuffle(mockArr, false);
		expect(mockArr).toEqual([{ a: 1 }, { b: 2 }, { c: 3 }]);
	});

	it("should change the original array if the `mutateOriginal` parm is true/undefined", () => {
		const mockArrOriginal = [];
		for (let i = 0; i < 100; i++) mockArrOriginal.push(i);
		const copy = [...mockArrOriginal];

		expect(shuffle(copy)).not.toEqual(mockArrOriginal);
	});

	it("should return the same array instance when mutating", () => {
		const arr = [1, 2, 3];
		expect(shuffle(arr)).toBe(arr);
	});

	it("should keep the original item references when not mutating", () => {
		const a = { a: 1 };
		const b = { b: 2 };
		const c = { c: 3 };
		const result = shuffle([a, b, c], false);

		expect(result).toHaveLength(3);
		expect(result).toContain(a);
		expect(result).toContain(b);
		expect(result).toContain(c);
	});

	it.each([true, false])("should produce a uniform distribution (mutateOriginal=%s)", (mutateOriginal) => {
		const size = 10;
		const runs = 20000;
		const positionsOfFirst = new Array(size).fill(0);

		for (let i = 0; i < runs; i++) {
			const arr = Array.from({ length: size }, (_, index) => index);
			const result = shuffle(arr, mutateOriginal);
			positionsOfFirst[result.indexOf(0)]++;
		}

		// Expected 2000 per position; Fisher-Yates stays well within ±20%
		const expected = runs / size;
		for (const count of positionsOfFirst) {
			expect(count).toBeGreaterThan(expected * 0.8);
			expect(count).toBeLessThan(expected * 1.2);
		}
	});
});