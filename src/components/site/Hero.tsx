import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { business, contacts, images } from "@/lib/site-data";
import { trackEvent } from "@/lib/analytics";
import heroVideo from "@/assets/hero-staircase-720.mp4";

export function Hero() {
  const [offset, setOffset] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  // Video only on larger screens with no data-saver: phones get the static poster
  // image, which is what Google measures for LCP on mobile.
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const wide = window.matchMedia("(min-width: 768px)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setShowVideo(wide && !reduced && !conn?.saveData);
  }, []);

  useEffect(() => {
    const onScroll = () => setOffset(Math.min(window.scrollY, 900) * 0.18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = true;
    const attempt = el.play();
    if (attempt && typeof attempt.catch === "function") attempt.catch(() => {});
  }, [showVideo]);

  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden bg-ink">
      <div className="absolute inset-0" style={{ transform: `translate3d(0, ${offset}px, 0)` }}>
        <img
          src={images.hero}
          alt="Custom staircase remodel by Element Home Remodeling in Central Florida"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-[112%] w-full object-cover"
        />
        {showVideo && (
          <video
            ref={videoRef}
            src={heroVideo}
            poster={images.hero}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            aria-label="Cinematic footage of a custom floating staircase with white oak treads, black steel structure and glass railing"
            className="relative h-[112%] w-full object-cover"
          />
        )}
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/75 via-ink/35 to-ink/85" />

      <div className="relative mx-auto flex min-h-[100svh] max-w-[1600px] flex-col justify-end px-6 pt-28 pb-24 sm:px-10 sm:pt-32 sm:pb-28">
        <p className="eyebrow-light">Serving {business.cities.join(", ")}, FL</p>
        <h1 className="display mt-6 max-w-4xl text-ink-foreground">
          Oak Wood Staircases
          <br />
          &amp; Home Remodeling in Central Florida
        </h1>
        <p className="mt-6 max-w-3xl font-serif text-xl text-ink-foreground sm:text-2xl">
          Done Right.
        </p>
        <p className="mt-8 max-w-xl text-base leading-relaxed text-ink-muted">
          From custom oak staircases to kitchens, bathrooms and full home remodeling — organized job
          sites and quality materials. Free, no-pressure estimates.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link to="/stairs" className="btn-base btn-outline-light">
            See Our Stair Work
          </Link>
          <Link
            to="/contact"
            onClick={() => trackEvent("estimate_click")}
            className="btn-base btn-solid"
          >
            Get a Free Estimate
          </Link>
          <a
            href={`tel:${contacts[0]!.tel}`}
            onClick={() => trackEvent("phone_click")}
            className="btn-base btn-outline-light"
          >
            Call {contacts[0]!.phone}
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 sm:flex">
        <span className="text-[9px] tracking-[0.3em] text-ink-muted uppercase">Scroll</span>
        <span className="h-14 w-px overflow-hidden bg-ink-muted/30">
          <span className="block h-6 w-px animate-[scrollLine_2.4s_ease-in-out_infinite] bg-bronze" />
        </span>
      </div>

      <style>{`@keyframes scrollLine{0%{transform:translateY(-100%)}100%{transform:translateY(240%)}}`}</style>
    </section>
  );
}
