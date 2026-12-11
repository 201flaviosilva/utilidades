import { afterEach, describe, expect, it, vi } from "vitest";
import { DataStructures } from "./src/main";
const { Queue, QueueNode: Node } = DataStructures;

describe("DataStructures/Queue.js", () => {
	describe("Queue", () => {
		describe("constructor()", () => {
			it("creates a new Queue, starting with a value", () => {
				const q = new Queue(100);

				expect(q.first).toBeInstanceOf(Node);
				expect(q.first.value).toBe(100);
				expect(q.first.next).toBeNull();
				expect(q.last).toBe(q.first);
				expect(q.size).toBe(1);

				expect(q.toArray()).toEqual([100]);
				expect(q).toMatchSnapshot();
			});

			it("creates a new Queue, starting with an array", () => {
				const q = new Queue([10, 20, 30]);

				expect(q.first.value).toBe(10);
				expect(q.last.value).toBe(30);
				expect(q.size).toBe(3);
				expect(q.toArray()).toEqual([10, 20, 30]);
				expect(q).toMatchSnapshot();
			});

			it("creates a new string Queue", () => {
				const q = new Queue(["A", "B", "C"]);

				expect(q.first.value).toBe("A");
				expect(q.last.value).toBe("C");
				expect(q.toArray()).toEqual(["A", "B", "C"]);
			});

			it.each([0, null, false, ""])("stores the falsy value %o as a single item", (value) => {
				const q = new Queue(value);

				expect(q.size).toBe(1);
				expect(q.peek()).toBe(value);
			});

			it("creates a new empty Queue", () => {
				const q = new Queue();

				expect(q.first).toBeNull();
				expect(q.last).toBeNull();
				expect(q.size).toBe(0);
				expect(q.toArray()).toEqual([]);
			});

			it("creates a new empty Queue, starting with an empty array", () => {
				const q = new Queue([]);

				expect(q.first).toBeNull();
				expect(q.last).toBeNull();
				expect(q.size).toBe(0);
				expect(q.toArray()).toEqual([]);
			});
		});

		describe("enqueue()", () => {
			it("adds a new value to the end of the queue and returns the queue", () => {
				const q = new Queue([10, 20, 30]);

				expect(q.enqueue(40)).toBe(q);
				expect(q.last.value).toBe(40);
				expect(q.first.value).toBe(10);
				expect(q.size).toBe(4);
				expect(q.toArray()).toEqual([10, 20, 30, 40]);
			});

			it("adds a value to an empty queue (first and last are the same node)", () => {
				const q = new Queue();

				expect(q.enqueue(10)).toBe(q);
				expect(q.first.value).toBe(10);
				expect(q.last).toBe(q.first);
				expect(q.size).toBe(1);
			});

			it("works again after the queue was emptied", () => {
				const q = new Queue(1);

				q.dequeue();
				q.enqueue(2).enqueue(3);
				expect(q.toArray()).toEqual([2, 3]);
				expect(q.first.value).toBe(2);
				expect(q.last.value).toBe(3);
			});
		});

		describe("dequeue()", () => {
			it("removes and returns the first value in the queue (FIFO)", () => {
				const q = new Queue([10, 20, 30]);

				expect(q.dequeue()).toBe(10);
				expect(q.first.value).toBe(20);
				expect(q.size).toBe(2);
				expect(q.toArray()).toEqual([20, 30]);
			});

			it("returns the removed node, unlinked, when returnNode is true", () => {
				const q = new Queue([10, 20, 30]);
				const node = q.dequeue(true);

				expect(node).toBeInstanceOf(Node);
				expect(node.value).toBe(10);
				expect(node.next).toBeNull();
				expect(q.toArray()).toEqual([20, 30]);
			});

			it("returns the node of a queue with only one value when returnNode is true", () => {
				const q = new Queue(10);
				const node = q.dequeue(true);

				expect(node.value).toBe(10);
				expect(q.size).toBe(0);
			});

			it("empties a queue with only one value", () => {
				const q = new Queue(10);

				expect(q.dequeue()).toBe(10);
				expect(q.first).toBeNull();
				expect(q.last).toBeNull();
				expect(q.size).toBe(0);
				expect(q.toArray()).toEqual([]);
			});

			it("returns undefined if the queue is empty", () => {
				const q = new Queue();

				expect(q.dequeue()).toBeUndefined();
				expect(q.dequeue(true)).toBeUndefined();
				expect(q.size).toBe(0);
			});

			it("removes all the values in insertion order", () => {
				const q = new Queue([10, 20, 30]);

				expect(q.dequeue()).toBe(10);
				expect(q.dequeue()).toBe(20);
				expect(q.dequeue()).toBe(30);

				expect(q.first).toBeNull();
				expect(q.last).toBeNull();
				expect(q.size).toBe(0);
				expect(q.isEmpty()).toBe(true);
			});
		});

		describe("clear()", () => {
			it("clears the queue and returns it", () => {
				const q = new Queue([10, 20, 30]);

				expect(q.clear()).toBe(q);
				expect(q.size).toBe(0);
				expect(q.first).toBeNull();
				expect(q.last).toBeNull();
				expect(q.toArray()).toEqual([]);
			});

			it("clears an empty queue", () => {
				const q = new Queue();
				q.clear();
				expect(q.size).toBe(0);
				expect(q.toArray()).toEqual([]);
			});
		});

		describe("peek()", () => {
			it("returns the first value (or node) without removing it", () => {
				const q = new Queue([10, 20, 30]);

				expect(q.peek()).toBe(10);
				expect(q.peek(true)).toBe(q.first);
				expect(q.peek(true)).toBeInstanceOf(Node);
				expect(q.size).toBe(3);
				expect(q.toArray()).toEqual([10, 20, 30]);
			});

			it("returns undefined if the queue is empty", () => {
				const q = new Queue();

				expect(q.peek()).toBeUndefined();
				expect(q.peek(true)).toBeUndefined();
			});
		});

		describe("print()", () => {
			afterEach(() => vi.restoreAllMocks());

			it("logs every value from front to end and returns the queue", () => {
				const log = vi.spyOn(console, "log").mockImplementation(() => { });
				const q = new Queue([10, 20, 30]);

				expect(q.print()).toBe(q);
				expect(log.mock.calls).toEqual([[10], [20], [30]]);
			});

			it("logs nothing for an empty queue", () => {
				const log = vi.spyOn(console, "log").mockImplementation(() => { });

				new Queue().print();
				expect(log).not.toHaveBeenCalled();
			});
		});

		describe("isEmpty()", () => {
			it("returns true if the queue is empty", () => {
				expect(new Queue().isEmpty()).toBe(true);
			});

			it("returns false if the queue is not empty", () => {
				expect(new Queue([10, 20, 30]).isEmpty()).toBe(false);
			});

			it("returns false for a queue holding a falsy value", () => {
				expect(new Queue(0).isEmpty()).toBe(false);
			});
		});

		describe("toArray()", () => {
			it("converts the queue to an array, front first", () => {
				const q = new Queue([10, 20, 30]);
				expect(q.toArray()).toEqual([10, 20, 30]);
			});

			it("returns a new array: changing it does not change the queue", () => {
				const q = new Queue([10, 20, 30]);
				const arr = q.toArray();

				arr.pop();
				expect(q.toArray()).toEqual([10, 20, 30]);
				expect(q.size).toBe(3);
			});

			it("converts an empty queue to an empty array", () => {
				expect(new Queue().toArray()).toEqual([]);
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