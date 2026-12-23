"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { HmArrow, HmTitle, useHomeReveal } from "@/components/homepage/shared";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { useMotion } from "@/components/providers/MotionProvider";
import { cn } from "@/lib/cn";
import { PORTFOLIO_HIGHLIGHT_STORAGE_KEY } from "@/lib/portfolio";
import { getServiceCreatives } from "@/lib/service-creatives";
import { SERVICE_ICONS } from "@/lib/service-icons";
import type { getServiceLayout } from "@/lib/service-layout";
import type { ServiceDetail } from "@/lib/services-data";

const PROCESS_LABELS = ["Inspect", "Plan the route", "Drive in sprints", "Service stop"];
const WALL_TILTS = [-2.5, 1.8, -1.2, 2.4];

const PORTFOLIO_HIGHLIGHT_BY_SERVICE: Record<string, string> = {
  "print-advertising": "creative-design",
  // "news-paper": "creative-design",
  "radio-advertising": "radio-ads",
  "celebrity-endorsements": "celebrity-spotlight",
  "creative-services": "creative-trio",
  "web-designing-and-development": "website-design",
  "3d-rendering": "walk-through-videos",
  "influencer-marketing-agency-in-india": "influencer-marketing",
};

const pad = (value: number) => String(value).padStart(2, "0");

export type ServiceLowerData = Pick<ServiceDetail, "slug" | "name" | "process" | "stats">;
export type ServiceLowerRelated = Pick<ServiceDetail, "slug" | "name">;
export type ServiceLowerLayout = Pick<
  ReturnType<typeof getServiceLayout>,
  | "wallKicker"
  | "wallTitle"
  | "wallHiddenHeading"
  | "wallLede"
  | "processTitle"
  | "intentKicker"
  | "intentTitle"
  | "intentPoints"
  | "intentTape"
  | "proofTitle"
  | "proofHiddenHeading"
  | "proofDisclaimer"
  | "hideProof"
>;

type ServiceLowerSectionsProps = {
  service: ServiceLowerData;
  layout: ServiceLowerLayout;
  relatedServices: ServiceLowerRelated[];
};

export function ServiceLowerSections({ service, layout, relatedServices }: ServiceLowerSectionsProps) {
  return (
    <>
      <ServiceCreatives
        slug={service.slug}
        wallKicker={layout.wallKicker}
        wallTitle={layout.wallTitle}
        wallHiddenHeading={layout.wallHiddenHeading}
        wallLede={layout.wallLede}
      />
      <ServiceProcess process={service.process} processTitle={layout.processTitle} />
      <ServiceWhy
        slug={service.slug}
        kicker={layout.intentKicker}
        title={layout.intentTitle}
        points={layout.intentPoints}
        tape={layout.intentTape}
      />
      {layout.hideProof ? null : (
        <ServiceProof
          stats={service.stats}
          proofTitle={layout.proofTitle}
          proofHiddenHeading={layout.proofHiddenHeading}
          proofDisclaimer={layout.proofDisclaimer}
          relatedServices={relatedServices}
        />
      )}
    </>
  );
}

function ServiceCreatives({
  slug,
  wallKicker,
  wallTitle,
  wallHiddenHeading,
  wallLede,
}: {
  slug: string;
  wallKicker: string;
  wallTitle: string;
  wallHiddenHeading?: string;
  wallLede: string;
}) {
  const rootRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLUListElement>(null);
  const [slide, setSlide] = useState({ index: 0, atStart: true, atEnd: false });
  const { reduced } = useMotion();
  useHomeReveal(rootRef);
  const { wall } = getServiceCreatives(slug);
  const portfolioHref =
    slug === "digital-marketing" ? "/case-study#download-outlooks" : "/portfolio";
  const portfolioHighlight = PORTFOLIO_HIGHLIGHT_BY_SERVICE[slug];

  const syncSlide = useCallback(() => {
    const grid = gridRef.current;
    const cards = grid?.children;
    if (!grid || !cards || cards.length < 2) return;
    const step = (cards[1] as HTMLElement).offsetLeft - (cards[0] as HTMLElement).offsetLeft;
    const maxScroll = grid.scrollWidth - grid.clientWidth;
    const atStart = grid.scrollLeft <= 2;
    const atEnd = grid.scrollLeft >= maxScroll - 2;
    const pad = parseFloat(getComputedStyle(grid).paddingLeft);
    // The last few cards share the end stop; keep whichever of them the arrows picked.
    const firstAtEnd = Array.from(cards).findIndex((card) => (card as HTMLElement).offsetLeft - pad >= maxScroll - 2);
    setSlide((prev) => {
      const index = atEnd
        ? Math.max(prev.index, firstAtEnd < 0 ? cards.length - 1 : firstAtEnd)
        : Math.min(cards.length - 1, Math.round(grid.scrollLeft / step));
      return prev.index === index && prev.atStart === atStart && prev.atEnd === atEnd
        ? prev
        : { index, atStart, atEnd };
    });
  }, []);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    syncSlide();
    grid.addEventListener("scroll", syncSlide, { passive: true });
    window.addEventListener("resize", syncSlide);
    return () => {
      grid.removeEventListener("scroll", syncSlide);
      window.removeEventListener("resize", syncSlide);
    };
  }, [syncSlide]);

  /* Move one card at a time. Near the end several cards share the same scroll
     stop, so there the arrows only advance the counter instead of scrolling. */
  const step = (dir: 1 | -1) => {
    const grid = gridRef.current;
    if (!grid) return;
    const cards = grid.children;
    const index = Math.min(cards.length - 1, Math.max(0, slide.index + dir));
    const card = cards[index] as HTMLElement | undefined;
    if (!card || index === slide.index) return;
    const maxScroll = grid.scrollWidth - grid.clientWidth;
    const target = Math.min(maxScroll, card.offsetLeft - parseFloat(getComputedStyle(grid).paddingLeft));
    setSlide((prev) => ({ ...prev, index }));
    if (Math.abs(target - grid.scrollLeft) > 2) {
      grid.scrollTo({ left: target, behavior: reduced ? "auto" : "smooth" });
    }
  };

  return (
    <section ref={rootRef} id="creatives" className="hm sd-wall" aria-labelledby="sd-wall-title">
      <div className="hm-wrap">
        <header className="sd-head is-row">
          <div>
            <p data-hm-fade className="hm-kicker">
              <span className="hm-pill">KM 03</span>
              <span>{wallKicker}</span>
            </p>
            <HmTitle id="sd-wall-title" lines={[{ text: wallTitle }]} />
            {wallHiddenHeading ? <h3 className="sr-only">{wallHiddenHeading}</h3> : null}
            <p data-hm-fade className="hm-lede">
              {wallLede}
            </p>
          </div>
          {slug !== "ai-services" && (
            <TransitionLink
              data-hm-fade
              href={portfolioHref}
              className="hm-link"
              onClick={() => {
                if (!portfolioHighlight) return;
                try {
                  window.sessionStorage.setItem(PORTFOLIO_HIGHLIGHT_STORAGE_KEY, portfolioHighlight);
                } catch {}
              }}
            >
              Explore our work
            </TransitionLink>
          )}
        </header>

        <div className="hm-work-nav sd-wall-nav">
          <button
            type="button"
            className="hm-work-arrow"
            aria-label="Previous creative"
            disabled={slide.index === 0}
            onClick={() => step(-1)}
          >
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <p className="hm-work-count" aria-live="polite">
            <b>{pad(slide.index + 1)}</b>
            <span aria-hidden> / </span>
            <span className="sr-only"> of </span>
            {pad(wall.length)}
          </p>
          <button
            type="button"
            className="hm-work-arrow"
            aria-label="Next creative"
            disabled={slide.index >= wall.length - 1}
            onClick={() => step(1)}
          >
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <div className="sd-wall-line">
          <span className="sd-wall-rope" aria-hidden />
          <ul ref={gridRef} className="sd-wall-grid">
            {wall.map((item, index) => (
              <li
                data-hm-fade
                key={item.src}
                className="sd-pin"
                style={{ "--tilt": `${WALL_TILTS[index % WALL_TILTS.length]}deg` } as CSSProperties}
              >
                <span className="sd-pin-peg" aria-hidden />
                <figure className="sd-pin-card">
                  <div
                    className={cn("sd-pin-media", item.fit && "is-contain")}
                    style={item.ratio ? { aspectRatio: item.ratio } : undefined}
                  >
                    {item.video ? (
                      <video
                        src={item.video}
                        poster={item.src}
                        aria-label={item.alt}
                        autoPlay={!reduced}
                        muted
                        loop
                        playsInline
                        preload="metadata"
                      />
                    ) : (
                      <Image src={item.src} alt={item.alt} fill sizes="(max-width: 980px) 70vw, 280px" />
                    )}
                  </div>
                  <figcaption>
                    <span className="sd-pin-meta">
                      <span>No. {pad(index + 1)}</span>
                      <span>{item.medium}</span>
                    </span>
                    {item.caption}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function ServiceProcess({
  process,
  processTitle,
}: {
  process: ServiceDetail["process"];
  processTitle: string;
}) {
  const rootRef = useRef<HTMLElement>(null);
  useHomeReveal(rootRef);

  return (
    <section ref={rootRef} id="roadmap" className="hm sd-process" aria-labelledby="sd-process-title">
      <div className="hm-wrap">
        <header className="sd-head">
          <p data-hm-fade className="hm-kicker">
            <span className="hm-pill">KM 04</span>
            <span>{processTitle === "Our AI-Powered Approach" ? "The AI services process" : "The Ritz Media World process"}</span>
          </p>
          <HmTitle id="sd-process-title" lines={[{ text: processTitle }]} />
        </header>

        <ol className="sd-stops">
          {process.slice(0, 4).map((step, index) => (
            <li data-hm-fade key={step.step} className="sd-stop">
              <span className="sd-stone" aria-hidden>
                <span className="sd-stone-km">{step.km}</span>
                <span className="sd-stone-no">{pad(index + 1)}</span>
              </span>
              <p className="sd-stop-label">{PROCESS_LABELS[index]}</p>
              <h3>{step.title}</h3>
              <p className="sd-stop-copy">{step.copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function ServiceWhy({
  slug,
  kicker,
  title,
  points,
  tape,
}: {
  slug: string;
  kicker: string;
  title: { lead: string; accent: string };
  points: { title: string; copy: string }[];
  tape: [string, string];
}) {
  const rootRef = useRef<HTMLElement>(null);
  useHomeReveal(rootRef);
  const tapeItems = [...tape, ...tape, ...tape];

  return (
    <section ref={rootRef} id="why-rmw" className="hm sd-why" data-service={slug} aria-labelledby="sd-why-title">
      <div className="hm-wrap sd-why-inner">
        <header>
          <p data-hm-fade className="hm-kicker is-light">
            <span className="hm-pill">KM 05</span>
            <span>{kicker}</span>
          </p>
          <HmTitle
            id="sd-why-title"
           
            lines={[{ text: title.lead }, { text: title.accent, accent: true }]}
          />
        </header>

        <ol className="sd-why-points">
          {points.map((point, index) => (
            <li data-hm-fade key={point.title} className="sd-why-point">
              <span className="sd-why-no" aria-hidden>
                {pad(index + 1)}
              </span>
              <h3>{point.title}</h3>
              <p>{point.copy}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="sd-tape" aria-hidden>
        {[0, 1].map((copy) => (
          <p key={copy} className="sd-tape-track">
            {tapeItems.map((item, index) => (
              <span key={`${item}-${index}`}>{item}</span>
            ))}
          </p>
        ))}
      </div>
    </section>
  );
}

function ServiceProof({
  stats,
  proofTitle,
  proofHiddenHeading,
  proofDisclaimer,
  relatedServices,
}: {
  stats: ServiceDetail["stats"];
  proofTitle: string;
  proofHiddenHeading?: string;
  proofDisclaimer: string;
  relatedServices: ServiceLowerRelated[];
}) {
  const rootRef = useRef<HTMLElement>(null);
  useHomeReveal(rootRef);

  return (
    <section ref={rootRef} id="stats" className="hm sd-proof" aria-labelledby="sd-proof-title">
      <div className="hm-wrap">
        <header className="sd-head is-row">
          <div>
            <p data-hm-fade className="hm-kicker">
              <span className="hm-pill">KM 06</span>
              <span>Results</span>
            </p>
            <HmTitle id="sd-proof-title" lines={[{ text: proofTitle }]} />
            {proofHiddenHeading ? <h3 className="sr-only">{proofHiddenHeading}</h3> : null}
          </div>
          <a data-hm-fade href="/contact.html" target="_blank" rel="noopener noreferrer" className="hm-btn is-ink">
            Discuss your numbers <span aria-hidden>→</span>
          </a>
        </header>

        <ul className="sd-receipts">
          {stats.map((stat, index) => (
            <li data-hm-fade key={stat.label} className="sd-receipt">
              <p className="sd-receipt-top">
                <span>Receipt {pad(index + 1)}</span>
                <span>{stat.tag ?? "Benchmark"}</span>
              </p>
              <p className="sd-receipt-value">{stat.value}</p>
              <p className="sd-receipt-label">{stat.label}</p>
            </li>
          ))}
        </ul>
        <p data-hm-fade className="sd-disclaimer">
          <span aria-hidden>✳</span> {proofDisclaimer}
        </p>

        <nav data-hm-fade className="sd-exits" aria-label="Related services">
          <p className="sd-exits-label">Next destination</p>
          <ul>
            {relatedServices.map((related) => {
              const icon = SERVICE_ICONS[related.slug];
              return (
                <li key={related.slug}>
                  <TransitionLink href={`/services/${related.slug}`} className="sd-exit">
                    {icon ? <Image src={icon} alt={`${related.name} icon`} width={30} height={30} /> : null}
                    {related.name}
                    <HmArrow />
                  </TransitionLink>
                </li>
              );
            })}
            <li>
              <TransitionLink href="/services" className="sd-exit is-all">
                All services
                <HmArrow />
              </TransitionLink>
            </li>
          </ul>
        </nav>
      </div>
    </section>
  );
}
