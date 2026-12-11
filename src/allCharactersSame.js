/**
 * Checks whether every character of a string (or every item of an array) is equal to the first one.
 *
 * Items are compared with loose equality (`!=`), so `["1", 1]` counts as equal.
 * An empty string/array and a single character/item return `true`.
 *
 * @example
 * allCharactersSame("beep"); // false
 * allCharactersSame("aaaaaaaaaaaa"); // true
 * allCharactersSame("b"); // true
 * allCharactersSame(""); // true
 *
 * allCharactersSame(["a", "a"]); // true
 * allCharactersSame(["beep", "beep"]); // true
 * allCharactersSame(["a", "b"]); // false
 *
 * allCharactersSame([1, 1]); // true
 * allCharactersSame([1, 2]); // false
 *
 * @param {string|Array<*>} string - The string or array to check.
 * @returns {boolean} `true` if all characters/items are equal, otherwise `false`.
 */
export function allCharactersSame(string) {
	for (let i = 1; i < string.length; i++) {
		if (string[0] != string[i]) return false;
	}
	return true;
}