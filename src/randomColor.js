import { randomInt } from "./randomNumber.js";

/**
 * Returns a random color as a CSS hexadecimal string (`#rrggbb`).
 *
 * Note: the value is not padded with zeros, so it can have fewer than 6 digits (e.g. `"#3fa"`).
 *
 * @example
 * randomColor(); // "#243ff4"
 * randomColor(); // "#64e30f"
 *
 * @returns {string} The random color, prefixed with `#`.
 */
export function randomColor() { return "#" + (Math.random() * 0xFFFFFF << 0).toString(16); }

/**
 * Returns a random color as a hexadecimal number literal string (`0xrrggbb`), e.g. for canvas or game libraries.
 *
 * Note: the value is not padded with zeros, so it can have fewer than 6 digits (e.g. `"0x3fa"`).
 *
 * @example
 * randomColor0X(); // "0x53df30"
 * randomColor0X(); // "0x7c2f15"
 *
 * @returns {string} The random color, prefixed with `0x`.
 */
export function randomColor0X() { return `0x${Math.floor(Math.random() * 16777215).toString(16)}`; }


/**
 * Returns a random CSS `rgb()` color, with each channel an integer from 0 to 255.
 *
 * @example
 * randomRGBColor(); // "rgb(67, 251, 163)"
 * randomRGBColor(); // "rgb(142, 37, 173)"
 *
 * @returns {string} The random color, as `"rgb(r, g, b)"`.
 */
export function randomRGBColor() { return `rgb(${randomInt(255)}, ${randomInt(255)}, ${randomInt(255)})`; }

/**
 * Returns a random CSS `rgba()` color: each channel an integer from 0 to 255, and the alpha
 * a number from 0 to 1 with 5 decimal places.
 *
 * @example
 * randomRGBAColor(); // "rgba(73, 177, 5, 0.82158)"
 * randomRGBAColor(); // "rgba(187, 195, 28, 0.73586)"
 *
 * @returns {string} The random color, as `"rgba(r, g, b, a)"`.
 */

export function randomRGBAColor() { return `rgba(${randomInt(255)}, ${randomInt(255)}, ${randomInt(255)}, ${Math.random().toFixed(5)})`; }