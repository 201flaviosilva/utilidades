/**
 * @class
 * @name QueueNode
 * @classdesc A node of a {@link Queue}. Exported as `QueueNode`.
 * 
 * @example
 * const node = new QueueNode("A");
 * node.value; // "A"
 * node.next; // null
 * 
 * @param {*} [value] - The value to store in the node.
 * 
 * @property {*} value - The value stored in the node.
 * @property {QueueNode|null} next - The next node in the queue (the one dequeued after this), or `null`.
 */
export class Node {
	constructor(/** @type {*=} */ value) {
		/** @type {*} */
		this.value = value;
		/** @type {Node|null} */
		this.next = null;
	}
}

/**
 * @class
 * @name Queue
 * @classdesc
 * A queue (first in, first out): values are added at the end and removed from the front.
 * 
 * @see https://en.wikipedia.org/wiki/Queue_(abstract_data_type)
 * 
 * @example
 * new Queue(); // []
 * new Queue("Beep"); // ["Beep"]
 * new Queue([10, 20, 30]); // [10, 20, 30], 10 is the first to leave
 * 
 * @param {Array<*>|*} [value] - A value, or an array whose items are enqueued in order, to start the queue with.
 * 
 * @property {QueueNode|null} first - The node at the front of the queue (next to leave), or `null` when empty.
 * @property {QueueNode|null} last - The node at the end of the queue (last added), or `null` when empty.
 * @property {number} size - The number of values in the queue.
 */
export class Queue {
	constructor(/** @type {*=} */ value) {
		/** @type {Node|null} */
		this.first = null; // First node to be out
		/** @type {Node|null} */
		this.last = null; // Last node to be out
		/** @type {number} */
		this.size = 0;

		if (Array.isArray(value)) value.forEach((v) => this.enqueue(v));
		else if (value !== undefined) this.enqueue(value);
	}

	/**
	 * Adds a value to the end of the queue.
	 * 
	 * @example
	 * const q = new Queue([10, 20]);
	 * q.enqueue(30); // the queue is now [10, 20, 30]
	 * 
	 * @param {*} value - The value to add.
	 * @returns {Queue} The current queue, to allow chaining.
	 */
	enqueue(value) {
		const newNode = new Node(value);

		if (this.size === 0) {
			this.first = newNode;
			this.last = newNode;
		} else {
			this.last.next = newNode;
			this.last = newNode;
		}

		this.size++;
		return this;
	}

	/**
	 * Removes the value at the front of the queue and returns it.
	 * 
	 * @example
	 * const q = new Queue([10, 20, 30]);
	 * q.dequeue(); // 10, the queue is now [20, 30]
	 * q.dequeue(true); // the QueueNode holding 20, the queue is now [30]
	 * new Queue().dequeue(); // undefined
	 * 
	 * @param {boolean} [returnNode=false] - When `true` returns the removed node instead of its value.
	 * @returns {*|Node|undefined} The removed value (or node), or `undefined` when the queue is empty.
	 */
	dequeue(returnNode = false) {
		let temp = this.first;

		if (this.size === 0) return undefined;
		else if (this.size === 1) {
			this.first = null;
			this.last = null;
		} else {
			this.first = this.first.next;
			temp.next = null;
		}

		this.size--;
		return returnNode ? temp : temp.value;
	}

	/**
	 * Returns the value at the front of the queue without removing it.
	 * 
	 * @example
	 * const q = new Queue([10, 20, 30]);
	 * q.peek(); // 10
	 * q.peek(true); // the QueueNode holding 10
	 * new Queue().peek(); // undefined
	 * 
	 * @param {boolean} [returnNode=false] - When `true` returns the node instead of its value.
	 * @returns {*|Node|undefined} The first value (or node), or `undefined` when the queue is empty.
	 */
	peek(returnNode = false) {
		if (this.size === 0) return undefined;
		return returnNode ? this.first : this.first.value;
	}

	/**
	 * Removes every value from the queue.
	 * 
	 * @example
	 * const q = new Queue([10, 20, 30]);
	 * q.clear();
	 * q.toArray(); // []
	 * 
	 * @returns {Queue} The current queue, to allow chaining.
	 */
	clear() {
		this.first = null;
		this.last = null;
		this.size = 0;

		return this;
	}

	/**
	 * Logs every value of the queue to the console, one per line, from front to end.
	 * 
	 * @example
	 * const q = new Queue([10, 20, 30]);
	 * q.print(); // logs 10, 20 and 30
	 * 
	 * @returns {Queue} The current queue, to allow chaining.
	 */
	print() {
		let node = this.first;

		while (node) {
			console.log(node.value);
			node = node.next;
		}

		return this;
	}

	/**
	 * Checks whether the queue has no values.
	 * 
	 * @example
	 * new Queue([10, 20, 30]).isEmpty(); // false
	 * new Queue().isEmpty(); // true
	 * 
	 * @returns {boolean} `true` when the queue is empty.
	 */
	isEmpty() {
		return this.size === 0;
	}

	/**
	 * Returns a new array with the values of the queue, from front (next to leave) to end.
	 * 
	 * @example
	 * const q = new Queue([10, 20, 30]);
	 * q.toArray(); // [10, 20, 30]
	 * 
	 * @returns {Array<*>} The values of the queue.
	 */
	toArray() {
		const arr = [];

		let node = this.first;

		for (let i = 0; i < this.size; i++) {
			arr.push(node.value);
			node = node.next;
		}

		return arr;
	}
}
