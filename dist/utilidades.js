// \0rolldown/runtime.js
var e = Object.defineProperty, t = (t, n) => {
	let r = Object.setPrototypeOf({}, null);
	for (var i in t) e(r, i, {
		get: t[i],
		enumerable: !0
	});
	return n & 1 || e(r, Symbol.toStringTag, { value: "Module" }), n & 2 ? r : Object.preventExtensions(r);
};
// src/Arrays/allEqual.js
function n(e) {
	return e.every((t) => JSON.stringify(t) === JSON.stringify(e[0]));
}
// src/Arrays/choice.js
function r(e) {
	return e[Math.floor(Math.random() * e.length)];
}
// src/Arrays/chunk.js
function i(e, t = 1) {
	let n = [];
	for (let r = 0; r < e.length; r += t) n.push(e.slice(r, r + t));
	return n;
}
// src/Arrays/findBigObject.js
function a(e, t, n = !1) {
	let r = Math.max(...e.map((e) => e[t]));
	return n ? r : e.find((e) => e[t] === r);
}
// src/Arrays/findLowObject.js
function o(e, t, n = !1) {
	let r = Math.min(...e.map((e) => e[t]));
	return n ? r : e.find((e) => e[t] === r);
}
// src/Arrays/isItemInCommon.js
function s(e, t) {
	return e.some((e) => t.includes(e));
}
// src/Arrays/isSorted.js
function c(e = []) {
	for (let t = 0; t < e.length - 1; t++) if (e[t] > e[t + 1]) return !1;
	return !0;
}
// src/Arrays/move.js
function l(e = [], t = 1) {
	for (let n = 0; n < t; n++) {
		let t = e[e.length - 1];
		for (let n = e.length - 2; n >= 0; n--) {
			let r = e[n];
			e[n] = t, t = r;
		}
		e[e.length - 1] = t;
	}
	return e;
}
function u(e = [], t = 1) {
	for (let n = 0; n < t; n++) {
		let t = e[0];
		for (let n = 1; n < e.length; n++) {
			let r = e[n];
			e[n] = t, t = r;
		}
		e[0] = t;
	}
	return e;
}
// src/Arrays/removeDuplicatesObj.js
function d(e, t) {
	let n = /* @__PURE__ */ new Set();
	return e.filter((e) => {
		let r = e[t];
		return !n.has(r) && (n.add(r), !0);
	});
}
// src/Arrays/shuffle.js
function f(e, t = !0) {
	let n = t ? e : [...e];
	for (let e = n.length - 1; e > 0; e--) {
		let t = Math.floor(Math.random() * (e + 1));
		[n[e], n[t]] = [n[t], n[e]];
	}
	return n;
}
// src/Arrays/sortAscending.js
function p(e, t = !1) {
	return t ? e.sort((e, t) => e - t) : [...e].sort((e, t) => e - t);
}
// src/Arrays/sortAscendingObject.js
function ee(e, t, n = !1) {
	return n ? e.sort((e, n) => e[t] - n[t]) : [...e].sort((e, n) => e[t] - n[t]);
}
// src/Arrays/sortDescending.js
function m(e, t = !1) {
	return t ? e.sort((e, t) => t - e) : [...e].sort((e, t) => t - e);
}
// src/Arrays/sortDescendingObject.js
function te(e, t, n = !1) {
	return n ? e.sort((e, n) => n[t] - e[t]) : [...e].sort((e, n) => n[t] - e[t]);
}
// src/Arrays/index.js
var ne = /* @__PURE__ */ t({
	allEqual: () => n,
	choice: () => r,
	chunk: () => i,
	findBigObject: () => a,
	findLowObject: () => o,
	isItemInCommon: () => s,
	isSorted: () => c,
	moveLeft: () => l,
	moveRight: () => u,
	removeDuplicatesObj: () => d,
	shuffle: () => f,
	sortAscending: () => p,
	sortAscendingObject: () => ee,
	sortDescending: () => m,
	sortDescendingObject: () => te
});
// src/Maths/isValidNumber.js
function h(e) {
	return typeof e == "number" && !isNaN(e);
}
// src/DataStructures/BinarySearchTree.js
var g = class {
	constructor(e) {
		if (e === void 0) throw Error("Node value cannot be undefined.");
		if (!h(e)) throw Error("Node value must be a number.");
		this.value = e, this.left = null, this.right = null;
	}
}, _ = class {
	constructor(e) {
		this.root = null, this.count = 0, Array.isArray(e) ? e.forEach((e) => this.add(e)) : e !== void 0 && this.add(e);
	}
	add(e) {
		if (!h(e)) throw Error("Node value must be a number.");
		let t = new g(e);
		return this.root === null ? this.root = t : this._insertNode(this.root, t), this.count++, this;
	}
	smaller(e) {
		if (!this.root) return;
		let t = this.search(e ?? this.root.value);
		if (!t) return null;
		do
			if (t.left === null) return t.value;
			else t = t.left;
		while (t);
	}
	larger(e) {
		if (!this.root) return;
		let t = this.search(e ?? this.root.value);
		if (!t) return null;
		do
			if (t.right === null) return t.value;
			else t = t.right;
		while (t);
	}
	search(e, t = !0) {
		if (!this.root) return;
		if (!h(e)) throw Error("Value need to be a number!");
		let n = this.root;
		for (; n;) if (e === n.value) return !t || n;
		else n = n.value > e ? n.left : n.right;
		return null;
	}
	delete(e, t = !1) {
		let n = this.search(e);
		if (!n) return t ? n : this;
		let r = this._findParent(n);
		if (n.left === null && n.right === null) r ? r.left === n ? r.left = null : r.right = null : this.root = null;
		else if (n.left === null || n.right === null) r ? r.left === n ? r.left = n.left || n.right : r.right = n.left || n.right : this.root = n.left || n.right;
		else {
			let e = this.smaller(n.value);
			return this.delete(e), r.left === n ? r.left.value = e : r.right.value = e, t ? n : this;
		}
		return this.count--, t ? n : this;
	}
	toString() {
		return JSON.stringify(this, null, 2);
	}
	_insertNode(e, t) {
		return t.value === e.value || (t.value < e.value ? e.left === null ? e.left = t : this._insertNode(e.left, t) : e.right === null ? e.right = t : this._insertNode(e.right, t)), this;
	}
	_findParent({ value: e }) {
		let t = this.root;
		for (; t;) if (e > t.value) {
			if (t.right.value === e) return t;
			t = t.right;
		} else if (e < t.value) {
			if (t.left.value === e) return t;
			t = t.left;
		} else return null;
		return null;
	}
}, re = new _(), v = class {
	constructor(e) {
		this.value = e, this.next = null, this.prev = null;
	}
}, ie = class {
	constructor(e) {
		this.head = null, this.tail = null, this.size = 0, Array.isArray(e) ? e.forEach((e) => this.push(e)) : e !== void 0 && this.push(e);
	}
	print() {
		let e = this.head;
		for (; e !== null;) console.log(e.value), e = e.next;
		return this;
	}
	clear() {
		return this.head = null, this.tail = null, this.size = 0, this;
	}
	get(e, t = !1) {
		if (e < 0 || e >= this.size) return;
		let n = this.head;
		if (e < this.size / 2) for (let t = 0; t < e; t++) n = n.next;
		else {
			n = this.tail;
			for (let t = this.size - 1; t > e; t--) n = n.prev;
		}
		return t ? n : n.value;
	}
	set(e, t) {
		let n = this.get(e, !0);
		return n ? (n.value = t, !0) : !1;
	}
	unshift(e) {
		if (!this.head) return this.push(e);
		let t = new v(e);
		return t.next = this.head, this.head.prev = t, this.head = t, this.size++, this;
	}
	push(e) {
		let t = new v(e);
		return this.head ? (this.tail.next = t, t.prev = this.tail, this.tail = t) : (this.head = t, this.tail = t), this.size++, this;
	}
	insert(e, t) {
		if (e === 0) return this.unshift(t);
		if (e === this.size) return this.push(t);
		if (e < 0 || e > this.size) return !1;
		let n = new v(t), r = this.get(e - 1, !0);
		return n.prev = r, n.next = r.next, r.next.prev = n, r.next = n, this.size++, this;
	}
	shift() {
		if (this.size === 0) return;
		let e = this.head;
		return this.size > 1 ? (this.head = this.head.next, this.head.prev = null, e.next = null, this.size--) : this.clear(), e.value;
	}
	pop() {
		if (this.size === 0) return;
		let e = this.tail;
		return this.size > 1 ? (this.tail = this.tail.prev, this.tail.next = null, e.prev = null, this.size--) : this.clear(), e.value;
	}
	remove(e) {
		if (e < 0 || e >= this.size) return !1;
		if (e === 0) return this.shift();
		if (e === this.size - 1) return this.pop();
		let t = this.get(e, !0), n = t.prev, r = t.next;
		return n.next = r, r.prev = n, t.prev = null, t.next = null, this.size--, t.value;
	}
	reverse() {
		if (this.head === null || this.head === this.tail) return this;
		let e = this.head;
		this.head = this.tail, this.tail = e;
		let t = null, n;
		for (let r = 0; r < this.size; r++) n = e.next, e.next = t, t = e, e = n;
		return this;
	}
	sort() {
		let e = this.toArray();
		return e.sort((e, t) => e - t), this.clear(), e.forEach((e) => this.push(e)), this;
	}
	toArray() {
		let e = [], t = this.head;
		for (; t !== null;) e.push(t.value), t = t.next;
		return e;
	}
}, y = class {
	constructor(e) {
		this.value = e, this.next = null;
	}
}, b = class {
	constructor(e) {
		this.head = null, this.tail = null, this.size = 0, Array.isArray(e) ? e.forEach((e) => this.push(e)) : e !== void 0 && this.push(e);
	}
	print() {
		let e = this.head;
		for (; e !== null;) console.log(e.value), e = e.next;
		return this;
	}
	clear() {
		return this.head = null, this.tail = null, this.size = 0, this;
	}
	get(e, t = !1) {
		if (e < 0 || e >= this.size) return;
		let n = this.head;
		for (let t = 0; t < e; t++) n = n.next;
		return t ? n : n.value;
	}
	set(e, t) {
		let n = this.get(e, !0);
		return n ? (n.value = t, !0) : !1;
	}
	unshift(e) {
		let t = new y(e);
		return t.next = this.head, this.head = t, this.tail ||= t, this.size++, this;
	}
	push(e) {
		let t = new y(e);
		return this.head ? (this.tail.next = t, this.tail = t) : (this.head = t, this.tail = t), this.size++, this;
	}
	insert(e, t) {
		if (e === 0) return this.unshift(t);
		if (e === this.size) return this.push(t);
		if (e < 0 || e > this.size) return !1;
		let n = new y(t), r = this.get(e - 1, !0);
		return n.next = r.next, r.next = n, this.size++, this;
	}
	shift() {
		if (!this.size) return;
		let e = this.head.value;
		return this.head = this.head.next, this.size--, this.size === 0 && this.clear(), e;
	}
	pop() {
		if (this.size === 0) return;
		let e = this.head, t = this.head;
		for (; t.next !== null;) e = t, t = t.next;
		return this.tail = e, this.tail.next = null, this.size--, this.size === 0 && this.clear(), t.value;
	}
	remove(e) {
		if (e < 0 || e >= this.size) return;
		if (e === 0) return this.shift();
		if (e === this.size - 1) return this.pop();
		let t = this.get(e - 1, !0), n = t.next;
		return t.next = n.next, n.next = null, this.size--, n.value;
	}
	reverse() {
		let e = this.head;
		this.head = this.tail, this.tail = e;
		let t = null, n;
		for (let r = 0; r < this.size; r++) n = e.next, e.next = t, t = e, e = n;
		return this;
	}
	sort() {
		let e = this.toArray();
		return e.sort((e, t) => e - t), this.clear(), e.forEach((e) => this.push(e)), this;
	}
	toArray() {
		let e = [], t = this.head;
		for (; t !== null;) e.push(t.value), t = t.next;
		return e;
	}
}, x = class {
	constructor(e) {
		this.value = e, this.next = null;
	}
}, ae = class {
	constructor(e) {
		this.first = null, this.last = null, this.size = 0, Array.isArray(e) ? e.forEach((e) => this.enqueue(e)) : e !== void 0 && this.enqueue(e);
	}
	enqueue(e) {
		let t = new x(e);
		return this.size === 0 ? (this.first = t, this.last = t) : (this.last.next = t, this.last = t), this.size++, this;
	}
	dequeue(e = !1) {
		let t = this.first;
		if (this.size !== 0) return this.size === 1 ? (this.first = null, this.last = null) : (this.first = this.first.next, t.next = null), this.size--, e ? t : t.value;
	}
	peek(e = !1) {
		if (this.size !== 0) return e ? this.first : this.first.value;
	}
	clear() {
		return this.first = null, this.last = null, this.size = 0, this;
	}
	print() {
		let e = this.first;
		for (; e;) console.log(e.value), e = e.next;
		return this;
	}
	isEmpty() {
		return this.size === 0;
	}
	toArray() {
		let e = [], t = this.first;
		for (let n = 0; n < this.size; n++) e.push(t.value), t = t.next;
		return e;
	}
}, S = class {
	constructor(e) {
		this.value = e, this.next = null;
	}
}, oe = class {
	constructor(e) {
		this.top = null, this.size = 0, Array.isArray(e) ? e.forEach((e) => this.push(e)) : e !== void 0 && this.push(e);
	}
	push(e) {
		let t = new S(e);
		return this.size === 0 || (t.next = this.top), this.top = t, this.size++, this;
	}
	pop(e = !1) {
		if (this.size === 0) return;
		let t = this.top;
		return this.top = t.next, this.size--, e ? t : t.value;
	}
	clear() {
		return this.top = null, this.size = 0, this;
	}
	peek(e = !1) {
		if (this.size !== 0) return e ? this.top : this.top.value;
	}
	print() {
		let e = this.top;
		for (; e;) console.log(e.value), e = e.next;
		return this;
	}
	isEmpty() {
		return this.size === 0;
	}
	toArray() {
		let e = [], t = this.top;
		for (let n = 0; n < this.size; n++) e.push(t.value), t = t.next;
		return e;
	}
}, se = /* @__PURE__ */ t({
	BSTNode: () => g,
	BinarySearchTree: () => _,
	BinarySearchTreeInstance: () => re,
	DLLNode: () => v,
	DoublyLinkedList: () => ie,
	LLNode: () => y,
	LinkedList: () => b,
	Queue: () => ae,
	QueueNode: () => x,
	Stack: () => oe,
	StackNode: () => S
});
// src/Maths/sum.js
function C(...e) {
	return e.reduce((e, t) => e + t, 0);
}
// src/Maths/average.js
function ce(...e) {
	return e.length ? C(...e) / e.length : 0;
}
// src/Maths/clamp.js
function w(e, t = 0, n = 1) {
	return Math.min(n, Math.max(t, e));
}
// src/Maths/degreesToRadians.js
function le(e) {
	return Math.PI / 180 * e;
}
// src/Maths/divideEvenly.js
function ue(e = 0, t = 10, n = 5) {
	let r = [], i = (t - e) / (n - 1);
	for (let t = 0; t < n; t++) r.push(e + i * t);
	return r;
}
function de(e = 3, t = 5) {
	if (e <= 1) return [0];
	let n = [];
	for (let r = 0; r < e; r++) n.push(-t + 2 * t * r / (e - 1));
	return n;
}
// src/Maths/division.js
function fe(...e) {
	if (!e.length) return 0;
	if (e.length === 1) return e[0];
	let t = e[0];
	for (let n = 1; n < e.length; n++) t /= e[n];
	return t;
}
// src/Maths/factorial.js
function T(e) {
	return e <= 1 ? e : e * T(e - 1);
}
// src/Maths/getPositionWithAngleDistance.js
function pe(e, t, n = {
	x: 0,
	y: 0
}) {
	return {
		x: t * Math.cos(e) + n.x,
		y: t * Math.sin(e) + n.y
	};
}
// src/Maths/invertedLerp.js
function me(e, t, n) {
	return w((e - t) / (n - t));
}
// src/Maths/isDecimal.js
function he(e) {
	if (typeof e != "number" || isNaN(e) || !isFinite(e)) throw Error("Input must be a finite number");
	return e % 1 != 0;
}
// src/Maths/isEvenOdd.js
function E(e) {
	return e % 2 == 0;
}
function ge(e) {
	return Math.abs(e % 2) === 1;
}
// src/Maths/isMultipleOf.js
function _e(e, t) {
	return e % t == 0;
}
// src/Maths/isNarcissisticNumber.js
function ve(e) {
	let t = String(e), n = 0;
	for (let e = 0; e < t.length; e++) n += t[e] ** +t.length;
	return n === e;
}
// src/Maths/lerp.js
function ye(e, t, n) {
	return t + (n - t) * e;
}
// src/Maths/map.js
function be(e, t, n, r, i) {
	return (e - t) * (i - r) / (n - t) + r;
}
// src/Maths/median.js
function xe(...e) {
	let { length: t } = e;
	return t ? (p(e, !0), E(t) ? (e[t / 2 - 1] + e[t / 2]) / 2 : e[(t - 1) / 2]) : 0;
}
// src/Maths/mode.js
function D(...e) {
	if (e.length === 1) return e[0];
	let t = /* @__PURE__ */ new Map(), n = e[0], r = 0;
	for (let i of e) {
		let e = (t.get(i) || 0) + 1;
		t.set(i, e), r < e && (n = i, r = e);
	}
	return n;
}
// src/Maths/multiplication.js
function O(...e) {
	return e.reduce((e, t) => e * t, 1);
}
// src/Maths/negative.js
function k(e) {
	return e === 0 ? 0 : -Math.abs(e);
}
// src/Maths/percentage.js
function A(e, t) {
	return 100 * e / t;
}
// src/Maths/radiansToDegrees.js
function j(e) {
	return 180 / Math.PI * e;
}
// src/Maths/range.js
function M(e, t, n = 1, r = []) {
	let i = [];
	for (let a = e; a < t + 1; a += n) {
		let e = !1;
		r.forEach(({ start: t, end: n }) => {
			a >= t && a <= n && (e = !0);
		}), e || i.push(a);
	}
	return i;
}
// src/Maths/roundNumber.js
function Se(e, t = 2) {
	if (typeof e != "number") throw TypeError("The `num` parameter must be a number");
	if (typeof t != "number") throw TypeError("The `maxOfDecimals` parameter must be a number");
	if (t < 0) throw RangeError("The `maxOfDecimals` parameter must be greater than or equal to 0");
	let n = e.toString().indexOf(".") + 1;
	return n > 0 && e.toString().substring(n).length > t ? parseFloat(e.toFixed(t)) : e;
}
// src/Maths/subtraction.js
function Ce(...e) {
	if (!e.length) return 0;
	if (e.length === 1) return e[0];
	let t = e[0];
	for (let n = 1; n < e.length; n++) {
		if (typeof e[n] != "number") throw Error(`The element at position ${n} is not a number`);
		t -= e[n];
	}
	return t;
}
// src/Maths/index.js
var we = /* @__PURE__ */ t({
	average: () => ce,
	clamp: () => w,
	degreesToRadians: () => le,
	divideEvenly: () => ue,
	divideEvenlyWithSpread: () => de,
	division: () => fe,
	factorial: () => T,
	getPositionWithAngleDistance: () => pe,
	invertedLerp: () => me,
	isDecimal: () => he,
	isEven: () => E,
	isMultipleOf: () => _e,
	isNarcissisticNumber: () => ve,
	isOdd: () => ge,
	isValidNumber: () => h,
	lerp: () => ye,
	map: () => be,
	median: () => xe,
	mode: () => D,
	multiplication: () => O,
	negative: () => k,
	percentage: () => A,
	radiansToDegrees: () => j,
	range: () => M,
	roundNumber: () => Se,
	subtraction: () => Ce,
	sum: () => C
});
// src/Physics/calculateAngles.js
function N(e, t, n, r) {
	return Math.atan2(r - t, n - e);
}
function Te(e, t) {
	return N(e.x, e.y, t.x, t.y);
}
function P(e, t, n, r) {
	return j(N(e, t, n, r));
}
function Ee(e, t) {
	return P(e.x, e.y, t.x, t.y);
}
function F(e, t) {
	let n = Math.min(e.x + e.width, t.x + t.width) - Math.max(e.x, t.x), r = Math.min(e.y + e.height, t.y + t.height) - Math.max(e.y, t.y);
	return Math.atan2(r, n);
}
function De(e, t, n, r, i, a, o, s) {
	return F({
		x: e + n / 2,
		y: t + r / 2,
		width: n,
		height: r
	}, {
		x: i + o / 2,
		y: a + s / 2,
		width: o,
		height: s
	});
}
// src/Physics/calculateDimensions.js
function Oe(e) {
	return Math.PI * e * e;
}
function ke(e, t) {
	return e * t;
}
function Ae(e) {
	return 2 * Math.PI * e;
}
function I(e, t) {
	return 2 * (e + t);
}
function je(e) {
	return I(e.width, e.height);
}
function L(e, t) {
	return e + t / 2;
}
function R(e, t) {
	return e + t / 2;
}
function z(e, t, n, r) {
	return {
		x: L(e, n),
		y: R(t, r)
	};
}
function Me(e) {
	return L(e.x, e.width);
}
function Ne(e) {
	return R(e.y, e.height);
}
function Pe(e) {
	return z(e.x, e.y, e.width, e.height);
}
function B(e, t, n, r) {
	return [
		{
			x: e,
			y: t
		},
		{
			x: e + n,
			y: t
		},
		{
			x: e + n,
			y: t + r
		},
		{
			x: e,
			y: t + r
		}
	];
}
function Fe(e) {
	return B(e.x, e.y, e.width, e.height);
}
// src/Physics/calculateDistances.js
function V(e, t, n, r) {
	return Math.sqrt((e - n) * (e - n) + (t - r) * (t - r));
}
function Ie(e, t) {
	return V(e.x, e.y, t.x, t.y);
}
function H(e, t) {
	return V(e.x, e.y, t.x, t.y) - (e.radius + t.radius);
}
function Le(e, t, n, r, i, a) {
	return H({
		x: e,
		y: t,
		radius: n
	}, {
		x: r,
		y: i,
		radius: a
	});
}
function U(e, t) {
	return (Math.min(e.x + e.width, t.x + t.width) - Math.max(e.x, t.x)) * (Math.min(e.y + e.height, t.y + t.height) - Math.max(e.y, t.y));
}
function Re(e, t, n, r, i, a, o, s) {
	return U({
		x: e + n / 2,
		y: t + r / 2,
		width: n,
		height: r
	}, {
		x: i + o / 2,
		y: a + s / 2,
		width: o,
		height: s
	});
}
// src/Physics/topDownCarMovimentation.js
function ze({ keys: e = {
	forward: !1,
	left: !1,
	right: !1,
	reverse: !1
}, x: t, y: n, speed: r, acceleration: i, maxSpeed: a = 1e400, friction: o = 0, rotation: s, rotationSpeed: c, bounds: l = {
	x: {
		min: -1e400,
		max: 1e400
	},
	y: {
		min: -1e400,
		max: 1e400
	}
} }) {
	e.forward ? r += i : e.reverse && (r -= i);
	let u = Number(e.reverse) + 1;
	if (r > a ? r = a / u : r < -a / 2 && (r = -a / 2), r > 0 ? r -= o : r < 0 && (r += o), Math.abs(r) < o && (r = 0), r) {
		let t = r > 0 ? 1 : -1;
		e.left && (s -= c * t), e.right && (s += c * t);
	}
	let d = t + Math.sin(s) * r, f = n - Math.cos(s) * r;
	return {
		x: w(d, l.x.min, l.x.max),
		y: w(f, l.y.min, l.y.max),
		speed: r,
		rotation: s
	};
}
// src/Physics/Vector2.js
var Be = class e {
	constructor(e = 0, t = e) {
		this.x = 0, this.y = 0, this.set(e, t);
	}
	set(e = 0, t = e) {
		return typeof e == "object" ? (this.x = e.x || 0, this.y = e.y || 0) : (this.x = e || 0, this.y = t || 0), this;
	}
	clone() {
		return new e(this.x, this.y);
	}
	add(e) {
		return this.x += e.x, this.y += e.y, this;
	}
	subtract(e) {
		return this.x -= e.x, this.y -= e.y, this;
	}
	scale(e = 1) {
		return this.x *= e, this.y *= e, this;
	}
	multiply(e) {
		return this.x *= e.x, this.y *= e.y, this;
	}
	divide(e) {
		return this.x /= e.x, this.y /= e.y, this;
	}
	dot(e) {
		return this.x * e.x + this.y * e.y;
	}
	moveTowards(t = e.zero(), n = 1) {
		n = w(n, 0, 1);
		let r = t.clone().subtract(this).scale(n);
		return this.add(r);
	}
	magnitude() {
		return Math.sqrt(this.magnitudeSqr());
	}
	magnitudeSqr() {
		return this.x * this.x + this.y * this.y;
	}
	distance(t = e.zero()) {
		return Math.sqrt(this.distanceSqr(t));
	}
	distanceSqr(t = e.zero()) {
		let n = this.x - t.x, r = this.y - t.y;
		return n * n + r * r;
	}
	normalize() {
		let e = this.magnitude();
		return Math.abs(e) < 1e-9 ? (this.x = 0, this.y = 0) : (this.x /= e, this.y /= e), this;
	}
	diferenceAngle(e) {
		return j(Math.atan2(e.y - this.y, e.x - this.x));
	}
	angle() {
		let e = Math.atan2(this.y, this.x);
		return e < 0 && (e += 2 * Math.PI), j(e);
	}
	rotate(e = 0) {
		let t = Math.cos(e), n = Math.sin(e), r = this.x * t - this.y * n, i = this.x * n + this.y * t;
		return this.set(r, i);
	}
	toPrecision(e = 1) {
		return this.x = Number(this.x.toFixed(e)), this.y = Number(this.y.toFixed(e)), this;
	}
	equals(e) {
		return this.x === e.x && this.y === e.y;
	}
	toString() {
		return "[" + this.x + "; " + this.y + "]";
	}
	absolute() {
		return this.x = Math.abs(this.x), this.y = Math.abs(this.y), this;
	}
	negative() {
		return this.x = k(this.x), this.y = k(this.y), this;
	}
	negate() {
		return this.x *= -1, this.y *= -1, this;
	}
	invert() {
		let e = this.x;
		return this.x = this.y, this.y = e, this;
	}
	static zero() {
		return new e(0);
	}
	static one() {
		return new e(1);
	}
	static positiveInfinity() {
		return new e(1e400);
	}
	static negativeInfinity() {
		return new e(-1e400);
	}
	static up() {
		return new e(0, -1);
	}
	static down() {
		return new e(0, 1);
	}
	static left() {
		return new e(-1, 0);
	}
	static right() {
		return new e(1, 0);
	}
	static random() {
		return new e(Math.random(), Math.random());
	}
}, Ve = /* @__PURE__ */ t({
	Vector2: () => Be,
	calcAngleBetweenRectangles: () => F,
	calcAngleBetweenRectanglesByCoordinates: () => De,
	calcAngleBetweenTwoPoints: () => N,
	calcAngleBetweenTwoPointsDegrees: () => P,
	calcAngleBetweenTwoPointsVector2: () => Te,
	calcAngleBetweenTwoPointsVector2Degrees: () => Ee,
	calcCircleArea: () => Oe,
	calcCirclePerimeter: () => Ae,
	calcDistanceBetweenCircles: () => H,
	calcDistanceBetweenCirclesByCoordinates: () => Le,
	calcDistanceBetweenTwoPointObjects: () => Ie,
	calcDistanceBetweenTwoPoints: () => V,
	calcOverlapBetweenRectangles: () => U,
	calcOverlapBetweenRectanglesByCoordinates: () => Re,
	calcRectangleArea: () => ke,
	calcRectangleCenter: () => z,
	calcRectangleCenterFromBounds: () => Pe,
	calcRectangleCenterX: () => L,
	calcRectangleCenterXFromBounds: () => Me,
	calcRectangleCenterY: () => R,
	calcRectangleCenterYFromBounds: () => Ne,
	calcRectanglePerimeter: () => je,
	calcRectanglePerimeterByDimensions: () => I,
	calcRectangleVertices: () => B,
	calcVerticesFromRectangleBounds: () => Fe,
	topDownCarMovimentation: () => ze
});
// src/Strings/capitalize.js
function He(e) {
	if (typeof e != "string") throw TypeError("Input must be a string");
	return e.length === 0 ? "" : e.charAt(0).toUpperCase() + e.slice(1);
}
// src/Strings/index.js
var Ue = /* @__PURE__ */ t({ capitalize: () => He }), W = class {
	constructor() {
		this.events = {};
	}
	on(e, t) {
		this.has(e) || (this.events[e] = []), this.events[e].push(t);
	}
	emit(e, ...t) {
		this.has(e) && this.events[e].forEach((e) => {
			e(...t);
		});
	}
	off(e) {
		delete this.events[e];
	}
	once(e, t) {
		this.on(e, (...n) => {
			t(...n), this.off(e);
		});
	}
	clear() {
		this.events = {};
	}
	has(e) {
		return this.events[e] !== void 0;
	}
}, We = new W(), Ge = class {
	constructor() {
		this._lastNumber = 0, this._currentNumber = 1, this.sequence = [0];
	}
	next() {
		let e = this._currentNumber + this._lastNumber;
		return this._lastNumber = this._currentNumber, this._currentNumber = e, this.sequence.push(e), this._currentNumber;
	}
	current() {
		return this.sequence[this.sequence.length - 1];
	}
	before() {
		if (this.sequence.length > 1) return this._lastNumber = this._currentNumber - this._lastNumber, this._currentNumber -= this._lastNumber, this.sequence.pop(), this._currentNumber;
	}
};
function Ke(e = 20) {
	let t = [0, 1];
	for (; t.length < e;) t.push(t[t.length - 2] + t[t.length - 1]);
	return t;
}
function qe(e = 100) {
	let t = [0, 1];
	do {
		if (t[t.length - 2] + t[t.length - 1] >= e) return t;
		t.push(t[t.length - 2] + t[t.length - 1]);
	} while (t[t.length - 1] < e);
}
function Je(e = 1, t = 100) {
	let n = [], r = 0, i = e;
	for (; i <= t;) {
		let e = i + r;
		r = i, i = e, n.push(i);
	}
	return n;
}
function G(e = 10) {
	return e <= 1 ? e : G(e - 1) + G(e - 2);
}
// src/allCharactersSame.js
function Ye(e) {
	for (let t = 1; t < e.length; t++) if (e[0] != e[t]) return !1;
	return !0;
}
// src/choiceTrend.js
function Xe(e = [
	.25,
	.5,
	.25
]) {
	let t = 0, n = Math.random();
	for (let r = 0; r < e.length; r++) if (t += e[r], n <= t) return r;
}
// src/compare2Objects.js
function K(e, t) {
	if (e === t || Number.isNaN(e) && Number.isNaN(t)) return !0;
	if (typeof e != "object" || typeof t != "object" || e === null || t === null) return !1;
	if (e instanceof Date || t instanceof Date) return e instanceof Date && t instanceof Date && e.getTime() === t.getTime();
	if (Array.isArray(e) !== Array.isArray(t)) return !1;
	let n = Object.keys(e), r = Object.keys(t);
	return n.length === r.length && n.every((n) => Object.prototype.hasOwnProperty.call(t, n) && K(e[n], t[n]));
}
// src/constants.js
var Ze = 1024;
// src/getDate.js
function Qe() {
	return {
		time: $e(),
		milliseconds: et(),
		seconds: tt(),
		minutes: nt(),
		hours: rt(),
		day: q(),
		weekDay: it(),
		week: at(),
		month: J(),
		year: Y(),
		dateFormatted: ot()
	};
}
function $e() {
	return (/* @__PURE__ */ new Date()).getTime();
}
function et() {
	return (/* @__PURE__ */ new Date()).getMilliseconds();
}
function tt() {
	return (/* @__PURE__ */ new Date()).getSeconds();
}
function nt() {
	return (/* @__PURE__ */ new Date()).getMinutes();
}
function rt() {
	return (/* @__PURE__ */ new Date()).getHours();
}
function q() {
	return (/* @__PURE__ */ new Date()).getDate();
}
function it() {
	return (/* @__PURE__ */ new Date()).getDay() + 1;
}
function at() {
	let e = /* @__PURE__ */ new Date(), t = new Date(e.getFullYear(), 0, 1), n = Math.floor((e - t) / 864e5);
	return Math.ceil(n / 7);
}
function J() {
	return (/* @__PURE__ */ new Date()).getMonth() + 1;
}
function Y() {
	return (/* @__PURE__ */ new Date()).getFullYear();
}
function ot() {
	return q() + "/" + J() + "/" + Y();
}
var st = {
	name: "utilidades",
	version: "2.0.0",
	description: "A small, dependency-free JavaScript utility library with maths, array, string, 2D physics (Vector2) and data structure helpers.",
	homepage: "https://201flaviosilva.github.io/utilidades/",
	author: "201flaviosilva",
	license: "MIT",
	type: "module",
	main: "./dist/utilidades.umd.cjs",
	module: "./dist/utilidades.js",
	types: "./types/main.d.ts",
	scripts: {
		clear: "node -e \"for (const d of ['dist', 'types', 'docs']) require('fs').rmSync(d, { recursive: true, force: true })\"",
		test: "vitest run",
		"test:dev": "vitest",
		coverage: "vitest run --coverage",
		lint: "eslint .",
		"lint:fix": "eslint . --fix",
		jsdoc: "jsdoc -c jsdoc.conf.json",
		"docs:serve": "vite preview --outDir docs --base /utilidades/ --host 127.0.0.1 --port 4173",
		types: "tsc src/main.js --declaration --allowJs --emitDeclarationOnly --rootDir src --outDir types",
		compile: "vite build",
		build: "npm run clear && npm run compile && npm run jsdoc && npm run types",
		"audit:deps": "npm audit --audit-level=moderate && npm audit signatures",
		check: "npm run audit:deps && npm run lint && npm test && npm run build",
		release: "npm run check && npm publish"
	},
	devDependencies: {
		"@eslint/js": "10.0.1",
		"@vitest/coverage-v8": "5.1.2",
		"clean-jsdoc-theme": "5.3.0",
		eslint: "10.16.0",
		globals: "17.15.0",
		jsdoc: "4.0.5",
		typescript: "6.0.3",
		vite: "8.4.1",
		vitest: "5.1.2"
	},
	files: [
		"README.md",
		"CHANGELOG.md",
		"package.json",
		"dist",
		"types"
	],
	exports: {
		types: "./types/main.d.ts",
		import: "./dist/utilidades.js",
		require: "./dist/utilidades.umd.cjs"
	},
	engines: {
		node: ">=22.12.0",
		npm: ">=11.0.0"
	},
	keywords: [
		"utils",
		"utilities",
		"javascript",
		"math",
		"arrays",
		"data-structures",
		"linked-list",
		"vector2",
		"physics",
		"random",
		"esm",
		"typescript"
	],
	repository: {
		type: "git",
		url: "git+https://github.com/201flaviosilva/utilidades.git"
	},
	bugs: { url: "https://github.com/201flaviosilva/utilidades/issues" }
};
// src/getVersion.js
function ct() {
	return st.version;
}
// src/isObjectEmpty.js
function lt(e) {
	return Object.keys(e).length === 0;
}
// src/isTruthyFalsy.js
function X(e) {
	try {
		if (!e || typeof e == "object" && Object.keys(e).length == 0) return !0;
	} catch {
		return !0;
	}
	return !1;
}
function ut(e) {
	return !X(e);
}
// src/logicalOperators.js
function dt(...e) {
	for (let t = 0; t < e.length; t++) if (!e[t]) return !1;
	return !0;
}
function ft(...e) {
	return !!e.find((e) => !!e);
}
function pt(e, t) {
	return !!e != !!t;
}
// src/randomNumber.js
function Z(e = 0, t = 1, n = 2) {
	return t === void 0 && (t = e, e = 0), parseFloat((Math.random() * (t - e) + e).toFixed(n));
}
function Q(e, t) {
	return t === void 0 && (t = e, e = 0), Math.floor(Math.random() * (t - e + 1)) + e;
}
function mt(e, t) {
	return Z(e, t);
}
// src/randomColor.js
function ht() {
	return "#" + (Math.random() * 0xffffff | 0).toString(16);
}
function gt() {
	return `0x${Math.floor(Math.random() * 0xffffff).toString(16)}`;
}
function _t() {
	return `rgb(${Q(255)}, ${Q(255)}, ${Q(255)})`;
}
function vt() {
	return `rgba(${Q(255)}, ${Q(255)}, ${Q(255)}, ${Math.random().toFixed(5)})`;
}
// src/randomString.js
var $ = "ABCDEFGHIJKLMNOPQRSTUVWXYZ", yt = "abcdefghijklmnopqrstuvwxyz", bt = "0123456789", xt = [
	"!",
	"\"",
	"@",
	"#",
	"€",
	"$",
	"£",
	"%",
	"‰",
	"&",
	"¶",
	"/",
	"(",
	"[",
	")",
	"]",
	"=",
	"≠",
	"'",
	"?",
	"+",
	"*"
], St = {
	numberCharacters: 12,
	numbers: !0,
	symbols: !0,
	capital: !0,
	small: !0
};
function Ct(e = {}) {
	let { numberCharacters: t, numbers: n, symbols: i, capital: a, small: o } = {
		...St,
		...e
	}, s = [
		...a ? $ : "",
		...o ? yt : "",
		...n ? bt : "",
		...i ? xt : []
	];
	if (!s.length) return "";
	let c = "";
	for (let e = 0; e < t; e++) c += r(s);
	return c;
}
// src/randomWalk.js
function wt(e, t = 2) {
	let n = Array(t).fill(0);
	for (let r = 0; r < e; r++) {
		let e = Math.random(), r = Math.floor(e * t);
		e < .5 ? n[r]++ : n[r]--;
	}
	return n;
}
// src/reverseString.js
function Tt(e) {
	return e.split("").reverse().join("");
}
// src/sleep.js
async function Et(e = 1e3) {
	if (typeof e != "number" || e < 0 || isNaN(e)) throw Error("Time must be a non-negative number");
	return new Promise((t) => setTimeout(t, e));
}
export { ne as Arrays, se as DataStructures, W as EventSystem, We as EventSystemInstance, Ge as Fibonacci, Ze as MEGABYTE_IN_KILOBYTES, we as Maths, Ve as Physics, Ue as Strings, Ye as allCharactersSame, dt as and, Xe as choiceTrend, K as compare2Objects, Je as fibonacciCustomSequence, Ke as fibonacciSequence, qe as fibonacciUntil, Qe as getDate, ct as getVersion, X as isFalsy, lt as isObjectEmpty, ut as isTruthy, ft as or, ht as randomColor, gt as randomColor0X, Z as randomFloat, Q as randomInt, mt as randomNumber, vt as randomRGBAColor, _t as randomRGBColor, Ct as randomString, wt as randomWalk, G as recursiveFibonacci, Tt as reverseString, Et as sleep, pt as xor };
