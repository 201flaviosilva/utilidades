/**
 * @class
 * @name BSTNode
 * @classdesc A node of a {@link BinarySearchTree}. Exported as `BSTNode`.
 *
 * @example
 * const node = new BSTNode(10);
 * node.value; // 10
 * node.left; // null
 * node.right; // null
 *
 * @param {number} value - The value to store in the node. Must be a valid number.
 * @throws {Error} When `value` is `undefined` or is not a valid number.
 *
 * @property {number} value - The value stored in the node.
 * @property {BSTNode|null} left - The left child (smaller values), or `null`.
 * @property {BSTNode|null} right - The right child (bigger values), or `null`.
 */
export class Node {
    constructor(value: number);
    /** @type {number} */
    value: number;
    /** @type {Node|null} */
    left: Node | null;
    /** @type {Node|null} */
    right: Node | null;
}
/**
 * @class
 * @name BinarySearchTree
 * @classdesc
 * A binary search tree of numbers: the left subtree of every node holds smaller values and the right subtree bigger values.
 *
 * Duplicate values are not inserted (see {@link BinarySearchTree#add}).
 *
 * Online example {@link https://8jn8z1.csb.app/}
 *
 * @see {@link https://en.wikipedia.org/wiki/Binary_search_tree}
 *
 * @example
 * const bst = new BinarySearchTree([10, 5, 15]);
 * bst.root.value; // 10
 * bst.count; // 3
 * bst.add(1).delete(5); // methods that return the tree can be chained
 *
 * @param {number[]|number} [value] - A number, or an array of numbers added in order, to start the tree with.
 * @throws {Error} When a given value is not a valid number.
 *
 * @property {BSTNode|null} root - The root node of the tree, or `null` when the tree is empty.
 * @property {number} count - The number of values added to the tree (see {@link BinarySearchTree#add} about duplicates).
 */
export class BinarySearchTree {
    constructor(value: (number[] | number) | undefined);
    /** @type {Node|null} */
    root: Node | null;
    /** @type {number} */
    count: number;
    /**
     * Adds a value to the tree, keeping the binary search tree order.
     *
     * A value that is already in the tree is not inserted again, but `count` is still incremented.
     *
     * @example
     * const bst = new BinarySearchTree();
     * bst.add(10).add(5).add(15);
     * bst.root.left.value; // 5
     * bst.root.right.value; // 15
     *
     * @param {number} value - The number to add.
     * @returns {BinarySearchTree} The current tree, to allow chaining.
     * @throws {Error} When `value` is not a valid number.
     */
    add(value: number): BinarySearchTree;
    /**
     * Returns the smallest value in the tree, or in the subtree that starts at the node holding `value`.
     *
     * @example
     * const bst = new BinarySearchTree([10, 5, 15, 3, 12]);
     * bst.smaller(); // 3
     * bst.smaller(15); // 12
     * bst.smaller(99); // null (99 is not in the tree)
     * new BinarySearchTree().smaller(); // undefined (empty tree)
     *
     * @param {number} [value] - The value whose subtree is searched. Defaults to the root value (whole tree).
     * @returns {number|null|undefined} The smallest value; `null` when `value` is not in the tree; `undefined` when the tree is empty.
     * @throws {Error} When `value` is given and is not a valid number.
     */
    smaller(value?: number): number | null | undefined;
    /**
     * Returns the largest value in the tree, or in the subtree that starts at the node holding `value`.
     *
     * @example
     * const bst = new BinarySearchTree([10, 5, 15, 3, 12]);
     * bst.larger(); // 15
     * bst.larger(5); // 5 (5 has no right child)
     * bst.larger(99); // null (99 is not in the tree)
     * new BinarySearchTree().larger(); // undefined (empty tree)
     *
     * @param {number} [value] - The value whose subtree is searched. Defaults to the root value (whole tree).
     * @returns {number|null|undefined} The largest value; `null` when `value` is not in the tree; `undefined` when the tree is empty.
     * @throws {Error} When `value` is given and is not a valid number.
     */
    larger(value?: number): number | null | undefined;
    /**
     * @overload
     * @param {number} value
     * @param {true} [returnNode]
     * @returns {Node|null|undefined}
     */
    search(value: number, returnNode?: true | undefined): Node | null | undefined;
    /**
     * @overload
     * @param {number} value
     * @param {false} returnNode
     * @returns {true|null|undefined}
     */
    search(value: number, returnNode: false): true | null | undefined;
    /**
     * Deletes the node holding `value` from the tree. When the value is not in the tree nothing changes.
     *
     * @example
     * const bst = new BinarySearchTree([10, 5, 15]);
     * bst.delete(5); // the tree, now holding 10 and 15
     * bst.count; // 2
     * bst.delete(99, true); // null (99 is not in the tree)
     *
     * @param {number} value - The value to delete.
     * @param {boolean} [returnNode=false] - When `true` returns the deleted node instead of the tree.
     * @returns {Node|BinarySearchTree|null|undefined} The current tree; with `returnNode`, the deleted node, or `null` (not found) / `undefined` (empty tree).
     * @throws {Error} When the tree is not empty and `value` is not a valid number.
     */
    delete(value: number, returnNode?: boolean): Node | BinarySearchTree | null | undefined;
    /**
     * Returns the tree as pretty-printed JSON (2-space indentation).
     *
     * @example
     * new BinarySearchTree(1).toString();
     * // {
     * //   "root": { "value": 1, "left": null, "right": null },
     * //   "count": 1
     * // }  (each property on its own line)
     *
     * @returns {string} The JSON representation of the tree.
     */
    toString(): string;
    /**
     * Inserts a node under the given node, recursively, keeping the binary search tree order.
     * A node whose value already exists is not inserted. Used by {@link BinarySearchTree#add}.
     *
     * @param {Node} node - The node to start from.
     * @param {Node} newNode - The node to insert.
     * @returns {BinarySearchTree} The current tree.
     *
     * @private
     */
    private _insertNode;
    /**
     * Finds the parent of the given node (matched by value). The node must be in the tree.
     *
     * @param {Node} node - The node whose parent is wanted.
     * @returns {Node|null} The parent node, or `null` when the node is the root.
     *
     * @private
     */
    private _findParent;
}
/**
 * A shared, ready-to-use {@link BinarySearchTree} instance (empty when the module is loaded).
 *
 * @example
 * BinarySearchTreeInstance.add(1);
 * BinarySearchTreeInstance.add(0);
 * BinarySearchTreeInstance.delete(0);
 *
 * @type {BinarySearchTree}
 */
export const BinarySearchTreeInstance: BinarySearchTree;
