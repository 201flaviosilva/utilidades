/**
 * Generates a random string from the enabled character groups: capital letters, small letters, numbers and symbols.
 *
 * Options that are not given keep their default value.
 *
 * @example randomString(); // e.g. "yUeMTTvP+kO8"
 * @example randomString({ numberCharacters: 6 }); // e.g. "aZ3$kP"
 * @example randomString({ numberCharacters: 6, numbers: false, capital: false, small: false }); // e.g. '[+"()‰'
 * @example randomString({ numberCharacters: 3, numbers: false, symbols: false }); // e.g. "TGm"
 * @example randomString({ numbers: false, symbols: false, capital: false, small: false }); // ""
 *
 * @param {Object} [options] - Options to generate the string.
 * @param {number} [options.numberCharacters=12] - The length of the string.
 * @param {boolean} [options.capital=true] - Use capital letters (A-Z).
 * @param {boolean} [options.small=true] - Use small letters (a-z).
 * @param {boolean} [options.numbers=true] - Use numbers (0-9).
 * @param {boolean} [options.symbols=true] - Use symbols such as `!@#$%&*`.
 * @returns {string} The generated string, or `""` when every character group is disabled.
 */
export function randomString(options?: {
    numberCharacters?: number | undefined;
    capital?: boolean | undefined;
    small?: boolean | undefined;
    numbers?: boolean | undefined;
    symbols?: boolean | undefined;
}): string;
