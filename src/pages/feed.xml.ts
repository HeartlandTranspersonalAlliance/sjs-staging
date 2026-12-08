import type { APIRoute } from "astro";
import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { getCollection, render } from "astro:content";
import { site as siteData } from "../data/site";
import { absoluteUrl } from "../utils/paths";

// Keep the original Jekyll identifiers and publication dates for subscribers.
const legacyDates = new Map([
  ["getter", "2025-07-24T00:00:00-05:00"],
  ["welcome-to-safe-journey-sanctum", "2025-04-29T00:00:00-05:00"]
]);

function escapeXml(value: string): string {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

export const GET: APIRoute = async ({ site }) => {
  const origin = site ?? siteData.url;
  const posts = (await getCollection("news", (post) => !post.data.draft))
    .sort((first, second) => second.data.date.getTime() - first.data.date.getTime());
  const updated = posts[0]?.data.date.toISOString() ?? new Date("2025-04-29").toISOString();
  const container = await AstroContainer.create();
  const entries = [];

  for (const post of posts) {
    const path = `/news/${post.id}/`;
    const legacyDate = legacyDates.get(post.id);
    const id = new URL(legacyDate ? `/${post.id}` : path, siteData.url).href;
    const url = escapeXml(absoluteUrl(path, origin));
    const date = legacyDate ?? post.data.date.toISOString();
    const { Content } = await render(post);
    const body = await container.renderToString(Content);

    entries.push(`<entry>
  <id>${escapeXml(id)}</id>
  <title>${escapeXml(post.data.title)}</title>
  <link rel="alternate" type="text/html" href="${url}" />
  <published>${date}</published>
  <updated>${date}</updated>
  <category term="${escapeXml(post.data.category)}" />
  <summary>${escapeXml(post.data.description)}</summary>
  <content type="html" xml:base="${url}">${escapeXml(body)}</content>
</entry>`);
  }

  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="en">
  <id>${new URL("/feed.xml", siteData.url).href}</id>
  <title>${escapeXml(siteData.name)}</title>
  <subtitle>${escapeXml(siteData.description)}</subtitle>
  <author><name>${escapeXml(siteData.name)}</name></author>
  <updated>${updated}</updated>
  <link rel="self" type="application/atom+xml" href="${escapeXml(absoluteUrl("/feed.xml", origin))}" />
  <link rel="alternate" type="text/html" href="${escapeXml(absoluteUrl("/", origin))}" />
  ${entries.join("\n  ")}
</feed>`, {
    headers: { "Content-Type": "application/atom+xml; charset=utf-8" }
  });
};
