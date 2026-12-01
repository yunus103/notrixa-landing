"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RotateCcw, TriangleAlert } from "lucide-react";
import { Container } from "@/components/site/Container";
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
          <Link href="/" aria-label="Ana sayfa" className="rounded-md">
            <Wordmark />
          </Link>
        </Container>
      </header>

      <main className="flex flex-1 items-center bg-spot">
        <Container className="py-[clamp(64px,10vw,140px)]">
          <div className="mx-auto flex max-w-[600px] flex-col items-center text-center">
            <span className="grid size-12 place-items-center rounded-xl bg-[color-mix(in_oklab,var(--bad)_14%,transparent)] text-bad">
              <TriangleAlert aria-hidden className="size-6" />
            </span>
            <h1 className="mt-6 text-[clamp(30px,4.4vw,52px)] leading-[1.06] font-semibold tracking-[-0.035em] text-balance">Bu sayfa şu anda yüklenemedi</h1>
            <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-fg-muted sm:text-[17px]">
              Beklenmedik bir hata oluştu. Sayfayı yeniden yüklemeyi deneyin; sorun sürerse ana sayfadan devam edebilirsiniz.
            </p>
            <div className="mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
              <button type="button" onClick={() => reset()} className={buttonStyles({ size: "lg" })}>
                <RotateCcw aria-hidden className="size-4" />
                Tekrar deneyin
              </button>
              <Link href="/" className={buttonStyles({ variant: "secondary", size: "lg" })}>
                Ana sayfaya dönün
              </Link>
            </div>
            {error.digest && <p className="mt-8 font-mono text-xs text-fg-faint">Hata kodu: {error.digest}</p>}
            {process.env.NODE_ENV === "development" && (
              <pre className="mt-6 max-w-full overflow-auto rounded-lg border border-line bg-surface-2 p-4 text-left font-mono text-xs text-fg-muted">
                {error.message}
              </pre>
            )}
          </div>
        </Container>
      </main>
    </div>
  );
}
