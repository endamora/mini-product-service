import { describe, expect, test } from "bun:test";
import { getProducts } from "../products";

describe("Mini Product Service", () => {
	test("mengembalikan dua produk", () => {
		const products = getProducts();

		expect(products).toHaveLength(2);
	});

	test("setiap produk memiliki data yang valid", () => {
		const products = getProducts();

		for (const product of products) {
			expect(product.id).toBeGreaterThan(0);
			expect(product.name).toBeTruthy();
			expect(product.price).toBeGreaterThan(0);
		}
	});
});
