import { sleep } from "./src/main";

describe("sleep.js", () => {
	beforeEach(() => {
		vi.useFakeTimers();
	});

	afterEach(() => {
		vi.useRealTimers();
	});

	it("returns a promise", async () => {
		const promise = sleep(10);
		expect(promise).toBeInstanceOf(Promise);
		await vi.advanceTimersByTimeAsync(10);
		await promise;
	});

	it("resolves only after the given time", async () => {
		let resolved = false;
		sleep(10000).then(() => { resolved = true; });

		await vi.advanceTimersByTimeAsync(9999);
		expect(resolved).toBe(false);

		await vi.advanceTimersByTimeAsync(1);
		expect(resolved).toBe(true);
	});

	it("waits 1000 ms by default", async () => {
		let resolved = false;
		sleep().then(() => { resolved = true; });

		await vi.advanceTimersByTimeAsync(999);
		expect(resolved).toBe(false);

		await vi.advanceTimersByTimeAsync(1);
		expect(resolved).toBe(true);
	});

	it.each([0, 5])("resolves with undefined after %i ms", async (time) => {
		const promise = sleep(time);
		await vi.advanceTimersByTimeAsync(time);
		await expect(promise).resolves.toBeUndefined();
	});

	it.each([
		["a negative number", -100],
		["a string", "abc"],
		["NaN", NaN],
		["null", null],
	])("rejects for %s", async (_, time) => {
		await expect(sleep(time)).rejects.toThrow("Time must be a non-negative number");
	});

	it("does not schedule a timer when the time is invalid", async () => {
		const promise = sleep(-1);
		expect(vi.getTimerCount()).toBe(0);
		await expect(promise).rejects.toThrow(Error);
	});
});