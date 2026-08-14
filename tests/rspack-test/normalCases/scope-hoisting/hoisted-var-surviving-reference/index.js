import { readHoisted } from "./module";

it("should keep a hoisted var bound to references outside a removed branch", () => {
	expect(readHoisted()).toBeUndefined();
});
