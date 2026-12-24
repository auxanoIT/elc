import { defineField, defineType } from "sanity";
import { pillars, services } from "../../app/data";

export default defineType({
  name: "agencyPost",
  title: "Cluster Article",
  type: "document",
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "cluster", title: "Topic Cluster" },
    { name: "seo", title: "SEO & Metadata" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      group: "content",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      group: "content",
      options: { source: "title", maxLength: 96 },
      validation: (rule) =>
        rule.required().custom((slug) => {
          const val = slug?.current;
          if (!val) return "Slug is required.";
          return /^[a-z0-9-]+$/.test(val)
            ? true
            : "Use lowercase letters, numbers, and hyphens only.";
        }),
    }),
    defineField({
      name: "clusterRole",
      title: "Role in Topic Cluster",
      type: "string",
      group: "cluster",
      initialValue: "cluster",
      options: {
        list: [
          { title: "Pillar Guide (Cluster Hub)", value: "pillar" },
          { title: "Cluster Article (Supporting Spoke)", value: "cluster" },
        ],
        layout: "radio",
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "service",
      title: "Linked service",
      type: "string",
      group: "cluster",
      description:
        "Connects this article to a sub-service and its parent service pillar.",
      options: {
        list: services.map((s) => ({
          title: `${pillars[s.i].name} — ${s.name}`,
          value: s.slug,
        })),
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "cluster",
      title: "Topic Cluster hub",
      type: "reference",
      group: "cluster",
      to: [{ type: "topicCluster" }],
      description: "Optional explicit Topic Cluster hub document.",
    }),
    defineField({
      name: "pillarPost",
      title: "Parent Pillar Guide",
      type: "reference",
      group: "cluster",
      to: [{ type: "agencyPost" }],
      options: {
        filter: 'clusterRole == "pillar"',
      },
      hidden: ({ document }) => document?.clusterRole === "pillar",
      description:
        "Link this supporting article back to its Pillar Guide for internal SEO clustering.",
    }),
    defineField({
      name: "relatedPosts",
      title: "Related cluster articles",
      type: "array",
      group: "cluster",
      of: [{ type: "reference", to: [{ type: "agencyPost" }] }],
      validation: (rule) => rule.max(4),
      description: "Optional hand-picked siblings (up to 4) shown under Keep reading.",
    }),
    defineField({
      name: "coverImage",
      title: "Cover image",
      type: "image",
      group: "content",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt text",
          type: "string",
          description: "Describe the image for accessibility and SEO.",
        }),
      ],
    }),
    defineField({
      name: "intro",
      title: "Intro summary",
      type: "text",
      rows: 3,
      group: "content",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "keyTakeaways",
      title: "Key takeaways",
      type: "array",
      group: "content",
      of: [{ type: "string" }],
      description: "Concise bullet highlights displayed before the main sections.",
    }),
    defineField({
      name: "body",
      title: "Article Body (Google Docs Style)",
      type: "array",
      group: "content",
      description:
        "Write directly with headings, bold/italic/underline, links, bullet/numbered lists, quote blocks, callouts, and inline images.",
      of: [
        {
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "Heading 2", value: "h2" },
            { title: "Heading 3", value: "h3" },
            { title: "Quote", value: "blockquote" },
          ],
          lists: [
            { title: "Bullet", value: "bullet" },
            { title: "Numbered", value: "number" },
          ],
          marks: {
            decorators: [
              { title: "Bold", value: "strong" },
              { title: "Italic", value: "em" },
              { title: "Underline", value: "underline" },
              { title: "Code", value: "code" },
            ],
            annotations: [
              {
                name: "link",
                title: "Link",
                type: "object",
                fields: [
                  defineField({
                    name: "href",
                    title: "URL",
                    type: "string",
                    description:
                      "Use https://..., mailto:..., tel:..., or an internal path like /contact.",
                    validation: (rule) =>
                      rule.required().custom((val) => {
                        if (!val) return "URL is required.";
                        return /^(https?:\/\/|mailto:|tel:|\/)/i.test(val)
                          ? true
                          : "Start with https://, http://, mailto:, tel:, or /.";
                      }),
                  }),
                  defineField({
                    name: "openInNewTab",
                    title: "Open in new tab",
                    type: "boolean",
                    initialValue: false,
                  }),
                ],
              },
            ],
          },
        },
        {
          type: "image",
          title: "Image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "Alt text (SEO & accessibility)",
              type: "string",
              description: "Describe what the image shows for Google and screen readers.",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "caption",
              title: "Caption (optional)",
              type: "string",
            }),
            defineField({
              name: "layout",
              title: "Display width",
              type: "string",
              initialValue: "standard",
              options: {
                list: [
                  { title: "Standard", value: "standard" },
                  { title: "Wide", value: "wide" },
                ],
                layout: "radio",
              },
            }),
          ],
        },
        {
          name: "callout",
          title: "Callout Box",
          type: "object",
          fields: [
            defineField({
              name: "label",
              title: "Label (optional)",
              type: "string",
              description: 'e.g. "Key Insight" or "Pro Tip"',
            }),
            defineField({
              name: "text",
              title: "Callout text",
              type: "text",
              rows: 3,
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: { title: "label", subtitle: "text" },
            prepare({ title, subtitle }) {
              return {
                title: title || "Callout Box",
                subtitle: subtitle || "",
              };
            },
          },
        },
      ],
      validation: (rule) =>
        rule.custom((val, context) => {
          const hasBody = Array.isArray(val) && val.length > 0;
          const doc = context.document as { sections?: unknown[] } | undefined;
          const hasSections =
            Array.isArray(doc?.sections) && doc.sections.length > 0;
          return hasBody || hasSections
            ? true
            : "Add content to Article Body (or Legacy Article Sections).";
        }),
    }),
    defineField({
      name: "sections",
      title: "Legacy Article Sections (optional fallback)",
      type: "array",
      group: "content",
      options: { collapsible: true, collapsed: true },
      description:
        "Kept for backwards compatibility with older articles. Prefer Article Body above for all new editing.",
      of: [
        {
          name: "section",
          title: "Section",
          type: "object",
          fields: [
            defineField({
              name: "heading",
              title: "Heading",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "body",
              title: "Body",
              type: "text",
              rows: 6,
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: { title: "heading", subtitle: "body" },
          },
        },
      ],
    }),
    defineField({
      name: "faqs",
      title: "FAQs (powers FAQPage schema)",
      type: "array",
      group: "seo",
      of: [
        {
          name: "faq",
          title: "FAQ item",
          type: "object",
          fields: [
            defineField({
              name: "question",
              title: "Question",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "answer",
              title: "Answer",
              type: "text",
              rows: 3,
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: { title: "question", subtitle: "answer" },
          },
        },
      ],
    }),
    defineField({
      name: "author",
      title: "Author",
      type: "string",
      group: "content",
      initialValue: "Nobizara Editorial",
    }),
    defineField({
      name: "publishedAt",
      title: "Published date",
      type: "datetime",
      group: "content",
    }),
    defineField({
      name: "readTime",
      title: "Read time",
      type: "string",
      group: "content",
      description: 'e.g. "5 min read"',
    }),
    defineField({
      name: "featured",
      title: "Featured article",
      type: "boolean",
      group: "cluster",
      initialValue: false,
    }),
    defineField({
      name: "seo",
      title: "SEO overrides",
      type: "object",
      group: "seo",
      fields: [
        defineField({
          name: "metaTitle",
          title: "Meta title",
          type: "string",
          description: "Leave blank to use the article title.",
        }),
        defineField({
          name: "metaDescription",
          title: "Meta description",
          type: "text",
          rows: 2,
          description: "Leave blank to use the intro summary.",
        }),
        defineField({
          name: "targetKeyword",
          title: "Target keyword",
          type: "string",
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: "title",
      role: "clusterRole",
      service: "service",
      media: "coverImage",
    },
    prepare({ title, role, service, media }) {
      const label = role === "pillar" ? "Pillar Guide" : "Cluster Article";
      return {
        title: title || "Untitled Article",
        subtitle: `${label}${service ? " · " + service : ""}`,
        media,
      };
    },
  },
});
