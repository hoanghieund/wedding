"use client";

import { useEffect, useState } from "react";
import { EVENT_DATA } from "@/lib/constants/event-data";

const TARGET_DATE = new Date(EVENT_DATA.event.startTime).getTime();

type TimeLeft = {
  days: number;
  hours: number;
  mins: number;
  secs: number;
  isPast: boolean;
};

function calculateTimeLeft(): TimeLeft {
  const rawDifference = TARGET_DATE - Date.now();
  const difference = Math.max(rawDifference, 0);

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((difference / (1000 * 60)) % 60);
  const secs = Math.floor((difference / 1000) % 60);
  return {
    days,
    hours,
    mins,
    secs,
    isPast: rawDifference <= 0,
  };
}
const countdownItems = [
  { key: "days", label: "Ngày" },
  { key: "hours", label: "Giờ" },
  { key: "mins", label: "Phút" },
  { key: "secs", label: "Giây" },
] as const;

export default function CountdownTimer({ heading }: { heading?: string }) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    let timer = 0;
    const frameId = window.requestAnimationFrame(() => {
      const initial = calculateTimeLeft();
      setTimeLeft(initial);
      if (!initial.isPast) {
        timer = window.setInterval(() => {
          const next = calculateTimeLeft();
          setTimeLeft(next);
          if (next.isPast) {
            window.clearInterval(timer);
          }
        }, 1000);
      }
    });
    return () => {
      window.cancelAnimationFrame(frameId);
      if (timer) window.clearInterval(timer);
    };
  }, []);

  if (timeLeft?.isPast) {
    return (
      <div className="flex flex-col gap-1">
        {heading ? <p className="text-xs text-[var(--muted)]">Ngày vui đã diễn ra</p> : null}
        <p
          role="timer"
          tabIndex={0}
          aria-label="Lễ cưới đã diễn ra"
          className="focus-ring-accent py-2 text-center font-display-serif text-lg text-[var(--ink)] sm:text-xl"
        >
          Lễ thành hôn đã diễn ra · Cảm ơn quý vị đã chung vui
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1">
      {heading ? <p className="text-xs text-[var(--muted)]">{heading}</p> : null}
      <div
        role="timer"
        tabIndex={0}
        aria-label={
          timeLeft
            ? `Còn ${timeLeft.days} ngày, ${timeLeft.hours} giờ, ${timeLeft.mins} phút và ${timeLeft.secs} giây`
            : "Đang cập nhật thời gian đến ngày cưới"
        }
        className="mx-auto grid w-full max-w-md grid-cols-4 divide-x divide-[var(--border-soft)] focus-ring-accent"
      >
        {countdownItems.map((item) => (
          <div
            key={item.key}
            aria-hidden="true"
            className="px-1.5 py-1 text-center sm:px-4 sm:py-2"
          >
            <div className="font-display-serif text-xl leading-none tabular-nums text-[var(--accent-soft)] sm:text-3xl">
              {timeLeft ? String(timeLeft[item.key]).padStart(2, "0") : "—"}
            </div>
            <div className="mt-1 font-sans text-xs font-medium text-[var(--accent-soft)] sm:mt-2">
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
