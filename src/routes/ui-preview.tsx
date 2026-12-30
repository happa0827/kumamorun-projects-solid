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

import {
  House,
  Settings,
  User,
  Search,
  Plus,
  Trash2,
  Pencil,
  Download,
  CircleCheck,
  TriangleAlert,
  Info,
  CircleX,
  LoaderCircle,
  ArrowRight,
} from "@lucide/solid";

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
        <Card>
          <CardHeader>
            <CardTitle>Semantic Colors</CardTitle>

            <CardDescription>状態を表すデザイントークン</CardDescription>
          </CardHeader>

          <CardContent class="space-y-3">
            <div class="rounded-lg bg-success-subtle p-4 text-success">
              プロジェクトを保存しました。
            </div>

            <div class="rounded-lg bg-warning-subtle p-4 text-warning">
              ストレージの空き容量が少なくなっています。
            </div>

            <div class="rounded-lg bg-info-subtle p-4 text-info">
              新しいアップデートがあります。
            </div>

            <div class="rounded-lg bg-destructive/10 p-4 text-destructive">
              プロジェクトの保存に失敗しました。
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Design Tokens</CardTitle>

            <CardDescription>タイポグラフィの確認</CardDescription>
          </CardHeader>

          <CardContent class="space-y-4">
            <h2 class="text-page-title">ページタイトル</h2>

            <h3 class="text-section-title">セクションタイトル</h3>

            <p class="text-body">
              日本語の本文を読みやすく表示します。
              行間や文字サイズを共通のデザイントークンで管理しています。
            </p>

            <p class="text-caption text-muted-foreground">補足情報やタイムスタンプ</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Icons</CardTitle>
            <CardDescription>Lucideアイコンの表示確認</CardDescription>
          </CardHeader>

          <CardContent class="space-y-6">
            <div class="flex flex-wrap items-center gap-5">
              <House class="size-5" />
              <Settings class="size-5" />
              <User class="size-5" />
              <Search class="size-5" />
              <Plus class="size-5" />
              <Trash2 class="size-5" />
              <Pencil class="size-5" />
              <Download class="size-5" />
            </div>

            <div class="flex flex-wrap items-center gap-5">
              <CircleCheck class="size-6 text-success" />
              <TriangleAlert class="size-6 text-warning" />
              <Info class="size-6 text-info" />
              <CircleX class="size-6 text-destructive" />
            </div>

            <div class="flex flex-wrap items-center gap-5">
              <Settings class="size-3" />
              <Settings class="size-4" />
              <Settings class="size-5" />
              <Settings class="size-6" />
              <Settings class="size-8" />
              <Settings class="size-12" />
            </div>

            <div class="flex flex-wrap items-center gap-3">
              <Button>
                <Plus class="size-4" aria-hidden="true" />
                新規作成
              </Button>

              <Button variant="outline">
                <Pencil class="size-4" aria-hidden="true" />
                編集
              </Button>

              <Button variant="destructive">
                <Trash2 class="size-4" aria-hidden="true" />
                削除
              </Button>

              <Button variant="secondary">
                次へ
                <ArrowRight class="size-4" aria-hidden="true" />
              </Button>

              <Button disabled>
                <LoaderCircle class="size-4 motion-safe:animate-spin" aria-hidden="true" />
                読み込み中
              </Button>

              <Button variant="outline" size="icon" aria-label="設定">
                <Settings class="size-4" aria-hidden="true" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
