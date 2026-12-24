"use client";

import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";

export default function StudioClient() {
  if (!config.projectId) {
    return (
      <main
        style={{
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          padding: "32px",
          background: "#091122",
          color: "#ffffff",
          fontFamily: "inherit",
        }}
      >
        <div style={{ maxWidth: 520, lineHeight: 1.6 }}>
          <h1 style={{ margin: "0 0 12px", fontSize: 28 }}>
            Sanity Studio is waiting for a Project ID
          </h1>
          <p style={{ margin: 0, color: "#b4bfd2" }}>
            Complete the Google/Gmail Sanity sign-in and add{" "}
            <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> to <code>.env.local</code>
            , then restart the dev server to open Nobizara Studio here.
          </p>
        </div>
      </main>
    );
  }

  return <NextStudio config={config} />;
}
