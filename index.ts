import { getProducts } from "./products";

Bun.serve({
	hostname: "0.0.0.0",
	port: 3000,

	fetch(request) {
		const url = new URL(request.url);

		if (url.pathname === "/products") {
			return Response.json(getProducts());
		}

		return new Response("Mini Product Service");
	},
});
