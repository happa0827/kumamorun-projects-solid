import type { ParentProps } from "solid-js";
import { HydrationScript } from "@solidjs/web";

import { APP_NAME } from "@/shared/constants/app";
import { themeScript } from "@/lib/theme";

export default function Document(props: ParentProps) {
  return (
    <html lang="ja">
      <head>
        <meta charset="utf-8" />

        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* oxlint-disable-next-line solid/no-innerhtml -- Trusted static theme initialization script */}
        <script innerHTML={themeScript} />

        <title>{APP_NAME}</title>

        <HydrationScript />
      </head>

      <body>{props.children}</body>
    </html>
  );
}
