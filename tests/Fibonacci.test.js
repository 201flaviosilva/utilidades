import { Fibonacci, fibonacciCustomSequence, fibonacciSequence, fibonacciUntil, recursiveFibonacci } from "./src/main";

const advance = (f, times) => {
	for (let i = 0; i < times; i++) f.next();
};

describe("Fibonacci.js", () => {
	describe("Fibonacci class", () => {
		describe("constructor()", () => {
			it("starts the sequence at 0", () => {
				const f = new Fibonacci();
				expect(f.sequence).toEqual([0]);
				expect(f.current()).toBe(0);
			});

			it("creates independent instances", () => {
				const a = new Fibonacci();
				const b = new Fibonacci();
				advance(a, 3);
				expect(b.sequence).toEqual([0]);
			});
		});

		describe("next()", () => {
			it("returns 1, 2, 3, 5, 8, 13 on successive calls", () => {
				const f = new Fibonacci();
				const values = Array.from({ length: 6 }, () => f.next());
				expect(values).toEqual([1, 2, 3, 5, 8, 13]);
			});

			it("appends each new number to the sequence", () => {
				const f = new Fibonacci();
				advance(f, 3);
				expect(f.sequence).toEqual([0, 1, 2, 3]);
			});
		});

		describe("current()", () => {
			it("returns the last number without advancing", () => {
				const f = new Fibonacci();
				advance(f, 2);
				expect(f.current()).toBe(2);
				expect(f.current()).toBe(2);
				expect(f.sequence).toEqual([0, 1, 2]);
			});
		});

		describe("before()", () => {
			it("returns undefined and keeps the sequence when already at the start", () => {
				const f = new Fibonacci();
				expect(f.before()).toBeUndefined();
				expect(f.sequence).toEqual([0]);
			});

			it("steps back, returning the previous numbers and shrinking the sequence", () => {
				const f = new Fibonacci();
				advance(f, 5);
				expect([f.before(), f.before(), f.before()]).toEqual([5, 3, 2]);
				expect(f.sequence).toEqual([0, 1, 2]);
			});

			it("returns the same number current() reports afterwards, while above the start", () => {
				const f = new Fibonacci();
				advance(f, 5);
				for (let i = 0; i < 4; i++) {
					const value = f.before();
					expect(value).toBe(f.current());
				}
			});

			it("lets next() continue the sequence after stepping back", () => {
				const f = new Fibonacci();
				advance(f, 5);
				f.before();
				f.before();
				expect(f.next()).toBe(5);
				expect(f.next()).toBe(8);
			});

			it("lets next() start again after going back to the start", () => {
				const f = new Fibonacci();
				f.next();
				f.before();
				expect(f.next()).toBe(1);
				expect(f.sequence).toEqual([0, 1]);
			});

			it.fails("known bug: stepping back to the start returns 1 while current() is 0", () => {
				const f = new Fibonacci();
				f.next();
				expect(f.before()).toBe(0);
			});
		});
	});

	describe("fibonacciSequence()", () => {
		it.each([
			[2, [0, 1]],
			[3, [0, 1, 1]],
			[5, [0, 1, 1, 2, 3]],
			[10, [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]],
		])("fibonacciSequence(%i) returns %j", (times, expected) => {
			expect(fibonacciSequence(times)).toEqual(expected);
		});

		it.each([1, 0, -5])("returns at least [0, 1] when times is %i", (times) => {
			expect(fibonacciSequence(times)).toEqual([0, 1]);
		});

		it("returns 20 numbers by default, ending at 4181", () => {
			const sequence = fibonacciSequence();
			expect(sequence).toHaveLength(20);
			expect(sequence[19]).toBe(4181);
		});
	});

	describe("fibonacciUntil()", () => {
		it.each([
			[2, [0, 1, 1]],
			[3, [0, 1, 1, 2]],
			[5, [0, 1, 1, 2, 3]],
			[6, [0, 1, 1, 2, 3, 5]],
		])("fibonacciUntil(%i) returns %j", (max, expected) => {
			expect(fibonacciUntil(max)).toEqual(expected);
		});

		it("excludes max itself", () => {
			expect(fibonacciUntil(89)).toEqual([0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55]);
		});

		it("uses max = 100 by default", () => {
			expect(fibonacciUntil()).toEqual([0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89]);
		});

		it.each([1, 0, -10])("returns [0, 1] when max is %i", (max) => {
			expect(fibonacciUntil(max)).toEqual([0, 1]);
		});
	});

	describe("fibonacciCustomSequence()", () => {
		it.each([
			[5, 20, [5, 10, 15, 25]],
			[10, 120, [10, 20, 30, 50, 80, 130]],
			[5, 5, [5, 10]],
		])("fibonacciCustomSequence(%i, %i) returns %j", (start, end, expected) => {
			expect(fibonacciCustomSequence(start, end)).toEqual(expected);
		});

		it("uses start = 1 and end = 100 by default", () => {
			expect(fibonacciCustomSequence()).toEqual([1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144]);
		});

		it("uses end = 100 when only start is given", () => {
			expect(fibonacciCustomSequence(50)).toEqual([50, 100, 150]);
		});

		it("returns an empty array when end is lower than start", () => {
			expect(fibonacciCustomSequence(10, 5)).toEqual([]);
		});
	});

	describe("recursiveFibonacci()", () => {
		it.each([
			[0, 0],
			[1, 1],
			[2, 1],
			[3, 2],
			[5, 5],
			[8, 21],
			[10, 55],
		])("recursiveFibonacci(%i) returns %i", (terms, expected) => {
			expect(recursiveFibonacci(terms)).toBe(expected);
		});

		it("uses position 10 by default", () => {
			expect(recursiveFibonacci()).toBe(55);
		});

		it("agrees with fibonacciSequence for the first 20 positions", () => {
			fibonacciSequence(20).forEach((value, position) => {
				expect(recursiveFibonacci(position)).toBe(value);
			});
		});
	});
});