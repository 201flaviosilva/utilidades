/**
 * The parts of the current local date and time, as returned by `getDate`.
 *
 * @typedef {Object} DateInfo
 * @property {number} time - Milliseconds since 1 January 1970 UTC (see `getTime`).
 * @property {number} milliseconds - 0 to 999.
 * @property {number} seconds - 0 to 59.
 * @property {number} minutes - 0 to 59.
 * @property {number} hours - 0 to 23.
 * @property {number} day - Day of the month, 1 to 31.
 * @property {number} weekDay - Day of the week, 1 (Sunday) to 7 (Saturday).
 * @property {number} week - Week of the year (see `getWeek`).
 * @property {number} month - 1 (January) to 12 (December).
 * @property {number} year - The full year, e.g. 2022.
 * @property {string} dateFormatted - `"D/M/YYYY"`, e.g. `"26/5/2022"`.
 */
/**
 * Returns the parts of the current local date and time in one object.
 *
 * Each part is read from its own `new Date()`, so parts may disagree when called exactly at a boundary (e.g. midnight).
 *
 * @see {@link https://www.w3schools.com/jsref/jsref_obj_date.asp}
 *
 * @example
 * getDate();
 * // {
 * //   time: 1653573577063,
 * //   milliseconds: 63,
 * //   seconds: 37,
 * //   minutes: 59,
 * //   hours: 14,
 * //   day: 26,
 * //   weekDay: 5,
 * //   week: 21,
 * //   month: 5,
 * //   year: 2022,
 * //   dateFormatted: "26/5/2022",
 * // }
 *
 * @returns {DateInfo} The current date parts.
 */
export function getDate(): DateInfo;
/**
 * Returns the number of milliseconds since 1 January 1970 00:00:00 UTC (the Unix timestamp in milliseconds).
 *
 * @see {@link https://www.w3schools.com/jsref/jsref_obj_date.asp}
 *
 * @example
 * getTime(); // 1653573577063
 *
 * @returns {number} The current timestamp in milliseconds.
 */
export function getTime(): number;
/**
 * Returns the milliseconds of the current local time (0 to 999).
 *
 * @see {@link https://www.w3schools.com/jsref/jsref_obj_date.asp}
 *
 * @example
 * getMilliseconds(); // 134
 *
 * @returns {number} The current milliseconds.
 */
export function getMilliseconds(): number;
/**
 * Returns the seconds of the current local time (0 to 59).
 *
 * @see {@link https://www.w3schools.com/jsref/jsref_obj_date.asp}
 *
 * @example
 * getSeconds(); // 24
 *
 * @returns {number} The current seconds.
 */
export function getSeconds(): number;
/**
 * Returns the minutes of the current local time (0 to 59).
 *
 * @see {@link https://www.w3schools.com/jsref/jsref_obj_date.asp}
 *
 * @example
 * getMinutes(); // 24
 *
 * @returns {number} The current minutes.
 */
export function getMinutes(): number;
/**
 * Returns the hour of the current local time (0 to 23).
 *
 * @see {@link https://www.w3schools.com/jsref/jsref_obj_date.asp}
 *
 * @example
 * getHours(); // 15
 *
 * @returns {number} The current hour.
 */
export function getHours(): number;
/**
 * Returns the current day of the month (1 to 31).
 *
 * @see {@link https://www.w3schools.com/jsref/jsref_obj_date.asp}
 *
 * @example
 * getDay(); // 26 (on 26 May 2022)
 *
 * @returns {number} The current day of the month.
 */
export function getDay(): number;
/**
 * Returns the current day of the week, from 1 (Sunday) to 7 (Saturday).
 *
 * @see {@link https://www.w3schools.com/jsref/jsref_obj_date.asp}
 *
 * @example
 * getWeekDay(); // 1 on a Sunday
 * getWeekDay(); // 7 on a Saturday
 *
 * @returns {number} The current day of the week.
 */
export function getWeekDay(): number;
/**
 * Returns an approximate week number of the current year: the full days elapsed since 1 January,
 * divided by 7 and rounded up. 1 January returns 0 and 2 to 8 January return 1.
 * This is not the ISO 8601 week number.
 *
 * @example
 * getWeek(); // 21 (on 26 May 2022)
 *
 * @returns {number} The current week of the year, from 0 to 53.
 */
export function getWeek(): number;
/**
 * Returns the current month, from 1 (January) to 12 (December).
 *
 * @see {@link https://www.w3schools.com/jsref/jsref_obj_date.asp}
 *
 * @example
 * getMonth(); // 5 (in May)
 *
 * @returns {number} The current month.
 */
export function getMonth(): number;
/**
 * Returns the current year, with four digits.
 *
 * @see {@link https://www.w3schools.com/jsref/jsref_obj_date.asp}
 *
 * @example
 * getYear(); // 2022
 *
 * @returns {number} The current year.
 */
export function getYear(): number;
/**
 * Returns the current date as `"D/M/YYYY"` (day/month/year), without leading zeros.
 *
 * @example
 * getDateFormatted(); // "1/1/2021"
 * getDateFormatted(); // "26/5/2022"
 * getDateFormatted(); // "25/12/2042"
 *
 * @returns {string} The formatted date.
 */
export function getDateFormatted(): string;
/**
 * The parts of the current local date and time, as returned by `getDate`.
 */
export type DateInfo = {
    /**
     * - Milliseconds since 1 January 1970 UTC (see `getTime`).
     */
    time: number;
    /**
     * - 0 to 999.
     */
    milliseconds: number;
    /**
     * - 0 to 59.
     */
    seconds: number;
    /**
     * - 0 to 59.
     */
    minutes: number;
    /**
     * - 0 to 23.
     */
    hours: number;
    /**
     * - Day of the month, 1 to 31.
     */
    day: number;
    /**
     * - Day of the week, 1 (Sunday) to 7 (Saturday).
     */
    weekDay: number;
    /**
     * - Week of the year (see `getWeek`).
     */
    week: number;
    /**
     * - 1 (January) to 12 (December).
     */
    month: number;
    /**
     * - The full year, e.g. 2022.
     */
    year: number;
    /**
     * - `"D/M/YYYY"`, e.g. `"26/5/2022"`.
     */
    dateFormatted: string;
};
