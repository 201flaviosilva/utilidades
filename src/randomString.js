import { choice } from "./Arrays/index.js";

const CAPITAL = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const SMALL = "abcdefghijklmnopqrstuvwxyz";
const NUMBERS = "0123456789";
const SYMBOLS = ["!", "\"", "@", "#", "€", "$", "£", "%", "‰", "&", "¶", "/", "(", "[", ")", "]", "=", "≠", "'", "?", "+", "*"];

const DEFAULT_OPTIONS = {
	numberCharacters: 12,
	numbers: true, symbols: true,
	capital: true, small: true,
};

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
export function randomString(options = {}) {
	const { numberCharacters, numbers, symbols, capital, small } = { ...DEFAULT_OPTIONS, ...options };

	const characters = [
		...(capital ? CAPITAL : ""),
		...(small ? SMALL : ""),
		...(numbers ? NUMBERS : ""),
		...(symbols ? SYMBOLS : []),
	];

	if (!characters.length) return "";

	let generatedString = "";
	for (let i = 0; i < numberCharacters; i++) {
		generatedString += choice(characters);
	}

	return generatedString;
}