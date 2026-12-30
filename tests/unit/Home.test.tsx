import { describe, expect, test } from "vite-plus/test";
import { render } from "@solidjs/testing-library";
import Home from "@/routes/index";
import { APP_NAME } from "@/shared/constants/app";

describe("Home", () => {
  test("アプリケーション名が表示される", () => {
    const view = render(() => <Home />);

    const heading = view.getByRole("heading", {
      level: 1,
    });

    expect(heading.textContent).toBe(APP_NAME);
  });
});
