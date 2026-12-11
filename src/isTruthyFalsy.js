/**
 * Checks whether the given value is "empty-like": a JavaScript falsy value, or an object/array with no own enumerable keys.
 *
 * Unlike plain JavaScript truthiness, `[]` and `{}` count as falsy here.
 *
 * @see {@link https://developer.mozilla.org/en-US/docs/Glossary/Falsy}
 *
 * @example
 * isFalsy(false); // true
 * isFalsy(""); // true
 * isFalsy(0); // true
 * isFalsy([]); // true
 * isFalsy({}); // true
 * isFalsy(null); // true
 * isFalsy(undefined); // true
 * isFalsy(NaN); // true
 *
 * isFalsy("beep"); // false
 * isFalsy(1); // false
 * isFalsy({ dog: "Lua" }); // false
 * isFalsy(["Snoopy", "Ninica", "Lua"]); // false
 *
 * @param {*} value - The value to check.
 * @returns {boolean} `true` if the value is falsy or an empty object/array.
 */
export function isFalsy(value) {
	try {
		if (!value || (typeof value == "object" && (Object.keys(value).length == 0))) return true;
	} catch { return true; }

	return false;
};

/**
 * Checks whether the given value is truthy and, if it is an object/array, not empty. The opposite of `isFalsy`.
 *
 * Unlike plain JavaScript truthiness, `[]` and `{}` count as falsy here.
 *
 * @see {@link https://developer.mozilla.org/en-US/docs/Glossary/Truthy}
 *
 * @example
 * isTruthy(false); // false
 * isTruthy(""); // false
 * isTruthy(0); // false
 * isTruthy([]); // false
 * isTruthy({}); // false
 * isTruthy(null); // false
 * isTruthy(undefined); // false
 * isTruthy(NaN); // false
 *
 * isTruthy("beep"); // true
 * isTruthy(1); // true
 * isTruthy({ dog: "Lua" }); // true
 * isTruthy(["Snoopy", "Ninica", "Lua"]); // true
 *
 * @param {*} value - The value to check.
 * @returns {boolean} `true` if the value is truthy and not an empty object/array.
 */
export function isTruthy(value) { return !isFalsy(value); }