/**
 * @class
 * @name DoublyLinkedList
 * @classdesc
 * A doubly linked list: every node points to the next and to the previous node.
 *
 * @see https://en.wikipedia.org/wiki/Doubly_linked_list
 *
 * @example
 * new DoublyLinkedList(); // []
 * new DoublyLinkedList("Beep"); // ["Beep"]
 * new DoublyLinkedList([10, 20, 30]); // [10, 20, 30]
 *
 * @param {Array<*>|*} [value] - A value, or an array whose items are added in order, to start the list with.
 *
 * @property {DLLNode|null} head - The first node in the list, or `null` when empty.
 * @property {DLLNode|null} tail - The last node in the list, or `null` when empty.
 * @property {number} size - The number of nodes in the list.
 */
export class DoublyLinkedList {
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
     * const dll = new DoublyLinkedList([10, 20, 30]);
     * dll.print(); // logs 10, 20 and 30
     *
     * @returns {DoublyLinkedList} The current list, to allow chaining.
     */
    print(): DoublyLinkedList;
    /**
     * Removes every node from the list.
     *
     * @example
     * const dll = new DoublyLinkedList([10, 20, 30]);
     * dll.clear();
     * dll.toArray(); // []
     *
     * @returns {DoublyLinkedList} The current list, to allow chaining.
     */
    clear(): DoublyLinkedList;
    /**
     * Returns the value (or the node) at the given index.
     * The list is walked from the head or from the tail, whichever is closer.
     *
     * @example
     * const dll = new DoublyLinkedList([10, 20, 30]);
     * dll.get(1); // 20
     * dll.get(1, true); // the DLLNode holding 20
     * dll.get(3); // undefined (out of range)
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
     * const dll = new DoublyLinkedList([10, 20, 30]);
     * dll.set(1, 0); // true, the list is now [10, 0, 30]
     * dll.set(3, 0); // false (out of range)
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
     * const dll = new DoublyLinkedList([10, 20, 30]);
     * dll.unshift(0); // the list is now [0, 10, 20, 30]
     *
     * @param {*} value - The value to add.
     * @returns {DoublyLinkedList} The current list, to allow chaining.
     */
    unshift(value: any): DoublyLinkedList;
    /**
     * Adds a value to the end of the list.
     *
     * @example
     * const dll = new DoublyLinkedList([10, 20, 30]);
     * dll.push(40); // the list is now [10, 20, 30, 40]
     *
     * @param {*} value - The value to add.
     * @returns {DoublyLinkedList} The current list, to allow chaining.
     */
    push(value: any): DoublyLinkedList;
    /**
     * Inserts a value at the given index, moving the following values one position forward.
     * `index` may be equal to `size` (adds to the end).
     *
     * @example
     * const dll = new DoublyLinkedList([10, 20, 30]);
     * dll.insert(1, 0); // the list is now [10, 0, 20, 30]
     * dll.insert(9, 0); // false (out of range)
     *
     * @param {number} index - The zero-based index, from `0` to `size`.
     * @param {*} value - The value to insert.
     * @returns {DoublyLinkedList|false} The current list, or `false` when `index` is out of range.
     */
    insert(index: number, value: any): DoublyLinkedList | false;
    /**
     * Removes the first value of the list and returns it.
     *
     * @example
     * const dll = new DoublyLinkedList([10, 20, 30]);
     * dll.shift(); // 10, the list is now [20, 30]
     * new DoublyLinkedList().shift(); // undefined
     *
     * @returns {*|undefined} The removed value, or `undefined` when the list is empty.
     */
    shift(): any | undefined;
    /**
     * Removes the last value of the list and returns it.
     *
     * @example
     * const dll = new DoublyLinkedList([10, 20, 30]);
     * dll.pop(); // 30, the list is now [10, 20]
     * new DoublyLinkedList().pop(); // undefined
     *
     * @returns {*|undefined} The removed value, or `undefined` when the list is empty.
     */
    pop(): any | undefined;
    /**
     * Removes the value at the given index and returns it.
     *
     * @example
     * const dll = new DoublyLinkedList([10, 20, 30]);
     * dll.remove(1); // 20, the list is now [10, 30]
     * dll.remove(5); // false (out of range)
     *
     * @param {number} index - The zero-based index of the value to remove.
     * @returns {*|false} The removed value, or `false` when `index` is out of range.
     */
    remove(index: number): any | false;
    /**
     * Reverses the order of the list in place.
     *
     * @example
     * const dll = new DoublyLinkedList([10, 20, 30]);
     * dll.reverse().toArray(); // [30, 20, 10]
     *
     * @returns {DoublyLinkedList} The current list, to allow chaining.
     */
    reverse(): DoublyLinkedList;
    /**
     * Sorts the list in ascending numeric order (`(a, b) => a - b`), in place.
     * The nodes are rebuilt, so node references taken before sorting no longer belong to the list.
     *
     * @example
     * const dll = new DoublyLinkedList([50, 20, 40, 10, 30]);
     * dll.sort().toArray(); // [10, 20, 30, 40, 50]
     *
     * @returns {DoublyLinkedList} The current list, to allow chaining.
     */
    sort(): DoublyLinkedList;
    /**
     * Returns a new array with the values of the list, from head to tail.
     *
     * @example
     * const dll = new DoublyLinkedList([10, 20, 30]);
     * dll.toArray(); // [10, 20, 30]
     *
     * @returns {Array<*>} The values of the list.
     */
    toArray(): Array<any>;
}
/**
 * @class
 * @name DLLNode
 * @classdesc A node of a {@link DoublyLinkedList}. Exported as `DLLNode`.
 *
 * @example
 * const node = new DLLNode("A");
 * node.value; // "A"
 * node.next; // null
 * node.prev; // null
 *
 * @param {*} [value] - The value to store in the node.
 *
 * @property {*} value - The value stored in the node.
 * @property {DLLNode|null} next - The next node in the list, or `null`.
 * @property {DLLNode|null} prev - The previous node in the list, or `null`.
 */
export class Node {
    constructor(value: any | undefined);
    /** @type {*} */
    value: any;
    /** @type {Node|null} */
    next: Node | null;
    /** @type {Node|null} */
    prev: Node | null;
}
