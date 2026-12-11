import { describe, expect, it, test } from "vitest";
import { DataStructures } from "./src/main";
const { BinarySearchTree, BSTNode: Node } = DataStructures;

/**
 * Returns the values of a (sub)tree in order (left, node, right).
 * For a valid binary search tree the result is sorted ascending.
 */
const inOrder = (node, out = []) => {
	if (node) {
		inOrder(node.left, out);
		out.push(node.value);
		inOrder(node.right, out);
	}
	return out;
};

describe("DataStructures/BinarySearchTree.js", () => {
	/**
	 * 						100
	 * 					/		\
	 * 				50			125
	 *		          \			/   \
	 * 				  75	  111	150
	 * 				 /  \
	 * 				66   88
	 */
	const values = [100, 50, 125, 111, 75, 66, 150, 88];

	describe("BinarySearchTree", () => {
		describe("constructor()", () => {
			it("should the root be null", () => {
				const bst = new BinarySearchTree();

				expect(bst.root).toBe(null);
				expect(bst.count).toBe(0);
				expect(bst).toMatchSnapshot();
			});

			it("creates a tree with a single root node from a number", () => {
				const bst = new BinarySearchTree(100);

				expect(bst.root).toBeInstanceOf(Node);
				expect(bst.root.value).toBe(100);
				expect(bst.root.left).toBe(null);
				expect(bst.root.right).toBe(null);
				expect(bst.count).toBe(1);
			});

			it("creates a tree with 0 as root (falsy value is still added)", () => {
				const bst = new BinarySearchTree(0);

				expect(bst.root.value).toBe(0);
				expect(bst.count).toBe(1);
			});

			it("adds the items of an array in order [100, 50, 125]", () => {
				const bst = new BinarySearchTree([100, 50, 125]);

				expect(bst.root).toBeInstanceOf(Node);
				expect(bst.root.value).toBe(100);
				expect(bst.root.left.value).toBe(50);
				expect(bst.root.right.value).toBe(125);
				expect(bst.count).toBe(3);
			});

			it("creates an empty tree from an empty array", () => {
				const bst = new BinarySearchTree([]);

				expect(bst.root).toBeNull();
				expect(bst.count).toBe(0);
			});

			it.each(["A", false])("throws when the value is not a number (%s)", (value) => {
				expect(() => new BinarySearchTree(value)).toThrow("Node value must be a number.");
			});

			it("throws when an item of the array is not a number", () => {
				expect(() => new BinarySearchTree([1, "A"])).toThrow("Node value must be a number.");
			});

			it("should match a full tree with the snapshot", () => {
				const bst = new BinarySearchTree(values);

				expect(bst).toMatchSnapshot();
			});

			it("keeps the values sorted in order", () => {
				const bst = new BinarySearchTree(values);

				expect(inOrder(bst.root)).toEqual([50, 66, 75, 88, 100, 111, 125, 150]);
			});
		});

		describe("add()", () => {
			it("adds a smaller value to the left [10, 5]", () => {
				const bst = new BinarySearchTree(10);

				bst.add(5);
				expect(bst.root.left.value).toBe(5);
				expect(bst.root.right).toBeNull();
				expect(bst.count).toBe(2);
			});

			it("adds a bigger value to the right [10, 20]", () => {
				const bst = new BinarySearchTree(10);

				bst.add(20);
				expect(bst.root.right.value).toBe(20);
				expect(bst.root.left).toBeNull();
				expect(bst.count).toBe(2);
			});

			it("adds the first value as root of an empty tree", () => {
				const bst = new BinarySearchTree();

				bst.add(7);
				expect(bst.root.value).toBe(7);
				expect(bst.count).toBe(1);
			});

			it("returns the tree, to allow chaining", () => {
				const bst = new BinarySearchTree();

				expect(bst.add(10)).toBe(bst);
				bst.add(5).add(20);
				expect(inOrder(bst.root)).toEqual([5, 10, 20]);
			});

			it("does not insert a value that already exists", () => {
				const bst = new BinarySearchTree(0);

				bst.add(0);
				expect(bst.root.value).toBe(0);
				expect(bst.root.left).toBe(null);
				expect(bst.root.right).toBe(null);
			});

			it.fails("known bug: adding a duplicate value still increments count", () => {
				const bst = new BinarySearchTree([10, 5]);

				bst.add(5);
				expect(bst.count).toBe(2);
			});

			it.each(["A", false])("throws when the value is not a number (%s)", (value) => {
				const bst = new BinarySearchTree(10);

				expect(() => bst.add(value)).toThrow("Node value must be a number.");
				expect(bst.count).toBe(1);
			});

			test("[E2E] places multiple mixed values: [100, 50, 125, 111, 75, 66, 150, 88]", () => {
				const bst = new BinarySearchTree();
				values.forEach((v) => bst.add(v));

				const root = bst.root;
				expect(root.value).toBe(100);
				expect(root.left.value).toBe(50); // left
				expect(root.right.value).toBe(125); // right
				expect(root.right.left.value).toBe(111); // right -> left
				expect(root.left.right.value).toBe(75); // left -> right
				expect(root.left.right.left.value).toBe(66); // left -> right -> left
				expect(root.right.right.value).toBe(150); // right -> right
				expect(root.left.right.right.value).toBe(88); // left -> right -> right
				expect(bst.count).toBe(8);
			});
		});

		describe("smaller()", () => {
			it("returns the smallest value in the tree", () => {
				const bst = new BinarySearchTree(values);
				expect(bst.smaller()).toBe(50);
			});

			it.each([
				[100, 50],
				[50, 50],
				[125, 111],
				[111, 111],
				[75, 66],
				[66, 66],
				[150, 150],
				[88, 88],
			])("returns the smallest value of the subtree of %i → %i", (value, expected) => {
				const bst = new BinarySearchTree(values);
				expect(bst.smaller(value)).toBe(expected);
			});

			it("returns undefined if the tree is empty", () => {
				const bst = new BinarySearchTree();
				expect(bst.smaller()).toBeUndefined();
			});

			it.each([0, -100, 55, 1000])("returns null when %i is not in the tree", (value) => {
				const bst = new BinarySearchTree(values);
				expect(bst.smaller(value)).toBeNull();
			});

			it("throws when the given value is not a number", () => {
				const bst = new BinarySearchTree(values);
				expect(() => bst.smaller("A")).toThrow("Value need to be a number!");
			});
		});

		describe("larger()", () => {
			it("returns the largest value in the tree", () => {
				const bst = new BinarySearchTree(values);
				expect(bst.larger()).toBe(150);
			});

			it.each([
				[100, 150],
				[50, 88],
				[125, 150],
				[111, 111],
				[75, 88],
				[66, 66],
				[150, 150],
				[88, 88],
			])("returns the largest value of the subtree of %i → %i", (value, expected) => {
				const bst = new BinarySearchTree(values);
				expect(bst.larger(value)).toBe(expected);
			});

			it("returns undefined if the tree is empty", () => {
				const bst = new BinarySearchTree();
				expect(bst.larger()).toBeUndefined();
			});

			it.each([0, -100, 55, 1000])("returns null when %i is not in the tree", (value) => {
				const bst = new BinarySearchTree(values);
				expect(bst.larger(value)).toBeNull();
			});

			it("throws when the given value is not a number", () => {
				const bst = new BinarySearchTree(values);
				expect(() => bst.larger("A")).toThrow("Value need to be a number!");
			});
		});

		describe("search()", () => {
			it.each(values)("returns the node holding %i", (value) => {
				const bst = new BinarySearchTree(values);
				const node = bst.search(value);

				expect(node).toBeInstanceOf(Node);
				expect(node.value).toBe(value);
			});

			it("returns true instead of the node when returnNode is false", () => {
				const bst = new BinarySearchTree(values);

				expect(bst.search(100, false)).toBe(true);
				expect(bst.search(88, false)).toBe(true);
			});

			it("finds a root holding 0", () => {
				const bst = new BinarySearchTree([0, -1, 1]);
				expect(bst.search(0, false)).toBe(true);
			});

			it("returns undefined if the tree is empty", () => {
				const bst = new BinarySearchTree();
				expect(bst.search(5)).toBeUndefined();
			});

			it("returns undefined on an empty tree even for an invalid value (validation only runs on a non-empty tree)", () => {
				const bst = new BinarySearchTree();
				expect(bst.search("A")).toBeUndefined();
			});

			it.each([0, -100, 55, 1000])("returns null when %i is not in the tree", (value) => {
				const bst = new BinarySearchTree(values);

				expect(bst.search(value)).toBeNull();
				expect(bst.search(value, false)).toBeNull();
			});

			it("throws when the value is not a number", () => {
				const bst = new BinarySearchTree(values);

				expect(() => bst.search("A")).toThrowError("Value need to be a number!");
			});
		});

		describe("delete()", () => {
			it("removes the only (root) node", () => {
				const bst = new BinarySearchTree(100);

				bst.delete(100);
				expect(bst.root).toBeNull();
				expect(bst.search(100)).toBeUndefined();
				expect(bst.count).toBe(0);
			});

			it("removes leaf nodes on the left and on the right", () => {
				const bst = new BinarySearchTree([100, 50, 150]);

				bst.delete(50);
				expect(bst.search(50)).toBeNull();
				expect(bst.root.left).toBeNull();
				expect(bst.count).toBe(2);

				bst.delete(150);
				expect(bst.search(150)).toBeNull();
				expect(bst.root.right).toBeNull();
				expect(bst.count).toBe(1);
			});

			it("removes a deep leaf node (88)", () => {
				const bst = new BinarySearchTree(values);

				bst.delete(88);
				expect(bst.search(88)).toBeNull();
				expect(bst.root.left.right.right).toBeNull();
				expect(inOrder(bst.root)).toEqual([50, 66, 75, 100, 111, 125, 150]);
				expect(bst.count).toBe(7);
			});

			it("removes the root node with one left child", () => {
				const bst = new BinarySearchTree([100, 50]);

				bst.delete(100);
				expect(bst.search(100)).toBeNull();
				expect(bst.root.value).toBe(50);
				expect(bst.count).toBe(1);
			});

			it("removes the root node with one right child", () => {
				const bst = new BinarySearchTree([100, 150]);

				bst.delete(100);
				expect(bst.root.value).toBe(150);
				expect(bst.count).toBe(1);
			});

			it("removes a node with one child on the left", () => {
				const bst = new BinarySearchTree([100, 50, 25]);

				bst.delete(50);
				expect(bst.search(50)).toBeNull();
				expect(bst.root.left.value).toBe(25);
				expect(bst.count).toBe(2);
			});

			it("removes a node with one child on the right", () => {
				const bst = new BinarySearchTree([100, 125, 150]);

				bst.delete(125);
				expect(bst.search(125)).toBeNull();
				expect(bst.root.right.value).toBe(150);
				expect(bst.count).toBe(2);
			});

			it("removes a deep node with one child (50 → 75 subtree moves up)", () => {
				const bst = new BinarySearchTree(values);

				bst.delete(50);
				expect(bst.root.left.value).toBe(75);
				expect(inOrder(bst.root)).toEqual([66, 75, 88, 100, 111, 125, 150]);
				expect(bst.count).toBe(7);
			});

			it("removes a right child with two children", () => {
				const bst = new BinarySearchTree(values);

				bst.delete(125);
				expect(bst.search(125)).toBeNull();
				expect(bst.root.right.value).toBe(111);
				expect(bst.root.right.left).toBeNull();
				expect(bst.root.right.right.value).toBe(150);
				expect(inOrder(bst.root)).toEqual([50, 66, 75, 88, 100, 111, 150]);
				expect(bst.count).toBe(7);
			});

			it("removes a left child with two children", () => {
				const bst = new BinarySearchTree([100, 50, 25, 75, 125]);

				bst.delete(50);
				expect(bst.search(50)).toBeNull();
				expect(inOrder(bst.root)).toEqual([25, 75, 100, 125]);
				expect(bst.count).toBe(4);
			});

			it.fails("known bug: deleting a node with two children can break the tree order", () => {
				const bst = new BinarySearchTree([10, 5, 15, 3, 7, 4]);

				bst.delete(5);
				expect(bst.search(5)).toBeNull();
				expect(inOrder(bst.root)).toEqual([3, 4, 7, 10, 15]);
			});

			it.fails("known bug: deleting a root with two children throws instead of removing it", () => {
				const bst = new BinarySearchTree([10, 5, 15]);

				bst.delete(10);
				expect(inOrder(bst.root)).toEqual([5, 15]);
				expect(bst.count).toBe(2);
			});

			it("returns the tree, to allow chaining", () => {
				const bst = new BinarySearchTree([10, 5, 15]);

				expect(bst.delete(5)).toBe(bst);
				expect(bst.delete(99)).toBe(bst);
			});

			it("returns the deleted node when returnNode is true", () => {
				const bst = new BinarySearchTree([10, 5, 15]);
				const node = bst.delete(15, true);

				expect(node).toBeInstanceOf(Node);
				expect(node.value).toBe(15);
				expect(bst.search(15)).toBeNull();
			});

			it("does nothing and returns null (returnNode) when the value is not in the tree", () => {
				const bst = new BinarySearchTree(values);

				expect(bst.delete(0, true)).toBeNull();
				expect(bst.count).toBe(8);
			});

			it("does nothing on an empty tree", () => {
				const bst = new BinarySearchTree();

				expect(bst.delete(1)).toBe(bst);
				expect(bst.delete(1, true)).toBeUndefined();
				expect(bst.count).toBe(0);
			});

			it("throws when the value is not a number", () => {
				const bst = new BinarySearchTree(values);

				expect(() => bst.delete("A")).toThrow("Value need to be a number!");
				expect(bst.count).toBe(8);
			});
		});

		describe("toString()", () => {
			it("returns the tree as JSON indented with 2 spaces", () => {
				const bst = new BinarySearchTree(1);
				const str = bst.toString();

				expect(JSON.parse(str)).toEqual({ root: { value: 1, left: null, right: null }, count: 1 });
				expect(str).toBe(JSON.stringify({ root: { value: 1, left: null, right: null }, count: 1 }, null, 2));
			});

			it("returns an empty tree as JSON", () => {
				expect(JSON.parse(new BinarySearchTree().toString())).toEqual({ root: null, count: 0 });
			});
		});
	});

	describe("Node", () => {
		it("should have a value", () => {
			const node = new Node(100);

			expect(node.value).toBe(100);
			expect(node.left).toBeNull();
			expect(node.right).toBeNull();
			expect(node).toMatchSnapshot();
		});

		it("accepts 0 as value", () => {
			expect(new Node(0).value).toBe(0);
		});

		it("throws when the value is undefined", () => {
			expect(() => new Node()).toThrowError("Node value cannot be undefined.");
		});

		it.each([false, "A"])("throws when the value is not a number (%s)", (value) => {
			expect(() => new Node(value)).toThrowError("Node value must be a number.");
		});
	});
});