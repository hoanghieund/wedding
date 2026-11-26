"use client";

import { useState } from "react";
import Image from "next/image";
import { EVENT_DATA } from "@/lib/constants/event-data";
import { WeddingIcon } from "@/components/ui/WeddingIcon";

type GiftAccountType = "groom" | "bride";
type GiftCopyResult = "copied" | "failed";
type GiftCopyState = Partial<Record<GiftAccountType, GiftCopyResult>>;

export function getGiftCopyResult(copyState: GiftCopyState, account: { type: GiftAccountType }) {
  return copyState[account.type] ?? null;
}

export function updateGiftCopyState(
  copyState: GiftCopyState,
  account: { type: GiftAccountType },
  result: GiftCopyResult,
): GiftCopyState {
  return { ...copyState, [account.type]: result };
}

export default function GiftSection() {
  const gifts = EVENT_DATA.gifts;
  const [copyState, setCopyState] = useState<GiftCopyState>({});

  const copyAccountNumber = async (account: (typeof EVENT_DATA.gifts)[number]) => {
    try {
      await navigator.clipboard.writeText(account.accountNumber);
      setCopyState((previous) => updateGiftCopyState(previous, account, "copied"));
    } catch {
      setCopyState((previous) => updateGiftCopyState(previous, account, "failed"));
    }
  };

  return (
    <section id="gift" aria-labelledby="gift-heading" className="scroll-mt-8">
      <div className="mb-8 max-w-2xl border-b border-[var(--border-soft)] pb-5 sm:mb-10">
        <p className="text-sm font-medium text-[var(--accent)]">Nếu bạn muốn gửi lời chúc</p>
        <h2
          id="gift-heading"
          className="chapter-title mt-2 font-display-serif text-3xl sm:text-4xl"
        >
          {EVENT_DATA.copy.sections.giftTitle}
        </h2>
        <p className="mt-3 text-sm leading-6 text-[var(--muted)] sm:text-base sm:leading-7">
          {EVENT_DATA.copy.sections.giftDescription}
        </p>
      </div>

      <div className="grid gap-x-10 md:grid-cols-2">
        {gifts.map((account) => {
          const isGroom = account.type === "groom";
          const copyResult = getGiftCopyResult(copyState, account);

          return (
            <article
              key={account.title}
              className="border-t border-[var(--border-soft)] py-6 sm:py-8"
            >
              <p className="flex items-center gap-2 text-sm font-medium text-[var(--accent)]">
                <WeddingIcon className="h-5 w-5" name={isGroom ? "groom" : "bride"} />
                {account.title}
              </p>
              <div className="mt-5 grid gap-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] sm:items-center">
                <div className="w-fit bg-white p-2">
                  <Image
                    src={`https://img.vietqr.io/image/${account.bankId}-${account.accountNumber}-compact2.png?addInfo=${encodeURIComponent(account.transferNote)}&accountName=${encodeURIComponent(account.accountName)}`}
                    alt={`QR ${account.title}`}
                    width={200}
                    height={236}
                    unoptimized
                    className="h-auto w-[180px] max-w-full"
                  />
                </div>
                <div>
                  <p className="font-display-serif text-xl text-[var(--ink)]">{account.bank}</p>
                  <p className="mt-2 font-mono text-sm text-[var(--ink)] select-all">
                    {account.accountNumber}
                  </p>
                  <p className="mt-1 text-sm text-[var(--muted)]">{account.name}</p>
                  <button
                    type="button"
                    onClick={() => void copyAccountNumber(account)}
                    aria-label={`Sao chép số tài khoản ${account.title}`}
                    className="focus-ring-accent mt-3 inline-flex min-h-11 items-center border-b border-[var(--accent)] text-sm font-semibold text-[var(--ink)]"
                  >
                    Sao chép số tài khoản
                  </button>
                  {copyResult ? (
                    <p
                      role="status"
                      className={`mt-2 text-sm leading-6 ${
                        copyResult === "failed" ? "text-red-800" : "text-[var(--accent)]"
                      }`}
                    >
                      {copyResult === "copied"
                        ? "Đã sao chép."
                        : "Không thể sao chép tự động. Hãy chọn số tài khoản và sao chép thủ công."}
                    </p>
                  ) : null}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
