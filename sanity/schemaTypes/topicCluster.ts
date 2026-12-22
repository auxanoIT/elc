import { defineField, defineType } from "sanity";
import { pillars } from "../../app/data";

export default defineType({
  name: "topicCluster",
  title: "Topic Cluster",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Cluster title",
      type: "string",
      description: "e.g. Digital & Technology",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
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
      name: "pillarSlug",
      title: "Linked service pillar",
      type: "string",
      options: {
        list: pillars.map((p) => ({ title: p.name, value: p.slug })),
        layout: "dropdown",
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "summary",
      title: "Cluster summary",
      type: "text",
      rows: 3,
      description: "Short editorial overview shown at the top of this cluster hub.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "targetKeyword",
      title: "Primary cluster keyword",
      type: "string",
      description: "Core SEO topic this hub-and-spoke cluster targets.",
    }),
    defineField({
      name: "pillarArticle",
      title: "Pillar Guide article",
      type: "reference",
      to: [{ type: "agencyPost" }],
      options: {
        filter: 'clusterRole == "pillar"',
      },
      description: "The main comprehensive guide anchoring this topic cluster.",
    }),
    defineField({
      name: "seoTitle",
      title: "SEO title (optional)",
      type: "string",
    }),
    defineField({
      name: "seoDescription",
      title: "SEO description (optional)",
      type: "text",
      rows: 2,
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "targetKeyword",
      pillarSlug: "pillarSlug",
    },
    prepare({ title, subtitle, pillarSlug }) {
      return {
        title: title || "Untitled Cluster",
        subtitle: subtitle ? `Hub · ${subtitle}` : `Hub · ${pillarSlug || ""}`,
      };
    },
  },
});
