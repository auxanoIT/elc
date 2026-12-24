"use client";

import { visionTool } from "@sanity/vision";
import { buildLegacyTheme, defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { apiVersion, dataset, projectId } from "./sanity/env";
import { schemaTypes } from "./sanity/schemaTypes";
import { structure } from "./sanity/structure";

const nobizaraTheme = buildLegacyTheme({
  "--black": "#091122",
  "--white": "#f8fafc",
  "--gray": "#94a3b8",
  "--gray-base": "#94a3b8",
  "--component-bg": "#111827",
  "--component-text-color": "#f8fafc",
  "--brand-primary": "#ff6b35",
  "--default-button-color": "#94a3b8",
  "--default-button-primary-color": "#ff6b35",
  "--default-button-success-color": "#10b981",
  "--default-button-warning-color": "#f59e0b",
  "--default-button-danger-color": "#ef4444",
  "--state-info-color": "#ff6b35",
  "--state-success-color": "#10b981",
  "--state-warning-color": "#f59e0b",
  "--state-danger-color": "#ef4444",
  "--main-navigation-color": "#091122",
  "--main-navigation-color--inverted": "#f8fafc",
  "--focus-color": "#ff6b35",
});

export default defineConfig({
  basePath: "/studio",
  name: "nobizara-studio",
  title: "Nobizara Studio",
  projectId,
  dataset,
  theme: nobizaraTheme,
  schema: {
    types: schemaTypes,
  },
  plugins: [
    structureTool({ structure }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
});
