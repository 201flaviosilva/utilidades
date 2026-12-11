/**
 * @class Fibonacci
 * @classdesc
 * Steps through the Fibonacci sequence one number at a time, forwards with `next` and backwards with `before`.
 *
 * The sequence starts at `0`, and the first `next()` returns `1`.
 *
 * Example: {@link https://codesandbox.io/s/201flaviosilva-utils-fibonacci-cnbxyv}
 * @see {@link https://pt.wikipedia.org/wiki/Sequ%C3%AAncia_de_Fibonacci}
 *
 * @example
 * import { Fibonacci } from "utilidades";
 * const f = new Fibonacci();
 * for (let i = 0; i < 10; i++) console.log(f.next()); // 1, 2, 3, 5, 8, 13, 21, 34, 55, 89
 * for (let i = 0; i < 5; i++) console.log(f.before()); // 55, 34, 21, 13, 8
 *
 * @constructor
 */
export class Fibonacci {
	constructor() {
		/**
		 * The previous number of the sequence, used to calculate the next one.
		 *
		 * @type {number}
		 * @private
		 */
		this._lastNumber = 0;

		/**
		 * The current number of the sequence, used to calculate the next one.
		 *
		 * @type {number}
		 * @private
		 */
		this._currentNumber = 1;

		/**
		 * The numbers generated so far, starting with `0`.
		 *
		 * @type {number[]}
		 */
		this.sequence = [0];
	}

	/**
	 * Advances to the next number of the sequence and returns it.
	 *
	 * @example
	 * const f = new Fibonacci();
	 * f.next(); // 1
	 * f.next(); // 2
	 * f.next(); // 3
	 *
	 * @returns {number} The new current number.
	 * @memberof Fibonacci
	 */
	next() {
		const x = this._currentNumber + this._lastNumber;
		this._lastNumber = this._currentNumber;
		this._currentNumber = x;

		this.sequence.push(x);

		return this._currentNumber;
	}

	/**
	 * Returns the last number of the sequence, without advancing it.
	 *
	 * @example
	 * const f = new Fibonacci();
	 * f.current(); // 0
	 * f.next(); f.next(); f.next();
	 * f.current(); // 3
	 *
	 * @returns {number} The last number of `sequence`.
	 * @memberof Fibonacci
	 */
	current() {
		return this.sequence[this.sequence.length - 1];
	}

	/**
	 * Steps back one number in the sequence (removing the last one) and returns the new current number.
	 * Returns `undefined` when the sequence is back at its start (`[0]`).
	 *
	 * @example
	 * const f = new Fibonacci();
	 * f.next(); // 1
	 * f.next(); // 2
	 * f.before(); // 1
	 *
	 * @returns {number|undefined} The new current number, or `undefined` if there is nothing to step back.
	 * @memberof Fibonacci
	 */
	before() {
		if (this.sequence.length > 1) {
			this._lastNumber = this._currentNumber - this._lastNumber;
			this._currentNumber = this._currentNumber - this._lastNumber;

			this.sequence.pop();

			return this._currentNumber;
		}
	}
}

/**
 * Returns the first `times` numbers of the Fibonacci sequence, starting at `0`.
 *
 * The result always has at least the two first numbers (`[0, 1]`), even when `times` is lower than 2.
 *
 * @see {@link https://pt.wikipedia.org/wiki/Sequ%C3%AAncia_de_Fibonacci}
 *
 * @example fibonacciSequence(2); // [0, 1]
 * @example fibonacciSequence(5); // [0, 1, 1, 2, 3]
 * @example fibonacciSequence(10); // [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
 *
 * @param {number} [times=20] - How many numbers to return.
 * @returns {number[]} The sequence.
 */
export function fibonacciSequence(times = 20) {
	const sequence = [0, 1];
	while (sequence.length < times) {
		sequence.push(sequence[sequence.length - 2] + sequence[sequence.length - 1]);
	}
	return sequence;
}

/**
 * Returns the Fibonacci sequence, starting at `0`, with every number lower than `max` (`max` excluded).
 *
 * The result always starts with `[0, 1]`, even when `max` is 1 or lower.
 *
 * @example fibonacciUntil(2); // [0, 1, 1]
 * @example fibonacciUntil(5); // [0, 1, 1, 2, 3]
 * @example fibonacciUntil(100); // [0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89]
 *
 * @param {number} [max=100] - The upper limit (exclusive).
 * @returns {number[]} The sequence.
 */
export function fibonacciUntil(max = 100) {
	const sequence = [0, 1];
	do {
		const calc = sequence[sequence.length - 2] + sequence[sequence.length - 1];
		if (calc >= max) return sequence;
		sequence.push(sequence[sequence.length - 2] + sequence[sequence.length - 1]);
	} while (sequence[sequence.length - 1] < max);
}

/**
 * Builds a Fibonacci-like sequence that starts at `start` (`start, start, 2·start, 3·start, 5·start, …`,
 * with the first `start` shown once) and stops at the first number greater than `end`, which is included.
 *
 * @example fibonacciCustomSequence(5, 20); // [5, 10, 15, 25]
 * @example fibonacciCustomSequence(10, 120); // [10, 20, 30, 50, 80, 130]
 * @example fibonacciCustomSequence(50); // [50, 100, 150]
 *
 * @param {number} [start=1] - The first number of the sequence.
 * @param {number} [end=100] - The limit: the sequence ends with the first number above it.
 * @returns {number[]} The sequence.
 */
export function fibonacciCustomSequence(start = 1, end = 100) {
	const sequence = [];
	let lastNumber = 0;
	let currentNumber = start;

	while (currentNumber <= end) {
		const next = currentNumber + lastNumber;
		lastNumber = currentNumber;
		currentNumber = next;
		sequence.push(currentNumber);
	}

	return sequence;
}

/**
 * Returns the Fibonacci number at position `terms` (0-based: F(0) = 0, F(1) = 1), computed recursively.
 *
 * The naive recursion is exponential: use `fibonacciSequence` for large positions.
 *
 * @example recursiveFibonacci(5); // 5
 * @example recursiveFibonacci(8); // 21
 * @example recursiveFibonacci(10); // 55
 *
 * @param {number} [terms=10] - The position in the sequence.
 * @returns {number} The Fibonacci number at that position.
 */
export function recursiveFibonacci(terms = 10) {
	if (terms <= 1) return terms;
	return recursiveFibonacci(terms - 1) + recursiveFibonacci(terms - 2);
}