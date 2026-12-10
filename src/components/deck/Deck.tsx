import { useCallback, useEffect, useRef, useState, type TouchEvent } from "react";
import { ChevronLeft, ChevronRight, Maximize, Minimize } from "lucide-react";

import { FOOTER } from "./content";
import { slides } from "./slides";

const pad = (n: number) => String(n).padStart(2, "0");

const arrowClass =
  "deck-focus absolute z-20 flex size-11 items-center justify-center rounded-full border border-creme/30 bg-cacau/80 text-creme transition-colors hover:border-dourado hover:text-ambar disabled:opacity-35 disabled:hover:border-creme/30 disabled:hover:text-creme bottom-[calc(0.25rem+env(safe-area-inset-bottom))] desk:bottom-auto desk:top-1/2 desk:size-[max(44px,calc(var(--u)*2.9))] desk:-translate-y-1/2";

export function Deck({ index, onChange }: { index: number; onChange: (index: number) => void }) {
  const total = slides.length;
  const [fullscreenAvailable, setFullscreenAvailable] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const go = useCallback(
    (next: number) => {
      const clamped = Math.min(total - 1, Math.max(0, next));
      if (clamped !== index) onChange(clamped);
    },
    [index, onChange, total],
  );

  const toggleFullscreen = useCallback(() => {
    // Fullscreen depends on browser support and permission; fail quietly and keep the full-page layout.
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => undefined);
    } else if (document.fullscreenEnabled) {
      document.documentElement.requestFullscreen().catch(() => undefined);
    }
  }, []);

  useEffect(() => {
    setFullscreenAvailable(Boolean(document.fullscreenEnabled));
    const onChangeFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onChangeFs);
    return () => document.removeEventListener("fullscreenchange", onChangeFs);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const onControl = event.target instanceof HTMLElement && event.target.closest("button, a");
      switch (event.key) {
        case " ":
          if (onControl) return; // Space activates the focused control instead.
          event.preventDefault();
          go(index + 1);
          break;
        case "ArrowRight":
        case "ArrowDown":
        case "PageDown":
          event.preventDefault();
          go(index + 1);
          break;
        case "ArrowLeft":
        case "ArrowUp":
        case "PageUp":
          event.preventDefault();
          go(index - 1);
          break;
        case "Home":
          go(0);
          break;
        case "End":
          go(total - 1);
          break;
        case "f":
        case "F":
          toggleFullscreen();
          break;
        case "Escape":
          if (document.fullscreenElement) document.exitFullscreen().catch(() => undefined);
          break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, index, toggleFullscreen, total]);

  const slide = slides[index];

  useEffect(() => {
    if (slide) document.title = `${pad(index + 1)}/${pad(total)} — ${slide.label}`;
  }, [index, slide, total]);

  if (!slide) return null;
  const Content = slide.Content;

  const onTouchStart = (event: TouchEvent) => {
    const touch = event.touches[0];
    touchStart.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
  };
  const onTouchEnd = (event: TouchEvent) => {
    const start = touchStart.current;
    const touch = event.changedTouches[0];
    touchStart.current = null;
    if (!start || !touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.5) go(index + (dx < 0 ? 1 : -1));
  };

  return (
    <main className="deck relative flex h-dvh w-full flex-col overflow-hidden bg-cacau text-creme desk:block">
      <section
        aria-roledescription="slide"
        aria-label={`Slide ${index + 1} de ${total}: ${slide.label}`}
        className="relative min-h-0 flex-1 overflow-hidden desk:absolute desk:inset-0"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {slides.map((s, i) => (
          <img
            key={s.id}
            src={s.image}
            alt=""
            width={1792}
            height={1008}
            fetchPriority={i === index ? "high" : "low"}
            className={`deck-photo absolute inset-0 size-full object-cover object-[78%_center] transition-opacity duration-500 desk:object-center ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <div className="deck-overlay absolute inset-0" data-side={slide.side} aria-hidden="true" />

        <div key={slide.id} className="absolute inset-0 overflow-x-hidden overflow-y-auto">
          <div className="deck-in flex min-h-full flex-col px-5 py-8 desk:absolute desk:top-1/2 desk:left-1/2 desk:h-[min(100vh,56.25vw)] desk:min-h-0 desk:w-[min(100vw,177.78vh)] desk:-translate-x-1/2 desk:-translate-y-1/2 desk:px-[calc(var(--u)*6.5)] desk:pt-[calc(var(--u)*4)] desk:pb-[calc(var(--u)*6)]">
            <Content />
          </div>
        </div>
      </section>

      <p className="sr-only" aria-live="polite">
        {`Slide ${index + 1} de ${total}: ${slide.label}`}
      </p>

      <button
        type="button"
        aria-label="Slide anterior"
        className={`${arrowClass} left-2 desk:left-[calc(var(--u)*1.6)]`}
        onClick={() => go(index - 1)}
        disabled={index === 0}
      >
        <ChevronLeft aria-hidden="true" className="size-6 desk:size-[calc(var(--u)*1.3)]" />
      </button>
      <button
        type="button"
        aria-label="Próximo slide"
        className={`${arrowClass} right-2 desk:right-[calc(var(--u)*1.6)]`}
        onClick={() => go(index + 1)}
        disabled={index === total - 1}
      >
        <ChevronRight aria-hidden="true" className="size-6 desk:size-[calc(var(--u)*1.3)]" />
      </button>

      <footer className="relative z-10 border-t border-creme/15 bg-cacau pb-[env(safe-area-inset-bottom)] desk:absolute desk:inset-x-0 desk:bottom-0 desk:grid desk:h-[calc(var(--u)*5)] desk:grid-cols-[1fr_auto_1fr] desk:items-center desk:border-t-0 desk:bg-transparent desk:px-[calc(var(--u)*6.5)] desk:pb-0">
        <p className="t-chrome hidden text-creme/80 desk:block">{FOOTER}</p>

        <nav aria-label="Slides" className="flex h-11 items-stretch px-2 desk:h-auto desk:px-0">
          {slides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-label={`Ir para o slide ${i + 1}: ${s.label}`}
              aria-current={i === index ? "step" : undefined}
              onClick={() => go(i)}
              className="deck-focus group flex min-w-0 flex-1 items-center justify-center rounded-md desk:h-[max(44px,calc(var(--u)*2.4))] desk:w-[max(24px,calc(var(--u)*1.7))] desk:flex-none"
            >
              <span
                className={`block h-2 rounded-full transition-all desk:h-[max(8px,calc(var(--u)*0.5))] ${
                  i === index
                    ? "w-5 bg-dourado desk:w-[max(20px,calc(var(--u)*1.4))]"
                    : "w-2 bg-creme/55 group-hover:bg-creme desk:w-[max(8px,calc(var(--u)*0.5))]"
                }`}
              />
            </button>
          ))}
        </nav>

        <div className="flex h-12 items-center justify-center gap-2 px-16 desk:h-auto desk:justify-end desk:gap-3 desk:px-0">
          <p className="t-chrome truncate text-creme/80 desk:hidden">{FOOTER}</p>
          <p className="t-chrome shrink-0 font-semibold text-creme" data-testid="slide-counter">
            {pad(index + 1)} / {pad(total)}
          </p>
          {fullscreenAvailable ? (
            <button
              type="button"
              aria-label={isFullscreen ? "Sair da tela cheia" : "Entrar em tela cheia"}
              aria-pressed={isFullscreen}
              onClick={toggleFullscreen}
              className="deck-focus flex size-11 shrink-0 items-center justify-center rounded-full border border-creme/30 bg-cacau/80 text-creme transition-colors hover:border-dourado hover:text-ambar desk:size-[max(44px,calc(var(--u)*2.4))]"
            >
              {isFullscreen ? (
                <Minimize aria-hidden="true" className="size-5 desk:size-[calc(var(--u)*1.1)]" />
              ) : (
                <Maximize aria-hidden="true" className="size-5 desk:size-[calc(var(--u)*1.1)]" />
              )}
            </button>
          ) : null}
        </div>
      </footer>
    </main>
  );
}
