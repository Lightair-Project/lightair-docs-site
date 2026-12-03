// Each Remote API method as Markdown: /developers/remote-api/output.start.md.
import type { APIRoute, GetStaticPaths } from "astro";
import { getCollection } from "astro:content";
import { methodMarkdown, markdownResponse } from "../../../lib/markdown";

export const getStaticPaths = (async () =>
  (await getCollection("methods")).map((m) => ({ params: { method: m.id }, props: { m } }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) => markdownResponse(methodMarkdown(props.m));
