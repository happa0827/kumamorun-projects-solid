import { fileRoutes } from "filesystem-routing/vite";
import { defineConfig, lazyPlugins } from "vite-plus";
import solid from "@solidjs/vite-plugin";
import solidV2 from "eslint-plugin-solid/configs/v2";
import { cloudflare } from "@cloudflare/vite-plugin";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
  staged: {
    "*": "vp check --fix",
  },
  fmt: {
    ignorePatterns: [
      ".devbox/**",
      ".wrangler/**",
      "dist/**",
      "file-routes.d.ts",
      "worker-configuration.d.ts",
      ".cloudflare/**",
      "drizzle/**",
    ],
  },
  lint: {
    jsPlugins: ["eslint-plugin-solid", { name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { ...solidV2.rules, "vite-plus/prefer-vite-plus-imports": "error" },
    options: { typeAware: true, typeCheck: true },
    settings: solidV2.settings,
    ignorePatterns: [
      ".devbox/**",
      ".wrangler/**",
      "dist/**",
      "file-routes.d.ts",
      "worker-configuration.d.ts",
      ".cloudflare/**",
    ],
  },
  // Turnkey client mode: no index.html and no mount file — the plugin generates
  // the entries around src/App.tsx (wrapped in src/Document.tsx) and `vite build`
  // prerenders the shell into a purely static dist/client.
  plugins: lazyPlugins(() => [
    cloudflare(),
    tailwindcss(),
    // `extensions` makes @solidjs/vite-plugin also compile the `?pick=` route
    // modules the fileRoutes plugin emits (their ids end in a query string).
    solid({
      start: { middleware: "./src/middleware.ts" },
      ssr: true,
      serverFunctions: true,
      extensions: [".jsx", ".tsx"],
      diagnostics: true,
    }),
    fileRoutes({ types: true, httpMethods: true }),
  ]),
  server: {
    port: 3000,
  },
  test: {
    environment: "jsdom",
    globals: false,
    setupFiles: ["./vitest-setup.ts"],
    // if you have few tests, try commenting this
    // out to improve performance:
    isolate: false,
  },
  build: {
    target: "esnext",
    assetsInlineLimit: 0,
  },
});
