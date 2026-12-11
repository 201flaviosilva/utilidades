/**
 * @name StackNode
 * @class
 * @classdesc A node of a {@link Stack}. Exported as `StackNode`.
 * 
 * @example
 * const node = new StackNode("A");
 * node.value; // "A"
 * node.next; // null
 * 
 * @param {*} [value] - The value to store in the node.
 * 
 * @property {*} value - The value stored in the node.
 * @property {StackNode|null} next - The node below this one in the stack, or `null`.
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
 * @name Stack
 * @classdesc
 * A stack (last in, first out): values are added to and removed from the top.
 * 
 * @see https://en.wikipedia.org/wiki/Stack_(abstract_data_type)
 * 
 * @example
 * new Stack(); // []
 * new Stack("Beep"); // ["Beep"]
 * new Stack([10, 20, 30]).toArray(); // [30, 20, 10] (30 is on top)
 * 
 * @param {Array<*>|*} [value] - A value, or an array whose items are pushed in order (the last item ends on top), to start the stack with.
 * 
 * @property {StackNode|null} top - The node at the top of the stack (last pushed), or `null` when empty.
 * @property {number} size - The number of values in the stack.
 */
export class Stack {
	constructor(/** @type {*=} */ value) {
		/** @type {Node|null} */
		this.top = null;
		/** @type {number} */
		this.size = 0;

		if (Array.isArray(value)) value.forEach((v) => this.push(v));
		else if (value !== undefined) this.push(value);
	}

	/**
	 * Adds a value to the top of the stack.
	 * 
	 * @example
	 * const s = new Stack([10, 20]);
	 * s.push(30);
	 * s.toArray(); // [30, 20, 10]
	 * 
	 * @param {*} value - The value to add.
	 * @returns {Stack} The current stack, to allow chaining.
	 */
	push(value) {
		const newNode = new Node(value);

		if (this.size === 0) {
			this.top = newNode;
		} else {
			newNode.next = this.top;
			this.top = newNode;
		}

		this.size++;
		return this;
	}

	/**
	 * Removes the value at the top of the stack and returns it.
	 * 
	 * @example
	 * const s = new Stack([10, 20, 30]);
	 * s.pop(); // 30, the stack is now [20, 10]
	 * s.pop(true); // the StackNode holding 20
	 * new Stack().pop(); // undefined
	 * 
	 * @param {boolean} [returnNode=false] - When `true` returns the removed node instead of its value.
	 * @returns {*|Node|undefined} The removed value (or node), or `undefined` when the stack is empty.
	 */
	pop(returnNode = false) {
		if (this.size === 0) return undefined;

		const temp = this.top;

		this.top = temp.next;
		this.size--;

		return returnNode ? temp : temp.value;
	}

	/**
	 * Removes every value from the stack.
	 * 
	 * @example
	 * const s = new Stack([10, 20, 30]);
	 * s.clear();
	 * s.toArray(); // []
	 * 
	 * @returns {Stack} The current stack, to allow chaining.
	 */
	clear() {
		this.top = null;
		this.size = 0;

		return this;
	}

	/**
	 * Returns the value at the top of the stack without removing it.
	 * 
	 * @example
	 * const s = new Stack([10, 20, 30]);
	 * s.peek(); // 30
	 * s.peek(true); // the StackNode holding 30
	 * new Stack().peek(); // undefined
	 * 
	 * @param {boolean} [returnNode=false] - When `true` returns the node instead of its value.
	 * @returns {*|Node|undefined} The top value (or node), or `undefined` when the stack is empty.
	 */
	peek(returnNode = false) {
		if (this.size === 0) return undefined;
		return returnNode ? this.top : this.top.value;
	}

	/**
	 * Logs every value of the stack to the console, one per line, from top to bottom.
	 * 
	 * @example
	 * const s = new Stack([10, 20, 30]);
	 * s.print(); // logs 30, 20 and 10
	 * 
	 * @returns {Stack} The current stack, to allow chaining.
	 */
	print() {
		let node = this.top;

		while (node) {
			console.log(node.value);
			node = node.next;
		}

		return this;
	}

	/**
	 * Checks whether the stack has no values.
	 * 
	 * @example
	 * new Stack().isEmpty(); // true
	 * new Stack([10]).isEmpty(); // false
	 * 
	 * @returns {boolean} `true` when the stack is empty.
	 */
	isEmpty() {
		return this.size === 0;
	}

	/**
	 * Returns a new array with the values of the stack, from top (last pushed) to bottom.
	 * 
	 * @example
	 * const s = new Stack([10, 20, 30]);
	 * s.toArray(); // [30, 20, 10]
	 * 
	 * @returns {Array<*>} The values of the stack.
	 */
	toArray() {
		const arr = [];

		let node = this.top;

		for (let i = 0; i < this.size; i++) {
			arr.push(node.value);
			node = node.next;
		}

		return arr;
	}
}
