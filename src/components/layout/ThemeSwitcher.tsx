import { createSignal, For, onSettled } from "solid-js";

import { Button } from "@/components/ui/button";
import { getTheme, setTheme, type Theme } from "@/lib/theme";

const themes = [
  {
    value: "light",
    label: "ライト",
  },
  {
    value: "dark",
    label: "ダーク",
  },
  {
    value: "system",
    label: "システム",
  },
] as const;

export default function ThemeSwitcher() {
  const [theme, setCurrentTheme] = createSignal<Theme>("system");

  onSettled(() => {
    setCurrentTheme(getTheme());
  });

  function changeTheme(value: Theme) {
    setTheme(value);
    setCurrentTheme(value);
  }

  return (
    <div role="group" aria-label="テーマ設定" class="inline-flex gap-1 rounded-lg bg-muted p-1">
      <For each={themes}>
        {(item) => (
          <Button
            type="button"
            size="sm"
            variant={theme() === item.value ? "default" : "ghost"}
            aria-pressed={theme() === item.value ? "true" : "false"}
            onClick={() => changeTheme(item.value)}
          >
            {item.label}
          </Button>
        )}
      </For>
    </div>
  );
}
