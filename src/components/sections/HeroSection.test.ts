import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { EVENT_DATA } from "@/lib/constants/event-data";
import HeroSection from "./HeroSection";

describe("HeroSection", () => {
  it("shows the real invitation and a clearly labeled replaceable photo slot", () => {
    const html = renderToStaticMarkup(createElement(HeroSection));

    const photoSlot = html.match(
      /<div role="img" aria-label="Ảnh cưới thật sẽ được thay sau"[^>]*>[\s\S]*?<\/div>/,
    )?.[0];
    expect(photoSlot).toContain(
      EVENT_DATA.couple.initials.replaceAll("&", "&amp;"),
    );
    expect(html).toContain("Ảnh cưới thật sẽ được thay sau");
    expect(html).toContain(EVENT_DATA.couple.groom.name);
    expect(html).toContain(EVENT_DATA.couple.bride.name);
    expect(html).toContain(`dateTime="${EVENT_DATA.event.startTime}"`);
    expect(html).toContain('href="#rsvp"');
  });
});
