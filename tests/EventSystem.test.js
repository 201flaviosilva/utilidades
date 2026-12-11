import { EventSystem, EventSystemInstance } from "./src/main";

describe("EventSystem.js", () => {
	let events;

	beforeEach(() => {
		events = new EventSystem();
	});

	describe("on() and emit()", () => {
		it("calls the listener with the emitted arguments", () => {
			const listener = vi.fn();
			events.on("test", listener);
			events.emit("test", 1, "two", { three: 3 });
			expect(listener).toHaveBeenCalledExactlyOnceWith(1, "two", { three: 3 });
		});

		it("calls every listener of the event, in registration order", () => {
			const calls = [];
			events.on("test", () => calls.push("first"));
			events.on("test", () => calls.push("second"));
			events.emit("test");
			expect(calls).toEqual(["first", "second"]);
		});

		it("calls a listener once per registration", () => {
			const listener = vi.fn();
			events.on("test", listener);
			events.on("test", listener);
			events.emit("test");
			expect(listener).toHaveBeenCalledTimes(2);
		});

		it("only calls the listeners of the emitted event", () => {
			const listener = vi.fn();
			events.on("other", listener);
			events.emit("test");
			expect(listener).not.toHaveBeenCalled();
		});

		it("does nothing when the event has no listeners", () => {
			expect(() => events.emit("nothing", 1)).not.toThrow();
		});

		it("calls the listener on every emit", () => {
			const listener = vi.fn();
			events.on("test", listener);
			events.emit("test");
			events.emit("test");
			expect(listener).toHaveBeenCalledTimes(2);
		});
	});

	describe("has()", () => {
		it("is false for an event that was never registered", () => {
			expect(events.has("test")).toBe(false);
		});

		it("is true after a listener is registered", () => {
			events.on("test", () => { });
			expect(events.has("test")).toBe(true);
		});
	});

	describe("off()", () => {
		it("removes every listener of the event", () => {
			const first = vi.fn();
			const second = vi.fn();
			events.on("test", first);
			events.on("test", second);
			events.off("test");
			events.emit("test");
			expect(first).not.toHaveBeenCalled();
			expect(second).not.toHaveBeenCalled();
			expect(events.has("test")).toBe(false);
		});

		it("keeps the listeners of other events", () => {
			const listener = vi.fn();
			events.on("keep", listener);
			events.on("test", () => { });
			events.off("test");
			events.emit("keep");
			expect(listener).toHaveBeenCalledTimes(1);
		});

		it("does nothing for an unknown event", () => {
			expect(() => events.off("unknown")).not.toThrow();
		});
	});

	describe("once()", () => {
		it("calls the listener only on the first emit, with its arguments", () => {
			const listener = vi.fn();
			events.once("test", listener);
			events.emit("test", 5, 6);
			events.emit("test", 7, 8);
			expect(listener).toHaveBeenCalledExactlyOnceWith(5, 6);
		});

		it.fails("known bug: firing a once listener also removes the listeners added with on()", () => {
			const listener = vi.fn();
			events.on("test", listener);
			events.once("test", () => { });
			events.emit("test");
			events.emit("test");
			expect(listener).toHaveBeenCalledTimes(2);
		});
	});

	describe("clear()", () => {
		it("removes the listeners of every event", () => {
			const first = vi.fn();
			const second = vi.fn();
			events.on("a", first);
			events.on("b", second);
			events.clear();
			events.emit("a");
			events.emit("b");
			expect(first).not.toHaveBeenCalled();
			expect(second).not.toHaveBeenCalled();
			expect(events.has("a")).toBe(false);
			expect(events.has("b")).toBe(false);
		});
	});

	it("keeps instances independent", () => {
		const other = new EventSystem();
		const listener = vi.fn();
		other.on("test", listener);
		events.emit("test");
		expect(listener).not.toHaveBeenCalled();
	});

	describe("EventSystemInstance", () => {
		afterEach(() => {
			EventSystemInstance.clear();
		});

		it("is a shared EventSystem", () => {
			expect(EventSystemInstance).toBeInstanceOf(EventSystem);
			const listener = vi.fn();
			EventSystemInstance.on("test", listener);
			EventSystemInstance.emit("test", 1, 2);
			expect(listener).toHaveBeenCalledExactlyOnceWith(1, 2);
		});
	});
});