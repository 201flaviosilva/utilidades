import { Maths } from "./src/main";
const { mode } = Maths;

describe("Maths/mode.js", () => {
	it("returns undefined when no element is given", () => {
		expect(mode()).toBeUndefined();
	});

	it("returns the only element when there is only one", () => {
		expect(mode("a")).toBe("a");
		expect(mode(1)).toBe(1);
	});

	it("returns the most repeated number", () => {
		expect(mode(1, 2, 2, 3, 4)).toBe(2);
	});

	it("returns the most repeated string", () => {
		expect(mode("a", "b", "c", "c", "c")).toBe("c");
	});

	it("returns the most repeated element even when it comes last", () => {
		expect(mode(1, 2, 3, 3, 3)).toBe(3);
	});

	it("returns the first element when all elements are different", () => {
		expect(mode(4, 5, 6)).toBe(4);
	});

	it("on a tie, returns the element that first reached the highest count", () => {
		expect(mode("a", "a", "b", "b", "c")).toBe("a");
		// 2 reaches a count of 2 before 1 does, although 1 appears first
		expect(mode(1, 2, 2, 1)).toBe(2);
	});

	it("does not mix numbers with their string representation", () => {
		expect(mode(1, "1", 2, 2)).toBe(2);
		expect(mode("1", 1, 1)).toBe(1);
	});

	it("counts object references, not object contents", () => {
		const a = { id: "a" };
		const b = { id: "b" };
		expect(mode(a, b, b)).toBe(b);
		expect(mode({ id: "x" }, { id: "x" }, a, a)).toBe(a);
	});
});