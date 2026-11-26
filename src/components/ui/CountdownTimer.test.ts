import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import CountdownTimer from "./CountdownTimer";

describe("CountdownTimer", () => {
  it("keeps the server-rendered timer neutral until the client clock is ready", () => {
    const html = renderToStaticMarkup(createElement(CountdownTimer));

    expect(html).toContain('aria-label="Đang cập nhật thời gian đến ngày cưới"');
    expect(html.match(/>—</g)).toHaveLength(4);
  });
});
