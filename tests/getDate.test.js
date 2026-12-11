import { getDate as getDateFromMain } from "./src/main";
import { getDate, getDateFormatted, getDay, getHours, getMilliseconds, getMinutes, getMonth, getSeconds, getTime, getWeek, getWeekDay, getYear } from "./src/getDate";

const at = (...parts) => vi.setSystemTime(new Date(...parts));

describe("getDate.js", () => {
	beforeEach(() => {
		vi.useFakeTimers();
	});

	afterEach(() => {
		vi.useRealTimers();
	});

	it("is re-exported unchanged from main", () => {
		expect(getDateFromMain).toBe(getDate);
	});

	describe("getDate()", () => {
		it("returns every part of the current local date", () => {
			const now = new Date(2022, 4, 26, 14, 59, 37, 63);
			vi.setSystemTime(now);

			expect(getDate()).toEqual({
				time: now.getTime(),
				milliseconds: 63,
				seconds: 37,
				minutes: 59,
				hours: 14,
				day: 26,
				weekDay: 5,
				week: 21,
				month: 5,
				year: 2022,
				dateFormatted: "26/5/2022",
			});
		});
	});

	describe("time parts", () => {
		it("getTime() returns the current timestamp in milliseconds", () => {
			const now = new Date(2022, 4, 26, 14, 59, 37, 63);
			vi.setSystemTime(now);
			expect(getTime()).toBe(now.getTime());
		});

		it.each([
			[[2022, 0, 1, 0, 0, 0, 0], { milliseconds: 0, seconds: 0, minutes: 0, hours: 0 }],
			[[2022, 0, 1, 23, 59, 59, 999], { milliseconds: 999, seconds: 59, minutes: 59, hours: 23 }],
		])("reads the local time parts of %j", (parts, expected) => {
			at(...parts);
			expect({
				milliseconds: getMilliseconds(),
				seconds: getSeconds(),
				minutes: getMinutes(),
				hours: getHours(),
			}).toEqual(expected);
		});
	});

	describe("getDay()", () => {
		it.each([
			[[2022, 0, 1], 1],
			[[2022, 0, 31], 31],
			[[2024, 1, 29], 29],
		])("returns the day of the month for %j → %i", (parts, expected) => {
			at(...parts);
			expect(getDay()).toBe(expected);
		});
	});

	describe("getWeekDay()", () => {
		it.each([
			[[2022, 4, 29], 1, "Sunday"],
			[[2022, 4, 30], 2, "Monday"],
			[[2022, 4, 28], 7, "Saturday"],
		])("returns %j → %i (%s)", (parts, expected) => {
			at(...parts);
			expect(getWeekDay()).toBe(expected);
		});
	});

	describe("getWeek()", () => {
		it.each([
			[[2022, 0, 1, 0, 0], 0],
			[[2022, 0, 1, 23, 59], 0],
			[[2022, 0, 2, 0, 0], 1],
			[[2022, 0, 8, 12, 0], 1],
			[[2022, 0, 9, 0, 0], 2],
			[[2022, 4, 26, 14, 59], 21],
			[[2024, 11, 31, 12, 0], 53],
		])("returns the approximate (non-ISO) week for %j → %i", (parts, expected) => {
			at(...parts);
			expect(getWeek()).toBe(expected);
		});
	});

	describe("getMonth()", () => {
		it.each([
			[[2022, 0, 15], 1],
			[[2022, 11, 15], 12],
		])("returns the month from 1 to 12 for %j → %i", (parts, expected) => {
			at(...parts);
			expect(getMonth()).toBe(expected);
		});
	});

	describe("getYear()", () => {
		it("returns the full year", () => {
			at(2042, 6, 1);
			expect(getYear()).toBe(2042);
		});
	});

	describe("getDateFormatted()", () => {
		it.each([
			[[2021, 0, 1], "1/1/2021"],
			[[2022, 4, 26], "26/5/2022"],
			[[2042, 11, 25], "25/12/2042"],
		])("formats %j as %s, without leading zeros", (parts, expected) => {
			at(...parts);
			expect(getDateFormatted()).toBe(expected);
		});
	});
});