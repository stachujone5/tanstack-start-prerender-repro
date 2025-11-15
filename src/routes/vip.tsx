import { createFileRoute, useLoaderData } from "@tanstack/react-router";

// Should be CSR only loader should run on the client and never on the server`
export const Route = createFileRoute("/vip")({
	component: RouteComponent,
	ssr: false,
	loader: async () => {
		console.log("loading vip route");
		await new Promise((r) => setTimeout(r, 5000));
		return { title: "VIP", description: "VIP description" };
	},
});

function RouteComponent() {
	const data = useLoaderData({ from: "/vip" });

	return (
		<div className="min-h-screen bg-white flex flex-col p-4 gap-4">
			VIP DATA: {data.title}
		</div>
	);
}
