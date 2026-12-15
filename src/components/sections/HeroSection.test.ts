import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { EVENT_DATA } from "@/lib/constants/event-data";
import HeroSection from "./HeroSection";

describe("HeroSection", () => {
  it("shows the real invitation and an aria-hidden monogram panel before the event", () => {
    const html = renderToStaticMarkup(createElement(HeroSection, { isEventPast: false }));

    const monogramPanel = html.match(
      /<div aria-hidden="true"[^>]*>[\s\S]*?<\/div>/,
    )?.[0];
    expect(monogramPanel).toContain(
      EVENT_DATA.couple.initials.replaceAll("&", "&amp;"),
    );
    expect(html).toContain(EVENT_DATA.copy.hero.invitation);
    expect(html).toContain(EVENT_DATA.couple.groom.name);
    expect(html).toContain(EVENT_DATA.couple.bride.name);
    expect(html).toContain(`dateTime="${EVENT_DATA.event.startTime}"`);
    expect(html).toContain('href="#rsvp"');
  });

  it("hides the RSVP button and nav link once the wedding date has passed", () => {
    const html = renderToStaticMarkup(createElement(HeroSection, { isEventPast: true }));

    expect(html).not.toContain('href="#rsvp"');
    expect(html).not.toContain(EVENT_DATA.copy.hero.rsvpLabel);
    expect(html).toContain('href="#gallery"');
  });
});
