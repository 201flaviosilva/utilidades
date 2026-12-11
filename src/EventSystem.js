/**
 * @class EventSystem
 * @classdesc A minimal publish/subscribe event emitter: register listeners by event name and call them with `emit`.
 *
 * @example
 * // Normal event
 * const events = new EventSystem();
 * events.on("test", (num1, num2) => { console.log(num1, num2); });
 * events.emit("test", 1, 2); // logs 1 2
 * events.off("test");
 * events.emit("test", 3, 4); // nothing happens
 *
 * @example
 * // Once event: after the first emit, every listener of "testOnce" is removed (see `once`)
 * const events = new EventSystem();
 * events.once("testOnce", (num1, num2) => { console.log("testOnceOnce", num1, num2); });
 * events.emit("testOnce", 5, 6); // logs "testOnceOnce" 5 6
 * events.emit("testOnce", 7, 8); // nothing happens
 */
export class EventSystem {
	constructor() {
		/**
		 * The registered listeners, by event name.
		 * @type {Object<string, Function[]>}
		 * @private
		 */
		this.events = {};
	}

	/**
	 * Registers a listener for the event. A listener can be added several times and is then called once per registration.
	 *
	 * @example events.on("eventName", (num1, num2) => { console.log(num1, num2); });
	 *
	 * @param {string} event - The event name.
	 * @param {Function} callback - The function called with the arguments given to `emit`.
	 * @returns {void}
	 * @memberof EventSystem
	 */
	on(event, callback) {
		if (!this.has(event)) this.events[event] = [];
		this.events[event].push(callback);
	}

	/**
	 * Calls every listener of the event, in registration order, with the given arguments.
	 * Does nothing if the event has no listeners.
	 *
	 * @example events.emit("eventName", 1, 2);
	 *
	 * @param {string} event - The event name.
	 * @param {...*} args - The arguments passed to each listener.
	 * @returns {void}
	 * @memberof EventSystem
	 */
	emit(event, ...args) {
		if (this.has(event)) {
			this.events[event].forEach(callback => {
				callback(...args);
			});
		}
	}

	/**
	 * Removes every listener of the event.
	 *
	 * @example events.off("eventName");
	 *
	 * @param {string} event - The event name.
	 * @returns {void}
	 * @memberof EventSystem
	 */
	off(event) { delete this.events[event]; }

	/**
	 * Registers a listener that runs on the next `emit` of the event only.
	 *
	 * Note: after it runs, it calls `off(event)`, which removes **every** listener of that event,
	 * including the ones added with `on`.
	 *
	 * @example events.once("eventName", (num1, num2) => { console.log("testOnceOnce", num1, num2); });
	 *
	 * @param {string} event - The event name.
	 * @param {Function} callback - The function called with the arguments given to `emit`.
	 * @returns {void}
	 * @memberof EventSystem
	 */
	once(event, callback) {
		/** @param {...*} args */
		let onceCallback = (...args) => {
			callback(...args);
			this.off(event);
		};
		this.on(event, onceCallback);
	}

	/**
	 * Removes all listeners of all events.
	 *
	 * @example events.clear();
	 *
	 * @returns {void}
	 * @memberof EventSystem
	 */
	clear() { this.events = {}; }

	/**
	 * Checks whether the event has listeners registered.
	 *
	 * @example
	 * events.has("eventName"); // false
	 * events.on("eventName", () => {});
	 * events.has("eventName"); // true
	 *
	 * @param {string} event - The event name.
	 * @returns {boolean} `true` if the event has been registered and not removed.
	 * @memberof EventSystem
	 */
	has(event) { return this.events[event] !== undefined; }
}

/**
 * A shared `EventSystem` instance, to use one event bus across the whole application.
 *
 * @example
 * EventSystemInstance.on("test", (num1, num2) => { console.log(num1, num2); });
 * EventSystemInstance.emit("test", 1, 2); // logs 1 2
 * EventSystemInstance.off("test");
 * EventSystemInstance.emit("test", 3, 4); // nothing happens
 *
 * @type {EventSystem}
 */
export const EventSystemInstance = new EventSystem();