import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

interface GameShellProps {
  eyebrow?: string;
  title?: string;
  onBack?: () => void;
  footer?: ReactNode;
  children: ReactNode;
}

export function GameShell({ eyebrow, title, onBack, footer, children }: GameShellProps) {
  return (
    <div className="min-h-dvh bg-[radial-gradient(circle_at_top,_#5b2bb5,_#2a0f55_48%,_#16082e_100%)] text-white">
      <div className="mx-auto flex min-h-dvh w-full max-w-lg flex-col px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-[max(0.9rem,env(safe-area-inset-top))]">
        <header className="mb-5 flex items-center gap-3">
          {onBack ? (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={onBack}
              aria-label="Tillbaka"
              className="h-12 w-12 rounded-2xl bg-white/10 text-white hover:bg-white/20 hover:text-white"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
          ) : (
            <div className="h-12 w-12" />
          )}
          <div className="min-w-0 flex-1 text-center">
            {eyebrow ? (
              <p className="text-[11px] font-black uppercase tracking-[0.22em] text-[#ffd54a]">{eyebrow}</p>
            ) : null}
            {title ? <h1 className="truncate text-xl font-black tracking-tight">{title}</h1> : null}
          </div>
          <div className="h-12 w-12" />
        </header>

        <div className="flex flex-1 flex-col">{children}</div>

        {footer ? <div className="sticky bottom-0 mt-5 pt-2">{footer}</div> : null}
      </div>
    </div>
  );
}
