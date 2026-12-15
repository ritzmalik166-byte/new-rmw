"use client";

import { useGSAP } from "@gsap/react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { HmArrow, HmStamp, HmTitle, useHomeReveal } from "@/components/homepage/shared";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { useMotion } from "@/components/providers/MotionProvider";
import { gsap, registerGsap } from "@/lib/gsap";
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_HERO,
  PORTFOLIO_HIGHLIGHT_STORAGE_KEY,
  PORTFOLIO_HIGHLIGHT_VALUES,
} from "@/lib/portfolio";

registerGsap();

export function PortfolioHero() {
  const rootRef = useRef<HTMLElement>(null);
  const { ready, reduced } = useMotion();
  useHomeReveal(rootRef, "top 90%");

  useEffect(() => {
    const queryValue = new URLSearchParams(window.location.search).get("highlight");
    let storedValue: string | null = null;
    if (!queryValue) {
      try {
        storedValue = window.sessionStorage.getItem(PORTFOLIO_HIGHLIGHT_STORAGE_KEY);
      } catch {}
    }

    const value = queryValue ?? storedValue;
    if (!value || !PORTFOLIO_HIGHLIGHT_VALUES.has(value)) return;

    let attempts = 0;
    let timer: number | undefined;
    const highlight = () => {
      const targets = rootRef.current?.querySelectorAll(`[data-portfolio-highlight="${value}"]`);
      if (!targets?.length && attempts < 10) {
        attempts += 1;
        timer = window.setTimeout(highlight, 100);
        return;
      }
      if (!targets?.length) return;
      targets.forEach((target) => {
        target.classList.remove("is-pulsing");
        void (target as HTMLElement).offsetWidth;
        target.classList.add("is-pulsing");
      });
      if (storedValue) {
        try {
          window.sessionStorage.removeItem(PORTFOLIO_HIGHLIGHT_STORAGE_KEY);
        } catch {}
      }
      if (queryValue) {
        window.history.replaceState(null, "", window.location.pathname);
      }
    };

    highlight();
    return () => {
      if (timer) window.clearTimeout(timer);
    };
  }, []);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root || !ready || reduced) return;

      const back = root.querySelector(".pf-hero-photo.is-back");
      const front = root.querySelector(".pf-hero-photo.is-front");

      gsap.fromTo(
        [back, front],
        { y: 90, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 1.1, ease: "expo.out", stagger: 0.14, delay: 0.2 },
      );

      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: 0.6 },
        })
        .to(back, { xPercent: -14, yPercent: -10, rotation: -12 }, 0)
        .to(front, { xPercent: 12, yPercent: 14, rotation: 10 }, 0);
    },
    { scope: rootRef, dependencies: [ready, reduced] },
  );

  return (
    <section ref={rootRef} className="hm pf-hero" aria-labelledby="pf-hero-title">
      <div className="hm-wrap pf-hero-inner">
        <div className="pf-hero-copy">
          <nav data-hm-fade className="sd-crumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <TransitionLink href="/">Home</TransitionLink>
              </li>
              <li aria-current="page">Portfolio</li>
            </ol>
          </nav>

          <p data-hm-fade className="hm-kicker">
            <span className="hm-pill">Safarnama</span>
            <span>Creative portfolio &amp; case studies</span>
          </p>

          <HmTitle
            as="h1"
            id="pf-hero-title"
            lines={[{ text: "Our work speaks" }, { text: "for itself.", accent: true }]}
          />

          <p data-hm-fade className="hm-lede">
            Explore the creative portfolio of Ritz Media World, from brand identities, packaging, and print
            advertising to websites, 3D renders, and influencer campaigns, created for brands across India.
          </p>

          <div data-hm-fade className="hm-actions">
            <a href="#explore" className="hm-btn">
              Explore the work
            </a>
            <a href="/contact.html" target="_blank" rel="noopener noreferrer" className="hm-link">
              Start your project
              <HmArrow />
            </a>
          </div>

          <ul data-hm-fade className="pf-hero-chips" aria-label="Portfolio categories">
            {PORTFOLIO_CATEGORIES.map((category) => (
              <li key={category.id}>
                <TransitionLink
                  href={category.href}
                  data-portfolio-highlight={
                    category.id === "creative-design"
                      ? "creative-design"
                      : ["brand-identity", "brand-films"].includes(category.id)
                      ? "creative-trio"
                      : category.id
                  }
                >
                  {category.title}
                </TransitionLink>
              </li>
            ))}
            <li className="pf-hero-video-link">
              <TransitionLink
                href="/portfolio/radio-advertising"
                data-portfolio-highlight="radio-ads"
              >
                Radio Ads
              </TransitionLink>
            </li>
            <li className="pf-hero-video-link">
              <TransitionLink
                href="/portfolio/celebrity-endorsements"
                data-portfolio-highlight="celebrity-spotlight"
              >
                Celebrity Spotlight
              </TransitionLink>
            </li>
          </ul>
        </div>

        <div className="pf-hero-stage">
          <figure className="pf-hero-photo is-back">
            <Image
              src={PORTFOLIO_HERO.back.src}
              alt={PORTFOLIO_HERO.back.alt}
              fill
              priority
              sizes="(max-width: 980px) 70vw, 440px"
            />
          </figure>
          <figure className="pf-hero-photo is-front">
            <Image
              src={PORTFOLIO_HERO.front.src}
              alt={PORTFOLIO_HERO.front.alt}
              fill
              priority
              sizes="(max-width: 980px) 70vw, 440px"
            />
            <figcaption>
              <span>Case file</span> Ashtech Presidential Towers
            </figcaption>
          </figure>
          <HmStamp
            id="pf-hero-stamp"
            top="RITZ MEDIA WORLD"
            bottom="SINCE 2008 · NOIDA"
            word="Delivered"
            className="pf-hero-stamp"
          />
        </div>
      </div>
    </section>
  );
}
