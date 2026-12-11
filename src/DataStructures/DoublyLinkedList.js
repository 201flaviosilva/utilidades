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
class Node {
	constructor(/** @type {*=} */ value) {
		/** @type {*} */
		this.value = value;
		/** @type {Node|null} */
		this.next = null;
		/** @type {Node|null} */
		this.prev = null;
	}
}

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
class DoublyLinkedList {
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
	 * const dll = new DoublyLinkedList([10, 20, 30]);
	 * dll.print(); // logs 10, 20 and 30
	 * 
	 * @returns {DoublyLinkedList} The current list, to allow chaining.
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
	 * const dll = new DoublyLinkedList([10, 20, 30]);
	 * dll.clear();
	 * dll.toArray(); // []
	 * 
	 * @returns {DoublyLinkedList} The current list, to allow chaining.
	 */
	clear() {
		this.head = null;
		this.tail = null;
		this.size = 0;
		return this;
	}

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
	get(index, returnNode = false) {
		if (index < 0 || index >= this.size) return undefined;

		let temp = this.head;

		if (index < this.size / 2) {
			for (let i = 0; i < index; i++) {
				temp = temp.next;
			}
		} else {
			temp = this.tail;
			for (let i = this.size - 1; i > index; i--) {
				temp = temp.prev;
			}
		}

		return returnNode ? temp : temp.value;
	}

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
	 * const dll = new DoublyLinkedList([10, 20, 30]);
	 * dll.unshift(0); // the list is now [0, 10, 20, 30]
	 * 
	 * @param {*} value - The value to add.
	 * @returns {DoublyLinkedList} The current list, to allow chaining.
	 */
	unshift(value) {
		if (!this.head) return this.push(value);

		const newNode = new Node(value);

		newNode.next = this.head;
		this.head.prev = newNode;
		this.head = newNode;

		this.size++;
		return this;
	}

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
	push(value) {
		const newNode = new Node(value);

		if (!this.head) {
			this.head = newNode;
			this.tail = newNode;
		} else {
			this.tail.next = newNode;
			newNode.prev = this.tail;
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
	 * const dll = new DoublyLinkedList([10, 20, 30]);
	 * dll.insert(1, 0); // the list is now [10, 0, 20, 30]
	 * dll.insert(9, 0); // false (out of range)
	 * 
	 * @param {number} index - The zero-based index, from `0` to `size`.
	 * @param {*} value - The value to insert.
	 * @returns {DoublyLinkedList|false} The current list, or `false` when `index` is out of range.
	 */
	insert(index, value) {
		if (index === 0) return this.unshift(value);
		else if (index === this.size) return this.push(value);
		else if (index < 0 || index > this.size) return false;

		const newNode = new Node(value);
		const beforeNode = this.get(index - 1, true);

		newNode.prev = beforeNode;
		newNode.next = beforeNode.next;

		beforeNode.next.prev = newNode;
		beforeNode.next = newNode;

		this.size++;
		return this;
	}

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
	shift() {
		if (this.size === 0) return;

		const temp = this.head;

		if (this.size > 1) {
			this.head = this.head.next;
			this.head.prev = null;
			temp.next = null;

			this.size--;

		} else this.clear();

		return temp.value;
	}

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
	pop() {
		if (this.size === 0) return;

		const temp = this.tail;

		if (this.size > 1) {
			this.tail = this.tail.prev;
			this.tail.next = null;
			temp.prev = null;

			this.size--;

		} else this.clear();

		return temp.value;
	}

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
	remove(index) {
		if (index < 0 || index >= this.size) return false;
		else if (index === 0) return this.shift();
		else if (index === this.size - 1) return this.pop();

		const node = this.get(index, true);
		const prev = node.prev;
		const next = node.next;

		prev.next = next;
		next.prev = prev;

		node.prev = null;
		node.next = null;

		this.size--;
		return node.value;
	}

	/**
	 * Reverses the order of the list in place.
	 * 
	 * @example
	 * const dll = new DoublyLinkedList([10, 20, 30]);
	 * dll.reverse().toArray(); // [30, 20, 10]
	 * 
	 * @returns {DoublyLinkedList} The current list, to allow chaining.
	 */
	reverse() {
		if (this.head === null || this.head === this.tail) return this;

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
	 * const dll = new DoublyLinkedList([50, 20, 40, 10, 30]);
	 * dll.sort().toArray(); // [10, 20, 30, 40, 50]
	 * 
	 * @returns {DoublyLinkedList} The current list, to allow chaining.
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
	 * const dll = new DoublyLinkedList([10, 20, 30]);
	 * dll.toArray(); // [10, 20, 30]
	 * 
	 * @returns {Array<*>} The values of the list.
	 */
	toArray() {
		const arr = [];

		let temp = this.head;
		while (temp !== null) {
			arr.push(temp.value);
			temp = temp.next;
		}

		return arr;
	}
}

export {
	DoublyLinkedList, Node
};
