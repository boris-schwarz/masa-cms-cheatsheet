import { getAllSnippets } from "@/data/snippets";
import { siteConfig } from "@/site.config";
import rss from "@astrojs/rss";

export const GET = async () => {
	const snippets = await getAllSnippets();

	return rss({
		title: siteConfig.title,
		description: siteConfig.description,
		site: import.meta.env.SITE,
		items: snippets.map((snippet) => ({
			title: snippet.data.title,
			description: snippet.data.description,
			pubDate: new Date(),
			link: `/#${snippet.id}`,
		})),
	});
};
