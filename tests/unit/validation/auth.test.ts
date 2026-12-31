import { describe, expect, test } from "vite-plus/test";

import { AUTH_LIMITS } from "@/shared/constants/auth";
import { loginSchema, registerSchema } from "@/shared/validation/auth";

const validLogin = {
  email: "kumamorun@example.com",
  password: "TestPassword123!",
};

const validRegister = {
  name: "Kumamorun",
  ...validLogin,
  confirmPassword: validLogin.password,
};

describe("loginSchema", () => {
  test("正常な入力を受け付ける", () => {
    expect(loginSchema.safeParse(validLogin).success).toBe(true);
  });

  test("不正なメールアドレスを拒否する", () => {
    const result = loginSchema.safeParse({
      ...validLogin,
      email: "invalid-email",
    });

    expect(result.success).toBe(false);
  });

  test("空のメールアドレスを拒否する", () => {
    const result = loginSchema.safeParse({
      ...validLogin,
      email: "",
    });

    expect(result.success).toBe(false);
  });

  test("空のパスワードを拒否する", () => {
    const result = loginSchema.safeParse({
      ...validLogin,
      password: "",
    });

    expect(result.success).toBe(false);
  });

  test("短いパスワードでもログイン入力を受け付ける", () => {
    const result = loginSchema.safeParse({
      ...validLogin,
      password: "short",
    });

    expect(result.success).toBe(true);
  });

  test("メールアドレスの前後の空白を除去する", () => {
    const result = loginSchema.parse({
      ...validLogin,
      email: "  kumamorun@example.com  ",
    });

    expect(result.email).toBe(validLogin.email);
  });

  test("パスワードの前後の空白を維持する", () => {
    const password = "  TestPassword123!  ";

    const result = loginSchema.parse({
      ...validLogin,
      password,
    });

    expect(result.password).toBe(password);
  });

  test("未知のフィールドを拒否する", () => {
    const result = loginSchema.safeParse({
      ...validLogin,
      role: "admin",
    });

    expect(result.success).toBe(false);
  });
});

describe("registerSchema", () => {
  test("正常な入力を受け付ける", () => {
    expect(registerSchema.safeParse(validRegister).success).toBe(true);
  });

  test("空のユーザー名を拒否する", () => {
    const result = registerSchema.safeParse({
      ...validRegister,
      name: "",
    });

    expect(result.success).toBe(false);
  });

  test("空白のみのユーザー名を拒否する", () => {
    const result = registerSchema.safeParse({
      ...validRegister,
      name: "   ",
    });

    expect(result.success).toBe(false);
  });

  test("ユーザー名の最大文字数を受け付ける", () => {
    const result = registerSchema.safeParse({
      ...validRegister,
      name: "a".repeat(AUTH_LIMITS.name.max),
    });

    expect(result.success).toBe(true);
  });

  test("最大文字数を超えるユーザー名を拒否する", () => {
    const result = registerSchema.safeParse({
      ...validRegister,
      name: "a".repeat(AUTH_LIMITS.name.max + 1),
    });

    expect(result.success).toBe(false);
  });

  test("最小文字数未満のパスワードを拒否する", () => {
    const password = "a".repeat(AUTH_LIMITS.password.min - 1);

    const result = registerSchema.safeParse({
      ...validRegister,
      password,
      confirmPassword: password,
    });

    expect(result.success).toBe(false);
  });

  test("パスワードの最小文字数を受け付ける", () => {
    const password = "a".repeat(AUTH_LIMITS.password.min);

    const result = registerSchema.safeParse({
      ...validRegister,
      password,
      confirmPassword: password,
    });

    expect(result.success).toBe(true);
  });

  test("パスワードの最大文字数を受け付ける", () => {
    const password = "a".repeat(AUTH_LIMITS.password.max);

    const result = registerSchema.safeParse({
      ...validRegister,
      password,
      confirmPassword: password,
    });

    expect(result.success).toBe(true);
  });

  test("最大文字数を超えるパスワードを拒否する", () => {
    const password = "a".repeat(AUTH_LIMITS.password.max + 1);

    const result = registerSchema.safeParse({
      ...validRegister,
      password,
      confirmPassword: password,
    });

    expect(result.success).toBe(false);
  });

  test("確認用パスワードの不一致を拒否する", () => {
    const result = registerSchema.safeParse({
      ...validRegister,
      confirmPassword: "DifferentPassword123!",
    });

    expect(result.success).toBe(false);

    if (!result.success) {
      expect(result.error.issues[0]?.path).toEqual(["confirmPassword"]);
    }
  });

  test("未知のフィールドを拒否する", () => {
    const result = registerSchema.safeParse({
      ...validRegister,
      role: "admin",
    });

    expect(result.success).toBe(false);
  });
});
