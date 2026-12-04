export type Product = {
	id: number;
	name: string;
	price: number;
};

const products: Product[] = [
	{ id: 1, name: "Keyboard", price: 150000 },
	{ id: 2, name: "Mouse", price: 75000 },
];

export function getProducts(): Product[] {
	return products;
}
