/**
 * Generates a random walk: starting at the origin, each step moves one unit along one axis.
 *
 * @example
 * randomWalk(100, 2); // [x, y], e.g. [53, -47]
 * randomWalk(35, 3); // [x, y, z], e.g. [11, 2, -12]
 * randomWalk(10, 1); // [x], e.g. [2]
 *
 * @param {number} steps - The number of steps to take.
 * @param {number} [dimension=2] - The number of axes (a positive integer).
 *
 * @returns {number[]} The final position, one coordinate per axis.
 */
export function randomWalk(steps: number, dimension?: number): number[];
