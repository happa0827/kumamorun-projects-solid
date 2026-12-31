import { bindings, defineConfig } from "cf/config";

export default defineConfig(({ mode }) => ({
  worker: {
    name: "kumamorun-projects",
    entrypoint: "virtual:solid-ssr-handler",
    compatibilityDate: "2026-12-01",
    compatibilityFlags: ["nodejs_compat"],

    env: {
      BETTER_AUTH_SECRET: bindings.secret(),
      BETTER_AUTH_URL: bindings.secret(),

      DB: bindings.d1(
        mode === "development"
          ? {
              name: "kumamorun-db-local",
              id: "00000000-0000-4000-8000-000000000001",
            }
          : {
              name: "kumamorun-db",
            },
      ),
    },
  },
}));
