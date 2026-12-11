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
class Node {
	constructor(/** @type {*=} */ value) {
		/** @type {*} */
		this.value = value;
		/** @type {Node|null} */
		this.next = null;
	}
}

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
class LinkedList {
	constructor(/** @type {*=} */ value) {
		/** @type {Node|null} */
		this.head = null; // first node to be added
		/** @type {Node|null} */
		this.tail = null;  // last node to be added
		/** @type {number} */
		this.size = 0;

		if (Array.isArray(value)) value.forEach((v) => this.push(v));
		else if (value !== undefined) this.push(value);
	}

	/**
	 * Logs every value of the list to the console, one per line, from head to tail.
	 * 
	 * @example
	 * const ll = new LinkedList(["Apple", "Banana", "Cherry"]);
	 * ll.print(); // logs "Apple", "Banana" and "Cherry"
	 * 
	 * @returns {LinkedList} The current list, to allow chaining.
	 */
	print() {
		let temp = this.head;
		while (temp !== null) {
			console.log(temp.value);
			temp = temp.next;
		}
		return this;
	}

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
	clear() {
		this.head = null;
		this.tail = null;
		this.size = 0;
		return this;
	}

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
	get(index, returnNode = false) {
		if (index < 0 || index >= this.size) return undefined;

		let temp = this.head;
		for (let i = 0; i < index; i++) {
			temp = temp.next;
		}

		return returnNode ? temp : temp.value;
	}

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
	set(index, value) {
		const node = this.get(index, true);
		if (!node) return false;

		node.value = value;
		return true;
	}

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
	unshift(value) {
		const newNode = new Node(value);
		newNode.next = this.head;
		this.head = newNode;

		if (!this.tail) this.tail = newNode;

		this.size++;

		return this;
	}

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
	push(value) {
		const newNode = new Node(value);
		if (!this.head) {
			this.head = newNode;
			this.tail = newNode;
		} else {
			this.tail.next = newNode;
			this.tail = newNode;
		}

		this.size++;
		return this;
	}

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
	insert(index, value) {
		if (index === 0) return this.unshift(value);
		else if (index === this.size) return this.push(value);
		else if (index < 0 || index > this.size) return false;

		const newNode = new Node(value);
		const temp = this.get(index - 1, true);

		newNode.next = temp.next;
		temp.next = newNode;

		this.size++;
		return this;
	}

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
	shift() {
		if (!this.size) return undefined;

		const removedValue = this.head.value;

		this.head = this.head.next;

		this.size--;

		if (this.size === 0) this.clear();
		return removedValue;
	}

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
	pop() {
		if (this.size === 0) return undefined;

		let pre = this.head;
		let temp = this.head;
		while (temp.next !== null) {
			pre = temp;
			temp = temp.next;
		}

		this.tail = pre;
		this.tail.next = null;

		this.size--;

		if (this.size === 0) this.clear();
		return temp.value;
	}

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
	remove(index) {
		if (index < 0 || index >= this.size) return undefined;
		if (index === 0) return this.shift();
		if (index === this.size - 1) return this.pop();

		const before = this.get(index - 1, true); // Element before to remove
		const temp = before.next; // Current element to remove
		before.next = temp.next;
		temp.next = null;

		this.size--;
		return temp.value;
	}

	/**
	 * Reverses the order of the list in place.
	 * 
	 * @example
	 * const ll = new LinkedList([10, 20, 30]);
	 * ll.reverse().toArray(); // [30, 20, 10]
	 * 
	 * @returns {LinkedList} The current list, to allow chaining.
	 */
	reverse() {
		let temp = this.head;
		this.head = this.tail;
		this.tail = temp;

		let prev = null;
		let next;

		for (let i = 0; i < this.size; i++) {
			next = temp.next;
			temp.next = prev;
			prev = temp;
			temp = next;
		}

		return this;
	}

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
	sort() {
		const arr = this.toArray();
		arr.sort((a, b) => a - b);
		this.clear();
		arr.forEach(el => this.push(el));
		return this;
	}

	/**
	 * Returns a new array with the values of the list, from head to tail.
	 * 
	 * @example
	 * const ll = new LinkedList([10, 20, 30]);
	 * ll.toArray(); // [10, 20, 30]
	 * 
	 * @returns {Array<*>} The values of the list.
	 */
	toArray() {
		const result = [];

		let temp = this.head;
		while (temp !== null) {
			result.push(temp.value);
			temp = temp.next;
		}

		return result;
	}
}

export {
	LinkedList, Node
};