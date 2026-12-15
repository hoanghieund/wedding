import { ImageResponse } from "next/og";
import { EVENT_DATA } from "@/lib/constants/event-data";
import { formatDateTime, isWeddingPast } from "@/lib/formatters/date-format";

export const runtime = "edge";

export const alt = EVENT_DATA.site.ogImage.alt;
export const size = {
  width: EVENT_DATA.site.ogImage.width,
  height: EVENT_DATA.site.ogImage.height,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#f7f8f3",
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "row",
          color: "#26352e",
          fontFamily: "Arial, Helvetica, sans-serif",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "52px 56px",
            borderRight: "1px solid #d3d9d1",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottom: "1px solid #d3d9d1",
              paddingBottom: 16,
              fontSize: 20,
              color: "#5c6b47",
            }}
          >
            <span>{EVENT_DATA.copy.hero.invitation}</span>
            <span>{EVENT_DATA.event.title}</span>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 16,
            }}
          >
            <h1
              style={{
                margin: 0,
                fontSize: 64,
                fontWeight: 700,
                color: "#26352e",
                letterSpacing: "-0.03em",
                lineHeight: 1.05,
              }}
            >
              {EVENT_DATA.couple.groom.name} &amp; {EVENT_DATA.couple.bride.name}
            </h1>
            <p
              style={{
                margin: 0,
                fontSize: 22,
                color: "#58645d",
                lineHeight: 1.45,
              }}
            >
              {EVENT_DATA.event.description}
            </p>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderTop: "1px solid #d3d9d1",
              paddingTop: 20,
              fontSize: 20,
              color: "#26352e",
            }}
          >
            <span>
              {formatDateTime(EVENT_DATA.event.startTime)} · {EVENT_DATA.venues.groom.addressLocality}
            </span>
            <span
              style={{
                background: "#26352e",
                color: "#f7f8f3",
                padding: "10px 20px",
                fontSize: 18,
                fontWeight: 600,
              }}
            >
              {isWeddingPast() ? EVENT_DATA.event.title : EVENT_DATA.rsvp.labels.submit}
            </span>
          </div>
        </div>

        <div
          style={{
            width: 380,
            background: "#d9ded5",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 36,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              width: "100%",
              gap: 18,
            }}
          >
            <div style={{ height: 1, flex: 1, background: "#58645d" }} />
            <span
              style={{
                fontSize: 72,
                fontWeight: 600,
                color: "#26352e",
                letterSpacing: "-0.04em",
              }}
            >
              {EVENT_DATA.couple.initials}
            </span>
            <div style={{ height: 1, flex: 1, background: "#58645d" }} />
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
