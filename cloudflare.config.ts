import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "kumamorun-projects",
    entrypoint: "virtual:solid-ssr-handler",
    compatibilityDate: "2026-12-01",
    compatibilityFlags: ["nodejs_compat"],
  },
});
