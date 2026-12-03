// Content collections. Every page's frontmatter is checked here; WRITING.md explains each field.
import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { file } from "astro/loaders";
import { docsLoader } from "@astrojs/starlight/loaders";
import { docsSchema } from "@astrojs/starlight/schema";

/** A search result's snippet: one or two plain sentences. */
const description = z.string().min(70).max(160);

/** A method of the Remote API: one page each under /developers/remote-api/. */
const param = z.object({
  name: z.string(),
  type: z.string(),
  required: z.boolean().default(false),
  description: z.string(),
});

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      extend: z.object({
        description,
        /** The answer first: up to four short sentences shown at the top as "In short". */
        inShort: z.array(z.string().max(200)).max(4).optional(),
        /** Where this lives in the app, in the app's own words: "Window › Outputs". */
        where: z.array(z.string().max(80)).max(4).optional(),
        /** Only when a page applies to some platforms, not all of its app's. */
        platforms: z.array(z.enum(["macos", "windows", "ios", "android"])).optional(),
      }),
    }),
  }),

  /** The Remote API, one entry per method, from src/data/remote-api.json. */
  methods: defineCollection({
    loader: file("src/data/remote-api.json"),
    schema: z.object({
      /** The method's name, also its id: "output.start". */
      id: z.string(),
      /** The group it's listed under in the sidebar: "Outputs". */
      group: z.string(),
      /** One sentence: what it does. */
      summary: z.string().max(200),
      /** Longer explanation in Markdown, optional. */
      details: z.string().optional(),
      params: z.array(param).default([]),
      result: z.array(param).default([]),
      /** When it fails, in plain words. */
      errors: z.string().optional(),
      /** Events it causes. */
      events: z.array(z.string()).default([]),
      /** What a script plugin needs to call it; "never" when scripts can't. */
      permission: z.string().optional(),
      /** It starts or stops what viewers see or hear. */
      onAir: z.boolean().default(false),
      /** The MCP tool that reaches it, if any: "outputs (action: start)". */
      mcp: z.string().optional(),
      /** Example params as JSON text, and the result. */
      example: z.object({ params: z.string(), result: z.string() }).optional(),
      /** Other method names worth reading next. */
      related: z.array(z.string()).default([]),
    }),
  }),
};
