/**
 * @class
 * @name LinkedList
 * @classdesc
 * A singly linked list: every node points to the next node.
 *
 * @see https://en.wikipedia.org/wiki/Linked_list
 *
 * @example
 * new LinkedList(); // []
 * new LinkedList("Beep"); // ["Beep"]
 * new LinkedList([10, 20, 30]); // [10, 20, 30]
 *
 * @param {Array<*>|*} [value] - A value, or an array whose items are added in order, to start the list with.
 *
 * @property {LLNode|null} head - The first node in the list, or `null` when empty.
 * @property {LLNode|null} tail - The last node in the list, or `null` when empty.
 * @property {number} size - The number of nodes in the list.
 */
export class LinkedList {
    constructor(value: any | undefined);
    /** @type {Node|null} */
    head: Node | null;
    /** @type {Node|null} */
    tail: Node | null;
    /** @type {number} */
    size: number;
    /**
     * Logs every value of the list to the console, one per line, from head to tail.
     *
     * @example
     * const ll = new LinkedList(["Apple", "Banana", "Cherry"]);
     * ll.print(); // logs "Apple", "Banana" and "Cherry"
     *
     * @returns {LinkedList} The current list, to allow chaining.
     */
    print(): LinkedList;
    /**
     * Removes every node from the list.
     *
     * @example
     * const ll = new LinkedList([10, 20, 30]);
     * ll.clear();
     * ll.toArray(); // []
     *
     * @returns {LinkedList} The current list, to allow chaining.
     */
    clear(): LinkedList;
    /**
     * Returns the value (or the node) at the given index, walking the list from the head.
     *
     * @example
     * const ll = new LinkedList([10, 20, 30]);
     * ll.get(1); // 20
     * ll.get(1, true); // the LLNode holding 20
     * ll.get(3); // undefined (out of range)
     *
     * @param {number} index - The zero-based index.
     * @param {boolean} [returnNode=false] - When `true` returns the node instead of its value.
     * @returns {*|Node|undefined} The value (or node) at `index`, or `undefined` when `index` is out of range.
     */
    get(index: number, returnNode?: boolean): any | Node | undefined;
    /**
     * Replaces the value at the given index.
     *
     * @example
     * const ll = new LinkedList([10, 20, 30]);
     * ll.set(1, 0); // true, the list is now [10, 0, 30]
     * ll.set(3, 0); // false (out of range)
     *
     * @param {number} index - The zero-based index.
     * @param {*} value - The new value.
     * @returns {boolean} `true` when the value was set, `false` when `index` is out of range.
     */
    set(index: number, value: any): boolean;
    /**
     * Adds a value to the beginning of the list.
     *
     * @example
     * const ll = new LinkedList([10, 20, 30]);
     * ll.unshift(0); // the list is now [0, 10, 20, 30]
     *
     * @param {*} value - The value to add.
     * @returns {LinkedList} The current list, to allow chaining.
     */
    unshift(value: any): LinkedList;
    /**
     * Adds a value to the end of the list.
     *
     * @example
     * const ll = new LinkedList();
     * ll.push(10).push(20).push(30); // the list is now [10, 20, 30]
     *
     * @param {*} value - The value to add.
     * @returns {LinkedList} The current list, to allow chaining.
     */
    push(value: any): LinkedList;
    /**
     * Inserts a value at the given index, moving the following values one position forward.
     * `index` may be equal to `size` (adds to the end).
     *
     * @example
     * const ll = new LinkedList([10, 20, 30]);
     * ll.insert(1, 55); // the list is now [10, 55, 20, 30]
     * ll.insert(9, 0); // false (out of range)
     *
     * @param {number} index - The zero-based index, from `0` to `size`.
     * @param {*} value - The value to insert.
     * @returns {LinkedList|false} The current list, or `false` when `index` is out of range.
     */
    insert(index: number, value: any): LinkedList | false;
    /**
     * Removes the first value of the list and returns it.
     *
     * @example
     * const ll = new LinkedList([10, 20, 30]);
     * ll.shift(); // 10, the list is now [20, 30]
     * new LinkedList().shift(); // undefined
     *
     * @returns {*|undefined} The removed value, or `undefined` when the list is empty.
     */
    shift(): any | undefined;
    /**
     * Removes the last value of the list and returns it.
     * Walks the whole list to find the node before the tail.
     *
     * @example
     * const ll = new LinkedList([10, 20, 30]);
     * ll.pop(); // 30, the list is now [10, 20]
     * new LinkedList().pop(); // undefined
     *
     * @returns {*|undefined} The removed value, or `undefined` when the list is empty.
     */
    pop(): any | undefined;
    /**
     * Removes the value at the given index and returns it.
     *
     * @example
     * const ll = new LinkedList([10, 20, 30]);
     * ll.remove(1); // 20, the list is now [10, 30]
     * ll.remove(5); // undefined (out of range)
     *
     * @param {number} index - The zero-based index of the value to remove.
     * @returns {*|undefined} The removed value, or `undefined` when `index` is out of range.
     */
    remove(index: number): any | undefined;
    /**
     * Reverses the order of the list in place.
     *
     * @example
     * const ll = new LinkedList([10, 20, 30]);
     * ll.reverse().toArray(); // [30, 20, 10]
     *
     * @returns {LinkedList} The current list, to allow chaining.
     */
    reverse(): LinkedList;
    /**
     * Sorts the list in ascending numeric order (`(a, b) => a - b`), in place.
     * The nodes are rebuilt, so node references taken before sorting no longer belong to the list.
     *
     * @example
     * const ll = new LinkedList([50, 20, 40, 10, 30]);
     * ll.sort().toArray(); // [10, 20, 30, 40, 50]
     *
     * @returns {LinkedList} The current list, to allow chaining.
     */
    sort(): LinkedList;
    /**
     * Returns a new array with the values of the list, from head to tail.
     *
     * @example
     * const ll = new LinkedList([10, 20, 30]);
     * ll.toArray(); // [10, 20, 30]
     *
     * @returns {Array<*>} The values of the list.
     */
    toArray(): Array<any>;
}
/**
 * @class
 * @name LLNode
 * @classdesc A node of a {@link LinkedList}. Exported as `LLNode`.
 *
 * @example
 * const node = new LLNode("A");
 * node.value; // "A"
 * node.next; // null
 *
 * @param {*} [value] - The value to store in the node.
 *
 * @property {*} value - The value stored in the node.
 * @property {LLNode|null} next - The next node in the list, or `null`.
 */
export class Node {
    constructor(value: any | undefined);
    /** @type {*} */
    value: any;
    /** @type {Node|null} */
    next: Node | null;
}
