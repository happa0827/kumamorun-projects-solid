import { createSignal } from "solid-js";
import { Title } from "@solidjs/meta";

import { Button } from "@/components/ui/button";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { APP_NAME } from "@/shared/constants/app";
import ThemeSwitcher from "@/components/layout/ThemeSwitcher";

export default function UIPreview() {
  const [count, setCount] = createSignal(0);

  return (
    <main class="min-h-dvh bg-background text-foreground">
      <Title>{`UI Preview - ${APP_NAME}`}</Title>

      <div class="mx-auto max-w-3xl space-y-8 px-6 py-12">
        <header class="flex flex-wrap items-center justify-between gap-4">
          <div class="space-y-2">
            <p class="text-sm font-medium text-muted-foreground">{APP_NAME}</p>

            <h1 class="text-3xl font-bold tracking-tight">UI Preview</h1>

            <p class="text-muted-foreground">Solid UI / Nova / Tailwind CSS</p>
          </div>

          <ThemeSwitcher />
        </header>
        <Card>
          <CardHeader>
            <CardTitle>Button</CardTitle>
            <CardDescription>ボタンのバリエーションとスタイルを確認します。</CardDescription>
          </CardHeader>

          <CardContent class="flex flex-wrap gap-3">
            <Button>Default</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="link">Link</Button>
            <Button disabled>Disabled</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Reactivity</CardTitle>
            <CardDescription>Solid 2のリアクティビティとHydrationを確認します。</CardDescription>
          </CardHeader>

          <CardContent class="flex items-center gap-4">
            <Button variant="outline" onClick={() => setCount((value) => value - 1)}>
              −
            </Button>

            <span class="min-w-12 text-center text-2xl font-semibold tabular-nums">{count()}</span>

            <Button onClick={() => setCount((value) => value + 1)}>＋</Button>

            <Button variant="ghost" onClick={() => setCount(0)}>
              リセット
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Dialog</CardTitle>
            <CardDescription>Portal、フォーカス管理、キーボード操作を確認します。</CardDescription>
          </CardHeader>

          <CardContent>
            <Dialog>
              <DialogTrigger render={(props) => <Button {...props} variant="outline" />}>
                ダイアログを開く
              </DialogTrigger>

              <DialogContent>
                <DialogHeader>
                  <DialogTitle>動作確認</DialogTitle>
                  <DialogDescription>
                    Solid UIのダイアログが正常に表示されています。
                  </DialogDescription>
                </DialogHeader>

                <p class="text-sm text-muted-foreground">現在のカウントは {count()} です。</p>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Typography</CardTitle>
            <CardDescription>日本語と英語のフォント表示を確認します。</CardDescription>
          </CardHeader>

          <CardContent class="space-y-4">
            <p class="text-3xl font-bold tracking-tight">新しいプロジェクト</p>

            <p class="text-xl font-semibold">Build something great.</p>

            <p class="text-base">シンプルで使いやすいWebアプリケーションを開発します。</p>

            <p class="text-sm text-muted-foreground">2026年12月29日 / 1234567890</p>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
