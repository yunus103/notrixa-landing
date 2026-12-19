"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RotateCcw, TriangleAlert } from "lucide-react";
import { Container } from "@/components/site/Container";
import { Station } from "@/components/site/Station";
import { Wordmark } from "@/components/site/Wordmark";
import { buttonStyles } from "@/components/site/ButtonLink";

// Client boundary outside the (site) layout: it cannot fetch Sanity, so it shows a minimal top bar.
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-dvh flex-col overflow-x-clip bg-bg text-fg">
      <header className="border-b border-line">
        <Container className="flex h-(--header-h) items-center">
          <Link href="/" prefetch={false} aria-label="Ana sayfa" className="rounded-md">
            <Wordmark />
          </Link>
        </Container>
      </header>

      <main className="flex flex-1 items-center">
        <Container className="py-[clamp(64px,10vw,140px)]">
          <div className="max-w-[720px]">
            <span className="status-chip text-stage-3">
              <Station stage={3} kind="call" size="sm" />
              <TriangleAlert aria-hidden className="size-4" strokeWidth={2.4} />
            </span>
            <h1 className="type-h1 mt-8 max-w-[14ch] text-fg">Bu sayfa şu anda yüklenemedi</h1>
            <p className="type-lead mt-6 max-w-[46ch] text-fg-muted">
              Beklenmedik bir hata oluştu. Sayfayı yeniden yüklemeyi deneyin; sorun sürerse ana sayfadan devam edebilirsiniz.
            </p>
            <div className="mt-9 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap">
              <button type="button" onClick={() => reset()} className={buttonStyles({ size: "lg" })}>
                <RotateCcw aria-hidden className="size-4" />
                Tekrar deneyin
              </button>
              <Link href="/" prefetch={false} className={buttonStyles({ variant: "secondary", size: "lg" })}>
                Ana sayfaya dönün
              </Link>
            </div>
            {error.digest && <p className="mt-8 font-mono text-xs text-fg-faint">Hata kodu: {error.digest}</p>}
            {process.env.NODE_ENV === "development" && (
              <pre className="mt-6 max-w-full overflow-auto rounded-sm border border-line bg-surface-2 p-4 text-left font-mono text-xs text-fg-muted">
                {error.message}
              </pre>
            )}
          </div>
        </Container>
      </main>
    </div>
  );
}
