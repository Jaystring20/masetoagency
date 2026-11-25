import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import type { PortfolioSlide } from "@/content/portfolio";

const INTERVAL_MS = 4000;

/**
 * Crossfading slideshow for portfolio cards. Auto-advances, pauses on hover,
 * focus or the pause button, and never auto-plays for reduced-motion users.
 * A single slide renders as a plain image with no controls.
 */
export function Slideshow({
  slides,
  label,
  aspect = "aspect-[4/3]",
  eager = true,
}: {
  slides: PortfolioSlide[];
  label: string;
  /** Tailwind aspect-ratio class for the frame. */
  aspect?: string;
  /** Load the first slide eagerly; turn off when the slideshow may be hidden. */
  eager?: boolean;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const many = slides.length > 1;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const playing = many && !paused && !hovered && !reducedMotion;
  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [playing, slides.length]);

  const go = (step: number) => setIndex((i) => (i + step + slides.length) % slides.length);
  const current = slides[index];
  const control =
    "inline-flex size-11 items-center justify-center bg-background/80 text-foreground transition-colors hover:bg-background";

  return (
    <div
      role={many ? "region" : undefined}
      aria-roledescription={many ? "carousel" : undefined}
      aria-label={many ? label : undefined}
      className={`relative ${aspect} overflow-hidden border border-border bg-card`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHovered(false);
      }}
    >
      {slides.map((s, i) => (
        <div
          key={s.name}
          aria-hidden={i !== index}
          className={`absolute inset-0 flex items-center justify-center transition-opacity duration-700 ease-out ${
            i === index ? "opacity-100" : "opacity-0"
          } ${s.kind === "logo" ? "bg-foreground" : ""}`}
        >
          {s.kind === "photo" && s.small ? (
            <>
              {/* Low-resolution photo: shown near its native size over a soft
                  backdrop of itself, instead of being stretched (and blurred) to fill. */}
              <img
                src={s.src}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="photo absolute inset-0 h-full w-full scale-125 object-cover opacity-25 blur-3xl"
              />
              <img
                src={s.src}
                alt={s.name}
                loading={i === 0 && eager ? "eager" : "lazy"}
                decoding="async"
                className="photo relative -mt-10 aspect-square h-[66%] w-auto object-cover object-[50%_20%]"
              />
            </>
          ) : (
            <img
              src={s.src}
              alt={s.name}
              loading={i === 0 && eager ? "eager" : "lazy"}
              decoding="async"
              className={
                s.kind === "logo"
                  ? "h-auto max-h-[42%] w-auto max-w-[42%] object-contain"
                  : "photo h-full w-full object-cover object-[50%_20%]"
              }
            />
          )}
        </div>
      ))}

      {many && (
        <>
          <p
            aria-live={playing ? "off" : "polite"}
            className="absolute bottom-0 left-0 bg-background/80 px-3 py-2 font-mono text-xs uppercase text-foreground"
          >
            {current?.name}
            {current?.role && <span className="text-muted-foreground"> · {current.role}</span>}
            <span className="ml-2 text-muted-foreground">
              {index + 1}/{slides.length}
            </span>
          </p>
          <div className="absolute bottom-0 right-0 flex">
            <button
              type="button"
              className={control}
              onClick={() => go(-1)}
              aria-label="Previous slide"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              className={control}
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            >
              {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
            </button>
            <button type="button" className={control} onClick={() => go(1)} aria-label="Next slide">
              <ChevronRight className="size-4" />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
