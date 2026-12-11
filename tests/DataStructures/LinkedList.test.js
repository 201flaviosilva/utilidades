import { afterEach, describe, expect, it, test, vi } from "vitest";
import { DataStructures } from "./src/main";
const { LinkedList, LLNode: Node } = DataStructures;

/**
 * Returns the last node reached by walking `next` from the head (bounded by size).
 * For a consistent list it is the same object as `list.tail`.
 */
const lastNode = (list) => {
	let node = list.head;
	for (let i = 1; node !== null && node.next !== null && i <= list.size; i++) node = node.next;
	return node;
};

describe("DataStructures/LinkedList.js", () => {
	describe("LinkedList", () => {
		describe("constructor()", () => {
			it("creates a new LinkedList, starting with a value", () => {
				const ll = new LinkedList(100);

				expect(ll.head).toBeInstanceOf(Node);
				expect(ll.head.value).toBe(100);
				expect(ll.head.next).toBeNull();
				expect(ll.tail).toBe(ll.head);
				expect(ll.size).toBe(1);
			});

			it("creates a new LinkedList, starting with an array", () => {
				const ll = new LinkedList([10, 20, 30]);

				expect(ll.head.value).toBe(10);
				expect(ll.tail.value).toBe(30);
				expect(ll.tail).toBe(lastNode(ll));
				expect(ll.size).toBe(3);
				expect(ll.toArray()).toEqual([10, 20, 30]);
			});

			it.each([0, null, false, ""])("stores the falsy value %o as a single item", (value) => {
				const ll = new LinkedList(value);

				expect(ll.size).toBe(1);
				expect(ll.get(0)).toBe(value);
			});

			it("creates a new empty LinkedList", () => {
				const ll = new LinkedList();

				expect(ll.size).toBe(0);
				expect(ll.head).toBeNull();
				expect(ll.tail).toBeNull();
			});

			it("creates a new empty LinkedList, starting with an empty array", () => {
				const ll = new LinkedList([]);

				expect(ll.size).toBe(0);
				expect(ll.head).toBeNull();
				expect(ll.tail).toBeNull();
			});
		});

		describe("print()", () => {
			afterEach(() => vi.restoreAllMocks());

			it("logs every value from head to tail and returns the list", () => {
				const log = vi.spyOn(console, "log").mockImplementation(() => { });
				const ll = new LinkedList(["Apple", "Banana", "Cherry"]);

				expect(ll.print()).toBe(ll);
				expect(log.mock.calls).toEqual([["Apple"], ["Banana"], ["Cherry"]]);
			});

			it("logs nothing for an empty list", () => {
				const log = vi.spyOn(console, "log").mockImplementation(() => { });

				new LinkedList().print();
				expect(log).not.toHaveBeenCalled();
			});
		});

		describe("clear()", () => {
			it("removes all elements and returns the list", () => {
				const ll = new LinkedList([10, 20, 30]);

				expect(ll.clear()).toBe(ll);
				expect(ll.head).toBeNull();
				expect(ll.tail).toBeNull();
				expect(ll.size).toBe(0);
				expect(ll.toArray()).toEqual([]);
			});

			it("clears an empty list", () => {
				const ll = new LinkedList();

				ll.clear();
				expect(ll.size).toBe(0);
			});
		});

		describe("get()", () => {
			it.each([
				[0, 10],
				[1, 20],
				[2, 30],
			])("returns the value at index %i (%i)", (index, expected) => {
				const ll = new LinkedList([10, 20, 30]);
				expect(ll.get(index)).toBe(expected);
			});

			it("returns the node when returnNode is true", () => {
				const ll = new LinkedList([10, 20, 30]);
				const node = ll.get(1, true);

				expect(node).toBeInstanceOf(Node);
				expect(node.value).toBe(20);
				expect(node.next.value).toBe(30);
				expect(ll.get(2, true)).toBe(ll.tail);
			});

			it.each([-1, 3])("returns undefined when index %i is out of bounds", (index) => {
				const ll = new LinkedList([10, 20, 30]);
				expect(ll.get(index)).toBeUndefined();
			});

			it.each([0, 1, 10])("returns undefined for index %i of an empty list", (index) => {
				expect(new LinkedList().get(index)).toBeUndefined();
			});
		});

		describe("set()", () => {
			it("changes the value at the given index", () => {
				const ll = new LinkedList([10, 20, 30]);

				expect(ll.set(0, 100)).toBe(true);
				expect(ll.set(1, 200)).toBe(true);
				expect(ll.set(2, 300)).toBe(true);

				expect(ll.toArray()).toEqual([100, 200, 300]);
				expect(ll.size).toBe(3);
			});

			it("can set a falsy value", () => {
				const ll = new LinkedList([10, 20, 30]);

				expect(ll.set(1, 0)).toBe(true);
				expect(ll.toArray()).toEqual([10, 0, 30]);
			});

			it.each([3, -1])("returns false and changes nothing when index %i is out of bounds", (index) => {
				const ll = new LinkedList([10, 20, 30]);

				expect(ll.set(index, 500)).toBe(false);
				expect(ll.toArray()).toEqual([10, 20, 30]);
			});

			it("returns false if the list is empty", () => {
				expect(new LinkedList().set(0, 500)).toBe(false);
			});
		});

		describe("unshift()", () => {
			it("adds a new element at the start and returns the list", () => {
				const ll = new LinkedList([10, 20, 30]);

				expect(ll.unshift(5)).toBe(ll);
				expect(ll.size).toBe(4);
				expect(ll.head.value).toBe(5);
				expect(ll.head.next.value).toBe(10);
				expect(ll.tail.value).toBe(30);
				expect(ll.toArray()).toEqual([5, 10, 20, 30]);
			});

			it("adds an element to an empty list (head and tail are the same node)", () => {
				const ll = new LinkedList();

				expect(ll.unshift(10)).toBe(ll);
				expect(ll.size).toBe(1);
				expect(ll.head.value).toBe(10);
				expect(ll.head.next).toBeNull();
				expect(ll.tail).toBe(ll.head);
			});
		});

		describe("push()", () => {
			it("adds items to the end and returns the list", () => {
				const ll = new LinkedList(100);

				expect(ll.push(50)).toBe(ll);
				expect(ll.size).toBe(2);
				expect(ll.head.next.value).toBe(50);
				expect(ll.tail.value).toBe(50);

				ll.push(25);
				expect(ll.size).toBe(3);
				expect(ll.tail.value).toBe(25);
				expect(ll.tail.next).toBeNull();
				expect(ll.toArray()).toEqual([100, 50, 25]);
			});

			it("adds an item to an empty list (head and tail are the same node)", () => {
				const ll = new LinkedList();

				ll.push(10);
				expect(ll.head.value).toBe(10);
				expect(ll.tail).toBe(ll.head);
			});

			it("works again after the list was cleared", () => {
				const ll = new LinkedList([1, 2]);

				ll.clear();
				ll.push(3).push(4);
				expect(ll.toArray()).toEqual([3, 4]);
				expect(ll.tail).toBe(lastNode(ll));
			});
		});

		describe("insert()", () => {
			it("inserts a new value at the given index and returns the list", () => {
				const ll = new LinkedList([10, 20, 30]);

				expect(ll.insert(1, 40)).toBe(ll);
				expect(ll.size).toBe(4);
				expect(ll.toArray()).toEqual([10, 40, 20, 30]);
				expect(ll.tail.value).toBe(30);
			});

			it("inserts a new value at the start of the list (index 0)", () => {
				const ll = new LinkedList([10, 20, 30]);

				expect(ll.insert(0, 40)).toBe(ll);
				expect(ll.size).toBe(4);
				expect(ll.toArray()).toEqual([40, 10, 20, 30]);
			});

			it("inserts a new value at the end of the list (index === size) and moves the tail", () => {
				const ll = new LinkedList([10, 20, 30]);

				expect(ll.insert(3, 40)).toBe(ll);
				expect(ll.size).toBe(4);
				expect(ll.toArray()).toEqual([10, 20, 30, 40]);
				expect(ll.tail.value).toBe(40);
				expect(ll.tail).toBe(lastNode(ll));
			});

			it("inserts a value in an empty list", () => {
				const ll = new LinkedList();

				ll.insert(0, 10);
				expect(ll.size).toBe(1);
				expect(ll.toArray()).toEqual([10]);
				expect(ll.tail).toBe(ll.head);
			});

			it.each([4, -1])("returns false and changes nothing when index %i is out of bounds", (index) => {
				const ll = new LinkedList([10, 20, 30]);

				expect(ll.insert(index, 500)).toBe(false);
				expect(ll.size).toBe(3);
				expect(ll.toArray()).toEqual([10, 20, 30]);
			});

			it("returns false for index 1 on an empty list", () => {
				const ll = new LinkedList();

				expect(ll.insert(1, 500)).toBe(false);
				expect(ll.size).toBe(0);
			});
		});

		describe("shift()", () => {
			it("removes and returns the first element", () => {
				const ll = new LinkedList([10, 20, 30]);

				expect(ll.shift()).toBe(10);
				expect(ll.size).toBe(2);
				expect(ll.head.value).toBe(20);
				expect(ll.tail.value).toBe(30);
				expect(ll.toArray()).toEqual([20, 30]);
			});

			it("clears the list when removing the only node", () => {
				const ll = new LinkedList(10);

				expect(ll.shift()).toBe(10);
				expect(ll.size).toBe(0);
				expect(ll.head).toBeNull();
				expect(ll.tail).toBeNull();
			});

			it("returns undefined if the list is empty", () => {
				const ll = new LinkedList();

				expect(ll.shift()).toBeUndefined();
				expect(ll.size).toBe(0);
			});

			it("removes all the values in order", () => {
				const ll = new LinkedList([10, 20, 30]);

				expect(ll.shift()).toBe(10);
				expect(ll.shift()).toBe(20);
				expect(ll.shift()).toBe(30);

				expect(ll.size).toBe(0);
				expect(ll.head).toBeNull();
				expect(ll.tail).toBeNull();
			});
		});

		describe("pop()", () => {
			it("removes and returns the last element and moves the tail back", () => {
				const ll = new LinkedList([100, 50, 25, 13]);

				expect(ll.pop()).toBe(13);
				expect(ll.size).toBe(3);
				expect(ll.head.value).toBe(100);
				expect(ll.tail.value).toBe(25);
				expect(ll.tail.next).toBeNull();
				expect(ll.tail).toBe(lastNode(ll));
				expect(ll.toArray()).toEqual([100, 50, 25]);
			});

			it("leaves head and tail on the same node when one value is left", () => {
				const ll = new LinkedList([100, 50]);

				expect(ll.pop()).toBe(50);
				expect(ll.size).toBe(1);
				expect(ll.tail).toBe(ll.head);
				expect(ll.tail.next).toBeNull();
			});

			it("clears the list when removing the only node", () => {
				const ll = new LinkedList(100);

				expect(ll.pop()).toBe(100);
				expect(ll.size).toBe(0);
				expect(ll.head).toBeNull();
				expect(ll.tail).toBeNull();
			});

			it("returns undefined if the list is empty", () => {
				const ll = new LinkedList();

				expect(ll.pop()).toBeUndefined();
				expect(ll.size).toBe(0);
				expect(ll.head).toBeNull();
				expect(ll.tail).toBeNull();
			});

			it("removes all the values in reverse order", () => {
				const ll = new LinkedList([10, 20, 30]);

				expect(ll.pop()).toBe(30);
				expect(ll.pop()).toBe(20);
				expect(ll.pop()).toBe(10);
				expect(ll.toArray()).toEqual([]);
			});
		});

		describe("remove()", () => {
			it("removes and returns the node at the given index", () => {
				const ll = new LinkedList([10, 20, 30, 40, 50]);

				expect(ll.remove(2)).toBe(30);
				expect(ll.size).toBe(4);
				expect(ll.toArray()).toEqual([10, 20, 40, 50]);
				expect(ll.tail).toBe(lastNode(ll));
			});

			it("removes the first node (index 0)", () => {
				const ll = new LinkedList([10, 20, 30]);

				expect(ll.remove(0)).toBe(10);
				expect(ll.size).toBe(2);
				expect(ll.toArray()).toEqual([20, 30]);
			});

			it("removes the last node (index size - 1) and updates the tail", () => {
				const ll = new LinkedList([10, 20, 30]);

				expect(ll.remove(2)).toBe(30);
				expect(ll.tail.value).toBe(20);
				expect(ll.tail.next).toBeNull();

				ll.push(40);
				expect(ll.size).toBe(3);
				expect(ll.toArray()).toEqual([10, 20, 40]);
			});

			it("clears the list when removing the only node", () => {
				const ll = new LinkedList(10);

				expect(ll.remove(0)).toBe(10);
				expect(ll.head).toBeNull();
				expect(ll.tail).toBeNull();
			});

			// Unlike DoublyLinkedList.remove (which returns false), LinkedList.remove returns undefined when out of range — both as documented.
			it.each([-1, 3, 4])("returns undefined and changes nothing when index %i is out of bounds", (index) => {
				const ll = new LinkedList([10, 20, 30]);

				expect(ll.remove(index)).toBeUndefined();
				expect(ll.size).toBe(3);
				expect(ll.toArray()).toEqual([10, 20, 30]);
			});

			it("returns undefined on an empty list", () => {
				expect(new LinkedList().remove(0)).toBeUndefined();
			});
		});

		describe("reverse()", () => {
			it("reverses the list (5 elements) and returns it", () => {
				const ll = new LinkedList([0, 10, 20, 30, 40]);

				expect(ll.reverse()).toBe(ll);
				expect(ll.head.value).toBe(40);
				expect(ll.tail.value).toBe(0);
				expect(ll.tail.next).toBeNull();
				expect(ll.toArray()).toEqual([40, 30, 20, 10, 0]);
			});

			it("reverses the list (2 elements)", () => {
				const ll = new LinkedList([10, 20]);

				ll.reverse();
				expect(ll.toArray()).toEqual([20, 10]);
			});

			test("does nothing on a list with only one element", () => {
				const ll = new LinkedList(0);

				expect(ll.reverse()).toBe(ll);
				expect(ll.tail).toBe(ll.head);
				expect(ll.toArray()).toEqual([0]);
			});

			test("does nothing if the list is empty", () => {
				const ll = new LinkedList();

				expect(ll.reverse()).toBe(ll);
				expect(ll.head).toBeNull();
				expect(ll.tail).toBeNull();
			});

			it("restores the original order when reversed twice", () => {
				const ll = new LinkedList([10, 20, 30]);

				ll.reverse();
				expect(ll.toArray()).toEqual([30, 20, 10]);

				ll.reverse();
				expect(ll.toArray()).toEqual([10, 20, 30]);
			});

			it("keeps the list usable after reversing (push and pop use the new tail)", () => {
				const ll = new LinkedList([10, 20, 30]);

				ll.reverse();
				ll.push(0);
				expect(ll.toArray()).toEqual([30, 20, 10, 0]);
				expect(ll.pop()).toBe(0);
				expect(ll.pop()).toBe(10);
				expect(ll.toArray()).toEqual([30, 20]);
			});
		});

		describe("sort()", () => {
			it("sorts the list in place and returns it", () => {
				const ll = new LinkedList([50, 20, 40, 10, 30]);

				expect(ll.sort()).toBe(ll);
				expect(ll.toArray()).toEqual([10, 20, 30, 40, 50]);
				expect(ll.size).toBe(5);
				expect(ll.tail).toBe(lastNode(ll));
			});

			it("sorts numerically, not alphabetically", () => {
				const ll = new LinkedList([100, 9, 25, 1000, -3]);

				ll.sort();
				expect(ll.toArray()).toEqual([-3, 9, 25, 100, 1000]);
			});

			it("keeps an already sorted list", () => {
				const ll = new LinkedList([10, 20, 30]);

				ll.sort();
				expect(ll.toArray()).toEqual([10, 20, 30]);
			});

			it("sorts a list with only one element", () => {
				const ll = new LinkedList(10);

				ll.sort();
				expect(ll.toArray()).toEqual([10]);
			});

			it("sorts an empty list", () => {
				const ll = new LinkedList();

				ll.sort();
				expect(ll.toArray()).toEqual([]);
				expect(ll.size).toBe(0);
			});
		});

		describe("toArray()", () => {
			it("returns the values from head to tail", () => {
				const ll = new LinkedList([0, 10, 20, 30]);
				expect(ll.toArray()).toEqual([0, 10, 20, 30]);
			});

			it("returns a new array: changing it does not change the list", () => {
				const ll = new LinkedList([10, 20, 30]);
				const arr = ll.toArray();

				arr.push(40);
				expect(ll.toArray()).toEqual([10, 20, 30]);
				expect(ll.size).toBe(3);
			});

			it("returns an empty array for an empty list", () => {
				expect(new LinkedList().toArray()).toEqual([]);
			});
		});

		describe("End To End tests", () => {
			test("mixed operations keep size, head and tail consistent", () => {
				const ll = new LinkedList();

				ll.push(100);
				expect(ll.toArray()).toEqual([100]);

				expect(ll.pop()).toBe(100);
				expect(ll.toArray()).toEqual([]);

				ll.unshift(50).push(60).insert(1, 55);
				expect(ll.toArray()).toEqual([50, 55, 60]);
				expect(ll.tail).toBe(lastNode(ll));

				expect(ll.remove(1)).toBe(55);
				expect(ll.shift()).toBe(50);
				expect(ll.shift()).toBe(60);
				expect(ll.toArray()).toEqual([]);
				expect(ll.size).toBe(0);
				expect(ll.tail).toBeNull();
			});
		});
	});

	describe("Node", () => {
		it("creates a new Node with a value", () => {
			const node = new Node(10);

			expect(node.value).toBe(10);
			expect(node.next).toBeNull();
		});

		it("creates a Node without a value", () => {
			expect(new Node().value).toBeUndefined();
		});
	});
});