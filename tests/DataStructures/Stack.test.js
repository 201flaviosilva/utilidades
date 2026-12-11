import { afterEach, describe, expect, it, vi } from "vitest";
import { DataStructures } from "./src/main";
const { Stack, StackNode: Node } = DataStructures;

describe("DataStructures/Stack.js", () => {
	describe("Stack", () => {
		describe("constructor()", () => {
			it("creates a new Stack, starting with a value", () => {
				const s = new Stack(100);

				expect(s.top).toBeInstanceOf(Node);
				expect(s.top.value).toBe(100);
				expect(s.top.next).toBeNull();
				expect(s.size).toBe(1);

				expect(s.toArray()).toEqual([100]);
				expect(s).toMatchSnapshot();
			});

			it("creates a new Stack, starting with an array", () => {
				const s = new Stack([10, 20, 30]);

				expect(s.top.value).toBe(30);
				expect(s.size).toBe(3);
				expect(s.toArray()).toEqual([30, 20, 10]);
				expect(s).toMatchSnapshot();
			});

			it("creates a new string Stack (last item on top)", () => {
				const s = new Stack(["A", "B", "C"]);

				expect(s.top.value).toBe("C");
				expect(s.toArray()).toEqual(["C", "B", "A"]);
			});

			it.each([0, null, false, ""])("stores the falsy value %o as a single item", (value) => {
				const s = new Stack(value);

				expect(s.size).toBe(1);
				expect(s.peek()).toBe(value);
			});

			it("creates a new empty Stack", () => {
				const s = new Stack();

				expect(s.top).toBeNull();
				expect(s.size).toBe(0);
				expect(s.toArray()).toEqual([]);
			});

			it("creates a new empty Stack, starting with an empty array", () => {
				const s = new Stack([]);

				expect(s.top).toBeNull();
				expect(s.size).toBe(0);
				expect(s.toArray()).toEqual([]);
			});
		});

		describe("push()", () => {
			it("adds a new value to the top of the stack and returns the stack", () => {
				const s = new Stack([10, 20, 30]);

				expect(s.push(40)).toBe(s);
				expect(s.top.value).toBe(40);
				expect(s.top.next.value).toBe(30);
				expect(s.size).toBe(4);
				expect(s.toArray()).toEqual([40, 30, 20, 10]);
			});

			it("adds a value to an empty stack", () => {
				const s = new Stack();

				expect(s.push(10)).toBe(s);
				expect(s.top.value).toBe(10);
				expect(s.top.next).toBeNull();
				expect(s.size).toBe(1);
			});

			it("works again after the stack was emptied", () => {
				const s = new Stack(1);

				s.pop();
				s.push(2).push(3);
				expect(s.toArray()).toEqual([3, 2]);
				expect(s.size).toBe(2);
			});
		});

		describe("pop()", () => {
			it("removes and returns the top value (LIFO)", () => {
				const s = new Stack([10, 20, 30]);

				expect(s.pop()).toBe(30);
				expect(s.top.value).toBe(20);
				expect(s.size).toBe(2);
				expect(s.toArray()).toEqual([20, 10]);
			});

			it("returns the removed node when returnNode is true", () => {
				const s = new Stack([10, 20, 30]);
				const node = s.pop(true);

				expect(node).toBeInstanceOf(Node);
				expect(node.value).toBe(30);
				expect(s.top.value).toBe(20);
				expect(s.size).toBe(2);
			});

			it("empties a stack with only one value", () => {
				const s = new Stack([10]);

				expect(s.pop()).toBe(10);
				expect(s.top).toBeNull();
				expect(s.size).toBe(0);
				expect(s.toArray()).toEqual([]);
			});

			it("returns undefined if the stack is empty", () => {
				const s = new Stack();

				expect(s.pop()).toBeUndefined();
				expect(s.pop(true)).toBeUndefined();
				expect(s.top).toBeNull();
				expect(s.size).toBe(0);
			});

			it("removes all the values in reverse insertion order", () => {
				const s = new Stack([10, 20, 30]);

				expect(s.pop()).toBe(30);
				expect(s.pop()).toBe(20);
				expect(s.pop()).toBe(10);

				expect(s.top).toBeNull();
				expect(s.size).toBe(0);
				expect(s.isEmpty()).toBe(true);
			});
		});

		describe("clear()", () => {
			it("clears the stack and returns it", () => {
				const s = new Stack([10, 20, 30]);

				expect(s.clear()).toBe(s);
				expect(s.size).toBe(0);
				expect(s.top).toBeNull();
				expect(s.toArray()).toEqual([]);
			});

			it("clears an empty stack", () => {
				const s = new Stack();
				s.clear();
				expect(s.size).toBe(0);
				expect(s.toArray()).toEqual([]);
			});
		});

		describe("peek()", () => {
			it("returns the top value (or node) without removing it", () => {
				const s = new Stack([10, 20, 30]);

				expect(s.peek()).toBe(30);
				expect(s.peek(true)).toBe(s.top);
				expect(s.peek(true)).toBeInstanceOf(Node);
				expect(s.size).toBe(3);
				expect(s.toArray()).toEqual([30, 20, 10]);
			});

			it("returns undefined if the stack is empty", () => {
				const s = new Stack();

				expect(s.peek()).toBeUndefined();
				expect(s.peek(true)).toBeUndefined();
			});
		});

		describe("print()", () => {
			afterEach(() => vi.restoreAllMocks());

			it("logs every value from top to bottom and returns the stack", () => {
				const log = vi.spyOn(console, "log").mockImplementation(() => { });
				const s = new Stack([10, 20, 30]);

				expect(s.print()).toBe(s);
				expect(log.mock.calls).toEqual([[30], [20], [10]]);
			});

			it("logs nothing for an empty stack", () => {
				const log = vi.spyOn(console, "log").mockImplementation(() => { });

				new Stack().print();
				expect(log).not.toHaveBeenCalled();
			});
		});

		describe("isEmpty()", () => {
			it("returns true if the stack is empty", () => {
				expect(new Stack().isEmpty()).toBe(true);
			});

			it("returns false if the stack is not empty", () => {
				expect(new Stack([10, 20, 30]).isEmpty()).toBe(false);
			});

			it("returns false for a stack holding a falsy value", () => {
				expect(new Stack(0).isEmpty()).toBe(false);
			});
		});

		describe("toArray()", () => {
			it("converts the stack to an array, top first", () => {
				const s = new Stack([10, 20, 30]);
				expect(s.toArray()).toEqual([30, 20, 10]);
			});

			it("returns a new array: changing it does not change the stack", () => {
				const s = new Stack([10, 20, 30]);
				const arr = s.toArray();

				arr.pop();
				expect(s.toArray()).toEqual([30, 20, 10]);
				expect(s.size).toBe(3);
			});

			it("converts an empty stack to an empty array", () => {
				expect(new Stack().toArray()).toEqual([]);
			});
		});
	});

	describe("Node", () => {
		it("creates a new Node with a value", () => {
			const node = new Node(10);

			expect(node.value).toBe(10);
			expect(node.next).toBeNull();
			expect(node).toMatchSnapshot();
		});

		it("creates a Node without a value", () => {
			expect(new Node().value).toBeUndefined();
		});
	});
});