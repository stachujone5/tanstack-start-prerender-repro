import { createFileRoute, useLoaderData } from "@tanstack/react-router";

export const Route = createFileRoute("/blog")({
	component: RouteComponent,
	ssr: false,
	loader: async () => {
		console.log("loading blog route");
		await new Promise((r) => setTimeout(r, 5000));
		return [
			{
				title: "Blog",
				description: "Blog description",
			},
			{
				title: "Blog 2",
				description: "Blog description 2",
			},
			{
				title: "Blog 3",
				description: "Blog description 3",
			},
		];
	},
});

function RouteComponent() {
	const data = useLoaderData({ from: "/blog" });

	return (
		<div className="p-4 bg-blue-500">
			<h1 className="text-2xl">Blog</h1>
			{data.map((post) => (
				<div key={post.title} className="p-4 bg-slate-500 flex flex-col gap-2">
					<h2 className="text-xl">{post.title}</h2>
					<p>{post.description}</p>
				</div>
			))}
		</div>
	);
}
