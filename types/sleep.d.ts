/**
 * Returns a promise that resolves after the given time. It does not block the thread: use it with `await`.
 *
 * @example
 * await sleep(); // waits 1 second
 * await sleep(2000); // waits 2 seconds
 *
 * @example
 * (async function () {
 * 	console.log("Beep");
 * 	await sleep(5000);
 * 	console.log("Boop"); // 5 seconds later
 * })();
 *
 * @param {number} [time=1000] - The time to wait, in milliseconds.
 * @returns {Promise<void>} A promise that resolves after `time` milliseconds.
 * @throws {Error} The promise rejects with "Time must be a non-negative number" if `time` is not a number, is negative or is `NaN`.
 */
export function sleep(time?: number): Promise<void>;
