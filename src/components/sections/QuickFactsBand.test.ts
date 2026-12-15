import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { EVENT_DATA } from "@/lib/constants/event-data";
import { QuickFactsBand } from "./QuickFactsBand";

describe("QuickFactsBand", () => {
  it("shows both venue addresses with links to their maps", () => {
    const html = renderToStaticMarkup(createElement(QuickFactsBand));

    for (const venue of [EVENT_DATA.venues.bride, EVENT_DATA.venues.groom]) {
      expect(html).toContain(venue.venueName);
      for (const addressLine of venue.addressLines) {
        expect(html).toContain(addressLine);
      }
      expect(html).toContain(
        `href="${venue.mapUrl.split("'").join("&#x27;")}"`,
      );
    }
  });
  it("places time, date, and countdown before venue details", () => {
    const html = renderToStaticMarkup(createElement(QuickFactsBand));
    const firstScheduleTime = EVENT_DATA.schedule[0].time.slice(0, 5);
    const lastScheduleTime = EVENT_DATA.schedule.at(-1)!.time.slice(-5);
    const timeLabelIndex = html.indexOf("Thời gian");
    const dateLabelIndex = html.indexOf(EVENT_DATA.copy.quickFacts.dateLabel);
    const venueIndex = html.indexOf(EVENT_DATA.venues.bride.venueName);

    expect(html).toContain(`${firstScheduleTime}–${lastScheduleTime}`);
    expect(html).toContain('role="timer"');
    expect(timeLabelIndex).toBeGreaterThanOrEqual(0);
    expect(timeLabelIndex).toBeLessThan(dateLabelIndex);
    expect(dateLabelIndex).toBeLessThan(venueIndex);
  });

  it("replaces the RSVP deadline with event status once the wedding has passed", () => {
    const html = renderToStaticMarkup(createElement(QuickFactsBand, { isEventPast: true }));

    expect(html).toContain("Đã cử hành");
    expect(html).not.toContain(EVENT_DATA.copy.quickFacts.rsvpDeadlineLabel);
  });
});
