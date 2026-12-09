import { describe, expect, it } from "bun:test";
import { handleRequest } from "./index";

describe("handleRequest", () => {
	it("returns the product list from /products", async () => {
		const response = handleRequest(new Request("http://localhost/products"));

		expect(response.status).toBe(200);
		expect(await response.json()).toEqual([
			{ id: 1, name: "Keyboard", price: 18000 },
			{ id: 2, name: "Mouse", price: 75000 },
		]);
	});

	it("returns the service message for other paths", async () => {
		const response = handleRequest(new Request("http://localhost/"));

		expect(response.status).toBe(200);
		expect(await response.text()).toBe("Mini Product Service");
	});
});
