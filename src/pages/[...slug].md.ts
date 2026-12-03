// Each page as Markdown at its own address plus .md: /desktop/go-live/destinations.md.
import type { APIRoute, GetStaticPaths } from "astro";
import { getCollection } from "astro:content";
import { docMarkdown, markdownResponse } from "../lib/markdown";

export const getStaticPaths = (async () =>
  (await getCollection("docs")).map((entry) => ({ params: { slug: entry.id }, props: { entry } }))) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => markdownResponse(await docMarkdown(props.entry));
