/**
 * Content schema for the whole site.
 *
 * Every piece of text shown on the site lives in `src/content/` (case studies,
 * Markdown) or `src/data/` (YAML). The schemas below validate those files at
 * build time, so a missing or misspelled field fails the build with a clear
 * error instead of silently breaking a page.
 */
import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({
  label: z.string(),
  href: z.url(),
});

/** Case studies: one Markdown file per project in src/content/work/. */
const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    /** Short name used on cards and in the sidebar. */
    shortTitle: z.string(),
    /** Small uppercase label above the title, e.g. "Client work". */
    category: z.string(),
    /** Context line under the title, e.g. "AI Partners · Client: an international food group". */
    meta: z.string(),
    year: z.string(),
    /** One-sentence summary used on cards and as the page meta description. */
    summary: z.string(),
    /** Headline result shown on the cover and at the top of the page. */
    metric: z.object({
      value: z.string(),
      label: z.string(),
    }),
    /** Cover artwork: a two-colour gradient. */
    cover: z.object({
      from: z.string(),
      to: z.string(),
    }),
    /** Position in lists (lowest first). */
    order: z.number(),
    context: z.string(),
    built: z.array(
      z.object({
        title: z.string(),
        detail: z.string(),
      }),
    ),
    result: z.string(),
    stack: z.array(z.string()),
    links: z.array(link).default([]),
    /** Optional note, e.g. why there is no public repository. */
    note: z.string().optional(),
    /** Name of an architecture diagram component to show, if any. */
    diagram: z.enum(['survey-platform', 'devops-pipeline']).optional(),
    /** Optional meter list shown under the result, e.g. before/after scores. */
    scores: z
      .object({
        caption: z.string(),
        max: z.number(),
        rows: z.array(z.object({ label: z.string(), value: z.number() })),
        note: z.string().optional(),
      })
      .optional(),
    /** Optional screenshots, stored in public/media/. */
    gallery: z
      .array(z.object({ src: z.string(), alt: z.string(), caption: z.string() }))
      .default([]),
    /** Optional video, stored in public/media/. */
    video: z
      .object({
        src: z.string(),
        poster: z.string(),
        /** Short text shown under the player. */
        caption: z.string(),
        /** Accessible description of what the video shows. */
        title: z.string(),
      })
      .optional(),
  }),
});

/** Single-entry collection holding the identity, hero and contact details. */
const profile = defineCollection({
  loader: file('src/data/profile.yaml'),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    headline: z.string(),
    availability: z.string(),
    location: z.string(),
    lookingFor: z.string(),
    seeking: z.string(),
    email: z.email(),
    linkedin: z.url(),
    github: z.url(),
    cv: z.string(),
    photo: z.string().optional(),
  }),
});

const experience = defineCollection({
  loader: file('src/data/experience.yaml'),
  schema: z.object({
    company: z.string(),
    short: z.string(),
    role: z.string(),
    type: z.string(),
    location: z.string(),
    start: z.string(),
    end: z.string(),
    order: z.number(),
    cover: z.object({ from: z.string(), to: z.string() }),
    /** Optional company logo in public/logos/. Falls back to the gradient cover. */
    logo: z
      .object({
        src: z.string(),
        /** Tile colour behind the logo. */
        background: z.string().default('#ffffff'),
        /** `contain` adds padding around the logo; `cover` fills the tile (for square logos with their own background). */
        fit: z.enum(['contain', 'cover']).default('contain'),
      })
      .optional(),
    highlights: z.array(z.string()).default([]),
    /** Slug of a related case study in src/content/work/. */
    caseStudy: z.string().optional(),
  }),
});

const skills = defineCollection({
  loader: file('src/data/skills.yaml'),
  schema: z.object({
    label: z.string(),
    order: z.number(),
    color: z.string(),
    items: z.array(z.string()),
  }),
});

const credentials = defineCollection({
  loader: file('src/data/credentials.yaml'),
  schema: z.object({
    kind: z.enum(['certification', 'competition']),
    title: z.string(),
    issuer: z.string(),
    date: z.string(),
    detail: z.string().optional(),
    order: z.number(),
    caseStudy: z.string().optional(),
  }),
});

const education = defineCollection({
  loader: file('src/data/education.yaml'),
  schema: z.object({
    kind: z.enum(['degree', 'language']),
    title: z.string(),
    detail: z.string(),
    date: z.string().optional(),
    order: z.number(),
  }),
});

export const collections = { work, profile, experience, skills, credentials, education };
