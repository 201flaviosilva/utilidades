/**
 * Checks whether two values are deeply equal: primitives, plain objects, arrays and dates.
 *
 * - The order of object keys does not matter; the order of array items does.
 * - Dates are equal when they hold the same time; `NaN` is equal to `NaN`.
 * - An array is never equal to a plain object, even with the same keys.
 * - Only own enumerable keys are compared, so objects without them (such as `Map` and `Set`) compare as empty objects.
 *
 * @example
 * compare2Objects({ a: 1, b: 2 }, { a: 1 }); // false
 * compare2Objects({ a: 1, b: 2 }, { b: 2, a: 1 }); // true
 * compare2Objects([1, [2, 3]], [1, [2, 3]]); // true
 * compare2Objects([1, 2], [2, 1]); // false
 * compare2Objects(new Date(0), new Date(0)); // true
 * compare2Objects(NaN, NaN); // true
 *
 * @param {*} object1 - The first value to compare.
 * @param {*} object2 - The second value to compare.
 * @returns {boolean} `true` if the two values are deeply equal.
 */
export function compare2Objects(object1: any, object2: any): boolean;
