import { describe, expect, test } from "vite-plus/test";

import {
  createProjectSchema,
  updateProjectSchema,
  projectIdSchema,
} from "@/shared/validation/project";

describe("createProjectSchema", () => {
  test("正常な入力を受け付ける", () => {
    const result = createProjectSchema.safeParse({
      name: "Kumamorun",
      description: "テストプロジェクト",
    });

    expect(result.success).toBe(true);
  });

  test("説明がなくても作成できる", () => {
    const result = createProjectSchema.safeParse({
      name: "Kumamorun",
    });

    expect(result.success).toBe(true);
  });

  test("前後の空白を除去する", () => {
    const result = createProjectSchema.parse({
      name: "  Kumamorun  ",
    });

    expect(result.name).toBe("Kumamorun");
  });

  test("名前が未指定の場合は拒否する", () => {
    const result = createProjectSchema.safeParse({});

    expect(result.success).toBe(false);
  });

  test("空文字を拒否する", () => {
    const result = createProjectSchema.safeParse({
      name: "",
    });

    expect(result.success).toBe(false);
  });

  test("空白のみの名前を拒否する", () => {
    const result = createProjectSchema.safeParse({
      name: "   ",
    });

    expect(result.success).toBe(false);
  });

  test("100文字の名前を受け付ける", () => {
    const result = createProjectSchema.safeParse({
      name: "a".repeat(100),
    });

    expect(result.success).toBe(true);
  });

  test("101文字の名前を拒否する", () => {
    const result = createProjectSchema.safeParse({
      name: "a".repeat(101),
    });

    expect(result.success).toBe(false);
  });

  test("1000文字を超える説明を拒否する", () => {
    const result = createProjectSchema.safeParse({
      name: "Kumamorun",
      description: "a".repeat(1001),
    });

    expect(result.success).toBe(false);
  });

  test("許可されていないプロパティを拒否する", () => {
    const result = createProjectSchema.safeParse({
      name: "Kumamorun",
      isArchived: true,
    });

    expect(result.success).toBe(false);
  });
});

describe("updateProjectSchema", () => {
  test("名前だけを更新できる", () => {
    const result = updateProjectSchema.safeParse({
      name: "Updated Project",
    });

    expect(result.success).toBe(true);
  });

  test("説明をnullにできる", () => {
    const result = updateProjectSchema.safeParse({
      description: null,
    });

    expect(result.success).toBe(true);
  });

  test("アーカイブ状態を更新できる", () => {
    const result = updateProjectSchema.safeParse({
      isArchived: false,
    });

    expect(result.success).toBe(true);
  });

  test("空の更新を拒否する", () => {
    const result = updateProjectSchema.safeParse({});

    expect(result.success).toBe(false);
  });

  test("不正なBooleanを拒否する", () => {
    const result = updateProjectSchema.safeParse({
      isArchived: "false",
    });

    expect(result.success).toBe(false);
  });
});

describe("projectIdSchema", () => {
  test("正常なUUIDを受け付ける", () => {
    const result = projectIdSchema.safeParse(crypto.randomUUID());

    expect(result.success).toBe(true);
  });

  test("不正なUUIDを拒否する", () => {
    const result = projectIdSchema.safeParse("invalid-id");

    expect(result.success).toBe(false);
  });
});
