"use client";

import { useEffect, useRef, useState } from "react";
import { EVENT_DATA, type AttendanceStatus } from "@/lib/constants/event-data";
import { buildGoogleCalendarUrl } from "@/lib/formatters/calendar";
import { formatDateTime, isWeddingPast } from "@/lib/formatters/date-format";
import { validateRsvpPayload, type RsvpSubmission } from "@/lib/rsvp";
import { WeddingIcon, type WeddingIconName } from "@/components/ui/WeddingIcon";

type RsvpFormState = {
  guestName: string;
  attendanceStatus: AttendanceStatus;
  attendeeCount: string;
  guestMessage: string;
  website: string;
};

type RsvpField = "guestName" | "attendanceStatus" | "attendeeCount" | "guestMessage";
type RsvpFieldErrors = Partial<Record<RsvpField, string>>;

const RSVP_FIELD_ORDER: RsvpField[] = [
  "guestName",
  "attendanceStatus",
  "attendeeCount",
  "guestMessage",
];

export function getFirstInvalidField(fieldErrors: RsvpFieldErrors) {
  return RSVP_FIELD_ORDER.find((field) => Boolean(fieldErrors[field]));
}

const initialFormState: RsvpFormState = {
  guestName: "",
  attendanceStatus: "attending",
  attendeeCount: "1",
  guestMessage: "",
  website: "",
};

const STATUS_ICONS: Record<AttendanceStatus, WeddingIconName> = {
  attending: "check",
  not_attending: "cross",
  maybe: "help",
};

export function RsvpBand({ isEventPast = false }: { isEventPast?: boolean }) {
  const [clientPast, setClientPast] = useState(isEventPast);
  const [submitted, setSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState<RsvpSubmission | null>(null);
  const [formState, setFormState] = useState<RsvpFormState>(initialFormState);
  const [fieldErrors, setFieldErrors] = useState<RsvpFieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const guestNameRef = useRef<HTMLInputElement>(null);
  const attendanceStatusRef = useRef<HTMLInputElement>(null);
  const attendeeCountRef = useRef<HTMLSelectElement>(null);
  const guestMessageRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      if (isWeddingPast()) {
        setClientPast(true);
      }
    });
    return () => window.cancelAnimationFrame(frameId);
  }, []);
  const fieldRefs = {
    guestName: guestNameRef,
    attendanceStatus: attendanceStatusRef,
    attendeeCount: attendeeCountRef,
    guestMessage: guestMessageRef,
  };
  const calendarUrl = buildGoogleCalendarUrl(EVENT_DATA.calendar.event);
  const isNotAttending = formState.attendanceStatus === "not_attending";
  const minAttendeeCount = formState.attendanceStatus === "attending" ? 1 : 0;
  const maxMsgLength = EVENT_DATA.rsvp.validation.maxMessageLength;
  const msgLength = formState.guestMessage.length;

  const clearFieldError = (field: RsvpField) => {
    setFieldErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  };

  const updateFormField = <Field extends keyof RsvpFormState>(
    field: Field,
    value: RsvpFormState[Field],
  ) => {
    setFormState((current) => ({ ...current, [field]: value }));
    if (field !== "website") clearFieldError(field);
  };

  const getSuccessSummary = (submission: RsvpSubmission | null) => {
    if (!submission) return EVENT_DATA.copy.sections.rsvpSuccessMessage;
    if (submission.attendanceStatus === "not_attending") {
      return `Cảm ơn ${submission.guestName} đã phản hồi. Gia đình rất tiếc khi bạn chưa thể tham dự và trân trọng tấm lòng của bạn.`;
    }
    if (submission.attendanceStatus === "maybe") {
      return `Cảm ơn ${submission.guestName} đã phản hồi (${submission.attendeeCount} khách dự kiến). Gia đình rất mong được đón tiếp bạn.`;
    }
    return `Cảm ơn ${submission.guestName} đã xác nhận tham dự (${submission.attendeeCount} khách).`;
  };

  return (
    <section
      id="rsvp"
      aria-labelledby="rsvp-heading"
      className="relative border-t border-[var(--border-soft)] bg-[var(--bg-elevated)] py-16 sm:py-20 lg:py-24"
    >
      <div className="relative z-10 mx-auto max-w-3xl px-5 sm:px-8 lg:px-12">
        {/* Section heading */}
        <div className="space-y-4">
          <p className="text-sm font-medium text-[var(--accent-text)]">
            Lời hồi âm
          </p>
          <h2
            id="rsvp-heading"
            className="chapter-title font-display-serif text-3xl sm:text-4xl"
          >
            {EVENT_DATA.copy.sections.rsvpTitle}
          </h2>
          <p className="copy-muted max-w-lg text-sm leading-6 sm:text-base sm:leading-7">{EVENT_DATA.copy.sections.rsvpDescription}</p>
        </div>

        {/* Form card */}
        <div className="mt-8 border border-[var(--border-soft)] bg-[var(--paper)] p-5 sm:p-8">
          {clientPast ? (
            <div className="py-8 text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center border border-[var(--border-soft)] bg-[var(--bg-elevated)]">
                <WeddingIcon className="h-10 w-10" name="letter" />
              </div>
              <p className="mb-3 font-display-serif text-2xl text-[var(--ink)]">
                Lễ thành hôn đã cử hành
              </p>
              <p className="copy-muted mx-auto max-w-md text-base leading-7">
                Thời gian xác nhận tham dự đã khép lại. Gia đình xin chân thành cảm ơn quý vị đã quan tâm và chung vui.
              </p>
            </div>
          ) : submitted ? (
            /* ——— Success state ——— */
            <div role="status" className="py-8 text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center border border-[var(--border-soft)] bg-[var(--bg-elevated)]">
                <WeddingIcon className="h-10 w-10" name="letter" />
              </div>
              <p className="mb-3 font-display-serif text-2xl text-[var(--ink)]">
                Đã gửi phản hồi
              </p>
              <p className="copy-muted mx-auto max-w-md text-lg leading-7">
                {getSuccessSummary(submittedData)}
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="focus-ring-accent mt-6 inline-flex min-h-11 items-center border border-[var(--border-soft)] px-4 py-2 text-sm font-medium text-[var(--ink)] transition-[color,background-color,border-color] hover:border-[var(--accent)]"
              >
                Gửi phản hồi khác
              </button>
            </div>
          ) : (
            /* ——— Form ——— */
            <>
              <p className="mb-6 flex flex-wrap items-center gap-2 text-sm leading-6 text-[var(--muted)]">
                <WeddingIcon
                  className="h-4 w-4 text-[var(--accent-soft)]"
                  name="calendar"
                />
                <span>{EVENT_DATA.copy.quickFacts.rsvpDeadlineLabel}:</span>
                <time
                  dateTime={EVENT_DATA.rsvp.deadline}
                  className="font-medium text-[var(--text-primary)]"
                >
                  {formatDateTime(EVENT_DATA.rsvp.deadline)}
                </time>
              </p>
              <form
                noValidate
                className="space-y-6"
              aria-describedby={error ? "rsvp-submit-error" : undefined}
              onSubmit={async (event) => {
                event.preventDefault();
                setError("");
                setFieldErrors({});

                const payload = {
                  ...formState,
                  attendeeCount: isNotAttending ? 0 : Number(formState.attendeeCount),
                };
                const localValidation = validateRsvpPayload(payload);
                if (!localValidation.success) {
                  const nextFieldErrors = localValidation.fieldErrors ?? {};
                  setError(localValidation.error);
                  setFieldErrors(nextFieldErrors);
                  const firstInvalidField = getFirstInvalidField(nextFieldErrors);
                  if (firstInvalidField) {
                    requestAnimationFrame(() => {
                      fieldRefs[firstInvalidField].current?.focus();
                    });
                  }
                  return;
                }

                setSubmitting(true);

                try {
                  const response = await fetch("/api/rsvp", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(payload),
                  });
                  const rawResult = await response.json();
                  const result =
                    rawResult && typeof rawResult === "object"
                      ? (rawResult as {
                          ok?: boolean;
                          error?: string;
                          fieldErrors?: RsvpFieldErrors;
                        })
                      : {};

                  if (!response.ok || !result.ok) {
                    const nextFieldErrors = result.fieldErrors ?? {};
                    setError(result.error || EVENT_DATA.rsvp.errors.submitFailed);
                    setFieldErrors(nextFieldErrors);
                    const firstInvalidField = getFirstInvalidField(nextFieldErrors);
                    if (firstInvalidField) {
                      requestAnimationFrame(() => {
                        fieldRefs[firstInvalidField].current?.focus();
                      });
                    }
                    return;
                  }

                  setSubmittedData(localValidation.data);
                  setSubmitted(true);
                } catch {
                  setError(EVENT_DATA.rsvp.errors.submitFailed);
                } finally {
                  setSubmitting(false);
                }
              }}
            >
              {/* Honeypot */}
              <label className="hidden">
                <span>{EVENT_DATA.rsvp.labels.honeypot}</span>
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formState.website}
                  onChange={(event) => updateFormField("website", event.target.value)}
                />
              </label>

              {/* Guest name */}
              <fieldset className="space-y-1.5">
                <label htmlFor="rsvp-guest-name" className="block text-sm font-medium text-[var(--ink)]">
                  {EVENT_DATA.rsvp.labels.guestName}
                </label>
                <input
                  id="rsvp-guest-name"
                  ref={guestNameRef}
                  type="text"
                  required
                  minLength={EVENT_DATA.rsvp.validation.minNameLength}
                  maxLength={EVENT_DATA.rsvp.validation.maxNameLength}
                  value={formState.guestName}
                  onChange={(event) => updateFormField("guestName", event.target.value)}
                  placeholder={EVENT_DATA.rsvp.placeholders.guestName}
                  aria-invalid={Boolean(fieldErrors.guestName)}
                  aria-describedby={fieldErrors.guestName ? "rsvp-guest-name-error" : undefined}
                  className="focus-ring-accent w-full border border-[var(--border-soft)] bg-[var(--paper)] px-4 py-3.5 text-[var(--ink)] outline-none transition-[color,border-color] placeholder:text-[var(--muted)] focus:border-[var(--accent)]"
                />
                {fieldErrors.guestName ? (
                  <p id="rsvp-guest-name-error" className="text-sm leading-6 text-red-800">
                    {fieldErrors.guestName}
                  </p>
                ) : null}
              </fieldset>

              {/* Attendance status */}
              <fieldset
                className="space-y-1.5"
                aria-describedby={fieldErrors.attendanceStatus ? "rsvp-attendance-error" : undefined}
              >
                <legend id="rsvp-attendance-status" className="block text-sm font-medium text-[var(--ink)]">
                  {EVENT_DATA.rsvp.labels.attendanceStatus}
                </legend>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {(Object.entries(EVENT_DATA.rsvp.attendanceStatuses) as [AttendanceStatus, string][]).map(([value, label]) => (
                    <label
                      key={value}
                      className={`relative flex min-h-11 cursor-pointer items-center gap-3 border px-4 py-3 text-sm transition-[color,background-color,border-color] focus-within:outline focus-within:outline-3 focus-within:outline-offset-3 focus-within:outline-[var(--accent)] sm:flex-col sm:justify-center sm:gap-1 sm:px-3 ${
                        formState.attendanceStatus === value
                          ? "border-[var(--accent)] bg-[var(--bg-elevated)] text-[var(--ink)]"
                          : "border-[var(--border-soft)] text-[var(--muted)] hover:border-[var(--accent)]"
                      }`}
                    >
                      <input
                        ref={
                          formState.attendanceStatus === value
                            ? attendanceStatusRef
                            : undefined
                        }
                        className="peer absolute inset-0 m-0 h-full w-full cursor-pointer opacity-0"
                        type="radio"
                        name="attendanceStatus"
                        value={value}
                        checked={formState.attendanceStatus === value}
                        aria-describedby={fieldErrors.attendanceStatus ? "rsvp-attendance-error" : undefined}
                        onChange={() => {
                          setFormState((current) => ({
                            ...current,
                            attendanceStatus: value,
                            attendeeCount:
                              value === "attending" && current.attendeeCount === "0"
                                ? "1"
                                : current.attendeeCount,
                          }));
                          clearFieldError("attendanceStatus");
                          clearFieldError("attendeeCount");
                        }}
                      />
                      <WeddingIcon className="pointer-events-none h-5 w-5" name={STATUS_ICONS[value]} />
                      <span className="pointer-events-none font-sans text-sm font-medium">
                        {label}
                      </span>
                    </label>
                  ))}
                </div>
                {fieldErrors.attendanceStatus ? (
                  <p id="rsvp-attendance-error" className="text-sm leading-6 text-red-800">
                    {fieldErrors.attendanceStatus}
                  </p>
                ) : null}
              </fieldset>

              {/* Attendee count */}
              <fieldset className="space-y-1.5">
                <label htmlFor="rsvp-attendee-count" className="block text-sm font-medium text-[var(--ink)]">
                  {EVENT_DATA.rsvp.labels.attendeeCount}
                </label>
                <select
                  id="rsvp-attendee-count"
                  ref={attendeeCountRef}
                  disabled={isNotAttending}
                  value={isNotAttending ? "0" : formState.attendeeCount}
                  onChange={(event) => updateFormField("attendeeCount", event.target.value)}
                  aria-invalid={Boolean(fieldErrors.attendeeCount)}
                  aria-describedby={fieldErrors.attendeeCount ? "rsvp-attendee-count-error" : undefined}
                  // unslop-anything-ignore focus-removed
                  className="focus-ring-accent w-full appearance-none border border-[var(--border-soft)] bg-[var(--paper)] px-4 py-3.5 text-[var(--ink)] outline-none transition-[color,border-color] focus:border-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-40"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%2365744f' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                    backgroundPosition: `right 1rem center`,
                    backgroundRepeat: `no-repeat`,
                    backgroundSize: `1.25rem`,
                  }}
                >
                  {Array.from(
                    {
                      length:
                        EVENT_DATA.rsvp.validation.maxAttendeeCount -
                        minAttendeeCount +
                        1,
                    },
                    (_, index) => {
                      const count = minAttendeeCount + index;
                      return (
                        <option key={count} className="bg-[var(--bg)]" value={String(count)}>
                          {count} người
                        </option>
                      );
                    },
                  )}
                </select>
                {fieldErrors.attendeeCount ? (
                  <p id="rsvp-attendee-count-error" className="text-sm leading-6 text-red-800">
                    {fieldErrors.attendeeCount}
                  </p>
                ) : null}
              </fieldset>

              {/* Guest message */}
              <fieldset className="space-y-1.5">
                <label htmlFor="rsvp-message" className="block text-sm font-medium text-[var(--ink)]">
                  {EVENT_DATA.rsvp.labels.guestMessage}
                </label>
                <textarea
                  id="rsvp-message"
                  ref={guestMessageRef}
                  maxLength={maxMsgLength}
                  value={formState.guestMessage}
                  onChange={(event) => updateFormField("guestMessage", event.target.value)}
                  placeholder={EVENT_DATA.rsvp.placeholders.guestMessage}
                  aria-invalid={Boolean(fieldErrors.guestMessage)}
                  aria-describedby={fieldErrors.guestMessage ? "rsvp-message-error" : undefined}
                  className="focus-ring-accent min-h-28 w-full resize-y border border-[var(--border-soft)] bg-[var(--paper)] px-4 py-3.5 text-[var(--ink)] outline-none transition-[color,border-color] placeholder:text-[var(--muted)] focus:border-[var(--accent)]"
                />
                {fieldErrors.guestMessage ? (
                  <p id="rsvp-message-error" className="text-sm leading-6 text-red-800">
                    {fieldErrors.guestMessage}
                  </p>
                ) : null}
                <div className="flex justify-end">
                  <span aria-live="polite" className={`font-mono text-xs font-medium tracking-wider ${
                    msgLength > maxMsgLength * 0.9
                      ? "text-red-800"
                      : "text-[var(--text-secondary)]"
                  }`}>
                    {msgLength}/{maxMsgLength} ký tự
                  </span>
                </div>
              </fieldset>

              {/* Error */}
              {error ? (
                <p id="rsvp-submit-error" role="alert" aria-live="assertive" className="border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-900">
                  {error}
                </p>
              ) : null}
              {/* Submit */}
              <button
                type="submit"
                disabled={submitting}
                className="focus-ring-accent min-h-12 w-full bg-[var(--ink)] px-6 py-3 font-sans text-sm font-semibold text-[var(--paper)] transition-[color,background-color,border-color] hover:bg-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg aria-hidden="true" className="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    {EVENT_DATA.rsvp.labels.submitting}
                  </span>
                ) : (
                  EVENT_DATA.rsvp.labels.submit
                )}
                </button>
              </form>
            </>
          )}

          {/* Calendar link */}
          {!clientPast ? (
            <div className="mt-6 text-center">
              <a
                href={calendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring-accent inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[var(--ink)] underline underline-offset-4 decoration-[var(--accent)]"
              >
                <WeddingIcon className="h-4 w-4" name="calendar" />
                <span>
                  Thêm vào lịch
                </span>
              </a>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
