import { afterEach, describe, expect, it, test, vi } from "vitest";
import { DataStructures } from "./src/main";
const { DoublyLinkedList, DLLNode: Node } = DataStructures;

/**
 * Walks the list from the tail following `prev` (bounded by size, so a broken list cannot loop forever).
 * For a consistent list this is the reverse of `toArray()`.
 */
const backward = (list) => {
	const arr = [];
	let node = list.tail;
	for (let i = 0; node !== null && i <= list.size; i++) {
		arr.push(node.value);
		node = node.prev;
	}
	return arr;
};

describe("DataStructures/DoublyLinkedList.js", () => {
	describe("DoublyLinkedList", () => {
		describe("constructor()", () => {
			it("creates a new DoublyLinkedList, starting with a value", () => {
				const dll = new DoublyLinkedList(100);

				expect(dll.head).toBeInstanceOf(Node);
				expect(dll.head.value).toBe(100);
				expect(dll.head.next).toBeNull();
				expect(dll.head.prev).toBeNull();
				expect(dll.tail).toBe(dll.head);

				expect(dll.size).toBe(1);
				expect(dll.toArray()).toEqual([100]);
				expect(dll).toMatchSnapshot();
			});

			it("creates a new DoublyLinkedList, starting with an array", () => {
				const dll = new DoublyLinkedList([10, 20, 30]);

				expect(dll.head.value).toBe(10);
				expect(dll.tail.value).toBe(30);

				expect(dll.size).toBe(3);
				expect(dll.toArray()).toEqual([10, 20, 30]);
				expect(backward(dll)).toEqual([30, 20, 10]);
				expect(dll).toMatchSnapshot();
			});

			it("creates a new string DoublyLinkedList", () => {
				const dll = new DoublyLinkedList(["A", "B", "C"]);

				expect(dll.size).toBe(3);
				expect(dll.toArray()).toEqual(["A", "B", "C"]);
			});

			it.each([0, null, false, ""])("stores the falsy value %o as a single item", (value) => {
				const dll = new DoublyLinkedList(value);

				expect(dll.size).toBe(1);
				expect(dll.get(0)).toBe(value);
			});

			it("creates a new empty DoublyLinkedList", () => {
				const dll = new DoublyLinkedList();
				expect(dll.size).toBe(0);
				expect(dll.head).toBeNull();
				expect(dll.tail).toBeNull();
				expect(dll.toArray()).toEqual([]);
				expect(dll).toMatchSnapshot();
			});

			it("creates a new empty DoublyLinkedList, starting with an empty array", () => {
				const dll = new DoublyLinkedList([]);
				expect(dll.size).toBe(0);
				expect(dll.head).toBeNull();
				expect(dll.tail).toBeNull();
				expect(dll.toArray()).toEqual([]);
				expect(dll).toMatchSnapshot();
			});
		});

		describe("print()", () => {
			afterEach(() => vi.restoreAllMocks());

			it("logs every value from head to tail and returns the list", () => {
				const log = vi.spyOn(console, "log").mockImplementation(() => { });
				const dll = new DoublyLinkedList([10, 20, 30]);

				expect(dll.print()).toBe(dll);
				expect(log.mock.calls).toEqual([[10], [20], [30]]);
			});

			it("logs nothing for an empty list", () => {
				const log = vi.spyOn(console, "log").mockImplementation(() => { });

				new DoublyLinkedList().print();
				expect(log).not.toHaveBeenCalled();
			});
		});

		describe("clear()", () => {
			it("clears the list and returns it", () => {
				const dll = new DoublyLinkedList([10, 20, 30]);

				expect(dll.clear()).toBe(dll);
				expect(dll.size).toBe(0);
				expect(dll.head).toBeNull();
				expect(dll.tail).toBeNull();
				expect(dll.toArray()).toEqual([]);
			});

			it("clears an empty list", () => {
				const dll = new DoublyLinkedList();
				dll.clear();
				expect(dll.size).toBe(0);
				expect(dll.toArray()).toEqual([]);
			});
		});

		describe("get()", () => {
			it.each([
				[0, 10],
				[1, 20],
				[2, 30], // middle: walked from the tail
				[3, 40],
				[4, 50],
			])("returns the value at index %i (%i), from the head or the tail side", (index, expected) => {
				const dll = new DoublyLinkedList([10, 20, 30, 40, 50]);
				expect(dll.get(index)).toBe(expected);
			});

			it("returns the node at the given index when returnNode is true", () => {
				const dll = new DoublyLinkedList([10, 20, 30]);
				const node = dll.get(1, true);

				expect(node).toBeInstanceOf(Node);
				expect(node.value).toBe(20);
				expect(node.prev.value).toBe(10);
				expect(node.next.value).toBe(30);
			});

			it("returns the tail node from the tail side", () => {
				const dll = new DoublyLinkedList([10, 20, 30, 40, 50]);
				expect(dll.get(4, true)).toBe(dll.tail);
			});

			it.each([3, -1])("returns undefined when index %i is out of bounds", (index) => {
				const dll = new DoublyLinkedList([10, 20, 30]);
				expect(dll.get(index)).toBeUndefined();
			});

			it("returns undefined if the list is empty", () => {
				const dll = new DoublyLinkedList();
				expect(dll.get(0)).toBeUndefined();
			});
		});

		describe("set()", () => {
			it("should change a node value by the given index and new value", () => {
				const dll = new DoublyLinkedList([10, 20, 30]);
				expect(dll.set(0, 100)).toBe(true);
				expect(dll.set(1, 200)).toBe(true);
				expect(dll.set(2, 300)).toBe(true);

				expect(dll.toArray()).toEqual([100, 200, 300]);
				expect(dll.size).toBe(3);
				expect(dll).toMatchSnapshot();
			});

			it.each([3, -1])("returns false and changes nothing when index %i is out of bounds", (index) => {
				const dll = new DoublyLinkedList([10, 20, 30]);

				expect(dll.set(index, 500)).toBe(false);
				expect(dll.toArray()).toEqual([10, 20, 30]);
			});

			it("returns false if the list is empty", () => {
				const dll = new DoublyLinkedList();
				expect(dll.set(0, 500)).toBe(false);
			});
		});

		describe("unshift()", () => {
			it("adds a new value to the start of the list", () => {
				const dll = new DoublyLinkedList([20, 30]);
				expect(dll.size).toBe(2);

				expect(dll.unshift(10)).toBe(dll);

				expect(dll.head.value).toBe(10);
				expect(dll.head.next.value).toBe(20);
				expect(dll.head.prev).toBeNull();
				expect(dll.tail.value).toBe(30);

				expect(dll.size).toBe(3);
				expect(dll.toArray()).toEqual([10, 20, 30]);
				expect(backward(dll)).toEqual([30, 20, 10]);
				expect(dll).toMatchSnapshot();
			});

			it("should add a new value to the start of an empty list", () => {
				const dll = new DoublyLinkedList();
				expect(dll.size).toBe(0);

				expect(dll.unshift(10)).toBe(dll);

				expect(dll.head.value).toBe(10);
				expect(dll.head.next).toBeNull();
				expect(dll.head.prev).toBeNull();
				expect(dll.tail).toBe(dll.head);

				expect(dll.size).toBe(1);
				expect(dll.toArray()).toEqual([10]);
				expect(dll).toMatchSnapshot();
			});
		});

		describe("push()", () => {
			it("adds a new value to the end of the list and returns the list", () => {
				const dll = new DoublyLinkedList([10, 20, 30]);

				expect(dll.push(40)).toBe(dll);
				expect(dll.tail.value).toBe(40);
				expect(dll.tail.prev.value).toBe(30);
				expect(dll.size).toBe(4);
				expect(dll.toArray()).toEqual([10, 20, 30, 40]);
				expect(backward(dll)).toEqual([40, 30, 20, 10]);
			});

			it("adds a new value to an empty list (head and tail are the same node)", () => {
				const dll = new DoublyLinkedList();

				expect(dll.push(40)).toBe(dll);
				expect(dll.head.value).toBe(40);
				expect(dll.tail).toBe(dll.head);
				expect(dll.toArray()).toEqual([40]);
			});
		});

		describe("insert()", () => {
			it("inserts a new value at the given index and returns the list", () => {
				const dll = new DoublyLinkedList([10, 20, 30]);
				expect(dll.insert(1, 40)).toBe(dll);

				expect(dll.size).toBe(4);
				expect(dll.toArray()).toEqual([10, 40, 20, 30]);
				expect(backward(dll)).toEqual([30, 20, 40, 10]);
			});

			it("inserts a new value at the start of the list (index 0)", () => {
				const dll = new DoublyLinkedList([10, 20, 30]);

				expect(dll.insert(0, 40)).toBe(dll);
				expect(dll.size).toBe(4);
				expect(dll.toArray()).toEqual([40, 10, 20, 30]);
			});

			it("inserts a new value at the end of the list (index === size)", () => {
				const dll = new DoublyLinkedList([10, 20, 30]);

				expect(dll.insert(3, 40)).toBe(dll);
				expect(dll.size).toBe(4);
				expect(dll.toArray()).toEqual([10, 20, 30, 40]);
				expect(dll.tail.value).toBe(40);
			});

			it("inserts a value in an empty list", () => {
				const dll = new DoublyLinkedList();
				dll.insert(0, 10);

				expect(dll.size).toBe(1);
				expect(dll.toArray()).toEqual([10]);
			});

			it.each([4, -1])("returns false and changes nothing when index %i is out of bounds", (index) => {
				const dll = new DoublyLinkedList([10, 20, 30]);

				expect(dll.insert(index, 500)).toBe(false);
				expect(dll.size).toBe(3);
				expect(dll.toArray()).toEqual([10, 20, 30]);
			});

			it("returns false for index 1 on an empty list", () => {
				const dll = new DoublyLinkedList();

				expect(dll.insert(1, 500)).toBe(false);
				expect(dll.size).toBe(0);
			});
		});

		describe("shift()", () => {
			it("should remove the first value from the list", () => {
				const dll = new DoublyLinkedList([10, 20, 30]);

				expect(dll.shift()).toBe(10);
				expect(dll.head.value).toEqual(20);
				expect(dll.head.prev).toBeNull();
				expect(dll.head.next.value).toEqual(30);
				expect(dll.tail.value).toEqual(30);

				expect(dll.size).toBe(2);
				expect(dll.toArray()).toEqual([20, 30]);
				expect(dll).toMatchSnapshot();
			});

			it("clears the list when removing the only node", () => {
				const dll = new DoublyLinkedList(10);

				expect(dll.shift()).toBe(10);
				expect(dll.size).toBe(0);
				expect(dll.head).toBeNull();
				expect(dll.tail).toBeNull();
			});

			it("returns undefined if the list is empty", () => {
				const dll = new DoublyLinkedList();
				expect(dll.shift()).toBeUndefined();
				expect(dll.size).toBe(0);
			});

			it("should remove all the values from the list", () => {
				const dll = new DoublyLinkedList([10, 20, 30]);

				expect(dll.shift()).toBe(10);
				expect(dll.shift()).toBe(20);
				expect(dll.shift()).toBe(30);

				expect(dll.head).toBeNull();
				expect(dll.tail).toBeNull();
				expect(dll.size).toBe(0);
				expect(dll.toArray()).toEqual([]);
				expect(dll).toMatchSnapshot();
			});
		});

		describe("pop()", () => {
			it("should remove the last value from the list", () => {
				const dll = new DoublyLinkedList([10, 20, 30]);

				expect(dll.pop()).toBe(30);
				expect(dll.tail.value).toEqual(20);
				expect(dll.tail.next).toBeNull();
				expect(dll.tail.prev.value).toEqual(10);

				expect(dll.size).toBe(2);
				expect(dll.toArray()).toEqual([10, 20]);
				expect(dll).toMatchSnapshot();
			});

			it("clears the list when removing the only node", () => {
				const dll = new DoublyLinkedList(10);

				expect(dll.pop()).toBe(10);
				expect(dll.size).toBe(0);
				expect(dll.head).toBeNull();
				expect(dll.tail).toBeNull();
			});

			it("returns undefined if the list is empty", () => {
				const dll = new DoublyLinkedList();
				expect(dll.pop()).toBeUndefined();
				expect(dll.size).toBe(0);
			});

			it("should remove all the values from the list", () => {
				const dll = new DoublyLinkedList([10, 20, 30]);

				expect(dll.pop()).toBe(30);
				expect(dll.pop()).toBe(20);
				expect(dll.pop()).toBe(10);

				expect(dll.head).toBeNull();
				expect(dll.tail).toBeNull();
				expect(dll.size).toBe(0);
				expect(dll.toArray()).toEqual([]);
				expect(dll).toMatchSnapshot();
			});
		});

		describe("remove()", () => {
			it("should remove the node at the given index", () => {
				const dll = new DoublyLinkedList([10, 20, 30, 40, 50]);

				expect(dll.remove(2)).toBe(30);
				expect(dll.size).toBe(4);
				expect(dll.toArray()).toEqual([10, 20, 40, 50]);
				expect(backward(dll)).toEqual([50, 40, 20, 10]);
				expect(dll).toMatchSnapshot();
			});

			it("removes the first node when the index is 0", () => {
				const dll = new DoublyLinkedList([10, 20, 30]);

				expect(dll.remove(0)).toBe(10);
				expect(dll.size).toBe(2);
				expect(dll.toArray()).toEqual([20, 30]);
			});

			it("removes the last node when the index is size - 1", () => {
				const dll = new DoublyLinkedList([10, 20, 30]);

				expect(dll.remove(2)).toBe(30);
				expect(dll.size).toBe(2);
				expect(dll.toArray()).toEqual([10, 20]);
				expect(dll.tail.value).toBe(20);
			});

			it("clears the list when removing the only node", () => {
				const dll = new DoublyLinkedList(10);

				expect(dll.remove(0)).toBe(10);
				expect(dll.toArray()).toEqual([]);
				expect(dll.head).toBeNull();
				expect(dll.tail).toBeNull();
			});

			// Unlike LinkedList.remove (which returns undefined), DoublyLinkedList.remove returns false when out of range — both as documented.
			it.each([3, -1])("returns false and changes nothing when index %i is out of bounds", (index) => {
				const dll = new DoublyLinkedList([10, 20, 30]);

				expect(dll.remove(index)).toBe(false);
				expect(dll.size).toBe(3);
				expect(dll.toArray()).toEqual([10, 20, 30]);
			});

			it("returns false on an empty list", () => {
				expect(new DoublyLinkedList().remove(0)).toBe(false);
			});
		});

		describe("reverse()", () => {
			it("reverses the list (5 elements) and returns it", () => {
				const dll = new DoublyLinkedList([0, 10, 20, 30, 40]);

				expect(dll.reverse()).toBe(dll);
				expect(dll.head.value).toBe(40);
				expect(dll.tail.value).toBe(0);
				expect(dll.toArray()).toEqual([40, 30, 20, 10, 0]);
			});

			it("reverses the list (2 elements)", () => {
				const dll = new DoublyLinkedList([10, 20]);
				dll.reverse();

				expect(dll.toArray()).toEqual([20, 10]);
			});

			test("does nothing on a list with only one element", () => {
				const dll = new DoublyLinkedList(0);

				expect(dll.reverse()).toBe(dll);
				expect(dll.head.value).toBe(0);
				expect(dll.tail.value).toBe(0);
				expect(dll.toArray()).toEqual([0]);
			});

			test("does nothing if the list is empty", () => {
				const dll = new DoublyLinkedList();

				expect(dll.reverse()).toBe(dll);
				expect(dll.head).toBeNull();
				expect(dll.tail).toBeNull();
			});

			it("restores the original order when reversed twice", () => {
				const dll = new DoublyLinkedList([10, 20, 30]);

				dll.reverse();
				expect(dll.toArray()).toEqual([30, 20, 10]);

				dll.reverse();
				expect(dll.toArray()).toEqual([10, 20, 30]);
			});

			it.fails("known bug: reverse does not update prev, so the list walked backwards is wrong", () => {
				const dll = new DoublyLinkedList([10, 20, 30]);

				dll.reverse();
				expect(backward(dll)).toEqual([10, 20, 30]);
			});

			it.fails("known bug: pop() after reverse() throws instead of removing the new tail", () => {
				const dll = new DoublyLinkedList([10, 20, 30]);

				dll.reverse();
				expect(dll.pop()).toBe(10);
				expect(dll.toArray()).toEqual([30, 20]);
			});

			it.fails("known bug: get() from the tail side after reverse() fails", () => {
				const dll = new DoublyLinkedList([10, 20, 30, 40]);

				dll.reverse();
				expect(dll.get(2)).toBe(20);
			});
		});

		describe("sort()", () => {
			it("sorts the list in place and returns it", () => {
				const dll = new DoublyLinkedList([50, 20, 40, 10, 30]);

				expect(dll.sort()).toBe(dll);
				expect(dll.toArray()).toEqual([10, 20, 30, 40, 50]);
				expect(backward(dll)).toEqual([50, 40, 30, 20, 10]);
				expect(dll.size).toBe(5);
			});

			it("sorts numerically, not alphabetically", () => {
				const dll = new DoublyLinkedList([100, 9, 25, 1000, -3]);

				dll.sort();
				expect(dll.toArray()).toEqual([-3, 9, 25, 100, 1000]);
			});

			it("keeps an already sorted list", () => {
				const dll = new DoublyLinkedList([10, 20, 30]);
				dll.sort();
				expect(dll.toArray()).toEqual([10, 20, 30]);
			});

			it("sorts a list with only one element", () => {
				const dll = new DoublyLinkedList(10);
				dll.sort();
				expect(dll.toArray()).toEqual([10]);
			});

			it("sorts an empty list", () => {
				const dll = new DoublyLinkedList();
				dll.sort();
				expect(dll.toArray()).toEqual([]);
				expect(dll.size).toBe(0);
			});
		});

		describe("toArray()", () => {
			it("converts the list to an array", () => {
				const dll = new DoublyLinkedList([10, 20, 30]);
				expect(dll.toArray()).toEqual([10, 20, 30]);
			});

			it("returns a new array: changing it does not change the list", () => {
				const dll = new DoublyLinkedList([10, 20, 30]);
				const arr = dll.toArray();

				arr.push(40);
				expect(dll.toArray()).toEqual([10, 20, 30]);
				expect(dll.size).toBe(3);
			});

			it("returns an empty array if the list is empty", () => {
				const dll = new DoublyLinkedList();
				expect(dll.toArray()).toEqual([]);
			});
		});
	});

	describe("Node", () => {
		it("creates a new Node with a value", () => {
			const node = new Node(10);

			expect(node.value).toBe(10);
			expect(node.next).toBeNull();
			expect(node.prev).toBeNull();
			expect(node).toMatchSnapshot();
		});

		it("creates a Node without a value", () => {
			expect(new Node().value).toBeUndefined();
		});
	});
});