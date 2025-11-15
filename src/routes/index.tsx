import { createFileRoute, Link } from "@tanstack/react-router";

// Should be CSR only loader should run on the client and never on the server`
export const Route = createFileRoute("/")({
	component: App,
  ssr: false,
	loader: async () => {
		return { title: "Index", description: "Index description" };
	},
});

function App() {
	return (
		<div className="min-h-screen bg-white flex flex-col p-4 gap-4">
			<Link to="/blog">Blog</Link>
			<Link to="/vip">Vip</Link>
		</div>
	);
}
