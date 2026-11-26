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
});
