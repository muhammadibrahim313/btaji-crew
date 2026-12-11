import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import files from "@/data/certificateFiles.json";
import { certificateAssets, obscuraTeams } from "@/data/obscura";
import { certificateUrl, stormCostTeams } from "@/data/stormCost";

describe("certificate delivery from independent Blob storage", () => {
  it("routes every published PDF and preview to Blob before the SPA fallback", () => {
    const config = JSON.parse(readFileSync("vercel.json", "utf8"));
    const route = config.rewrites[0];
    expect(route.source).toBe("/certificates/:path*");
    const origin = new URL(route.destination);
    expect(origin.protocol).toBe("https:");
    expect(origin.hostname).toBe("uafwbckvacwe2tqh.public.blob.vercel-storage.com");
    expect(origin.pathname).toBe("/certificates/:path*");
    expect(config.rewrites[1].destination).toBe("/index.html");

    const paths = [
      ...obscuraTeams.flatMap(t => t.members.flatMap(m => {
        const assets = certificateAssets(m);
        return assets ? [assets.pdf, assets.preview] : [];
      })),
      ...stormCostTeams.flatMap(t => t.members.flatMap(m => {
        const pdf = certificateUrl(m);
        return pdf ? [pdf, pdf.replace(/\.pdf$/, ".jpg")] : [];
      })),
    ];
    expect(paths).toHaveLength(212);
    expect(new Set(paths.map(path => decodeURIComponent(path.slice(1))))).toEqual(new Set(files));
  });
});
