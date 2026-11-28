import type { ReactNode } from "react";
import { AlertIcon, CheckCircleIcon, InfoIcon, XCircleIcon, type IconComponent } from "./icons";

export type NoticeTone = "info" | "good" | "warn" | "bad";

const tones: Record<NoticeTone, { box: string; mark: string; label: string; Icon: IconComponent }> = {
  info: { box: "border-berry/30 bg-sheet", mark: "text-berry", label: "Note", Icon: InfoIcon },
  good: { box: "border-good/30 bg-sheet", mark: "text-good", label: "Done", Icon: CheckCircleIcon },
  warn: { box: "border-warn/35 bg-sheet", mark: "text-warn", label: "Check", Icon: AlertIcon },
  bad: { box: "border-bad/35 bg-sheet", mark: "text-bad", label: "Problem", Icon: XCircleIcon },
};

export interface NoticeProps {
  tone?: NoticeTone;
  children: ReactNode;
  action?: ReactNode;
}

/** Inline status message. Carries a text label so status never relies on colour alone. */
export function Notice({ tone = "info", children, action }: NoticeProps) {
  const t = tones[tone];
  return (
    <div
      role={tone === "bad" ? "alert" : "status"}
      className={`flex flex-wrap items-center gap-3 rounded-field border px-4 py-3 text-sm ${t.box}`}
    >
      <span className="inline-flex items-center gap-2 font-medium">
        <t.Icon className={t.mark} />
        {t.label}
      </span>
      <span className="flex-1">{children}</span>
      {action}
    </div>
  );
}
