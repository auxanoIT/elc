import type { StructureResolver } from "sanity/structure";
import { pillars, services } from "../app/data";
import { apiVersion } from "./env";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Nobizara Content")
    .items([
      S.documentTypeListItem("topicCluster").title("Topic Clusters (4 Hubs)"),
      S.divider(),
      ...pillars.map((pillar) => {
        const pillarServices = services
          .filter((s) => s.i === pillar.i)
          .map((s) => s.slug);
        return S.listItem()
          .title(pillar.name)
          .id(`cluster-${pillar.slug}`)
          .child(
            S.documentList()
              .title(`${pillar.name} Cluster`)
              .schemaType("agencyPost")
              .apiVersion(apiVersion)
              .filter('_type == "agencyPost" && service in $services')
              .params({ services: pillarServices })
              .defaultOrdering([
                { field: "clusterRole", direction: "desc" },
                { field: "_updatedAt", direction: "desc" },
              ]),
          );
      }),
      S.divider(),
      S.listItem()
        .title("Pillar Guides Only")
        .id("pillar-guides-only")
        .child(
          S.documentList()
            .title("Pillar Guides (Cluster Hubs)")
            .schemaType("agencyPost")
            .apiVersion(apiVersion)
            .filter('_type == "agencyPost" && clusterRole == "pillar"')
            .defaultOrdering([{ field: "_updatedAt", direction: "desc" }]),
        ),
      S.listItem()
        .title("Supporting Cluster Articles")
        .id("cluster-articles-only")
        .child(
          S.documentList()
            .title("Supporting Cluster Articles")
            .schemaType("agencyPost")
            .apiVersion(apiVersion)
            .filter('_type == "agencyPost" && clusterRole != "pillar"')
            .defaultOrdering([{ field: "_updatedAt", direction: "desc" }]),
        ),
      S.documentTypeListItem("agencyPost").title("All Articles"),
    ]);
