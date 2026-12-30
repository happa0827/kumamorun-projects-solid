import { createSignal, For, onSettled } from "solid-js";
import { Sun, Moon, Monitor } from "@lucide/solid";

import { Button } from "@/components/ui/button";
import { getTheme, setTheme, type Theme } from "@/lib/theme";

const themes = [
  {
    value: "light",
    label: "ライト",
    icon: Sun,
  },
  {
    value: "dark",
    label: "ダーク",
    icon: Moon,
  },
  {
    value: "system",
    label: "システム",
    icon: Monitor,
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
            aria-label={item.label}
            title={item.label}
            onClick={() => changeTheme(item.value)}
          >
            <item.icon class="size-4" aria-hidden="true" />

            <span class="hidden sm:inline">{item.label}</span>
          </Button>
        )}
      </For>
    </div>
  );
}
