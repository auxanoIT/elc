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
      name: "sections",
      title: "Article sections",
      type: "array",
      group: "content",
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
      validation: (rule) => rule.required().min(1),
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
