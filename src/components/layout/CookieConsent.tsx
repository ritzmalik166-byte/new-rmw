"use client";

import { useEffect, useRef, useState } from "react";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { cn } from "@/lib/cn";
import {
  CONSENT_OPEN_EVENT,
  type CookieConsent as Choice,
  readCookieConsent,
  saveCookieConsent,
} from "@/lib/consent";

const SHOW_AFTER_MS = 1200;
const CLOSE_UNMOUNT_MS = 850;

export function CookieConsent() {
  const [rendered, setRendered] = useState(false);
  const [open, setOpen] = useState(false);
  const rafRef = useRef(0);
  const hideRef = useRef(0);

  useEffect(() => {
    const show = () => {
      window.clearTimeout(hideRef.current);
      setRendered(true);
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = window.requestAnimationFrame(() => setOpen(true));
    };

    const timer = readCookieConsent() ? 0 : window.setTimeout(show, SHOW_AFTER_MS);
    window.addEventListener(CONSENT_OPEN_EVENT, show);
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(hideRef.current);
      window.cancelAnimationFrame(rafRef.current);
      window.removeEventListener(CONSENT_OPEN_EVENT, show);
    };
  }, []);

  const choose = (choice: Choice) => {
    saveCookieConsent(choice);
    setOpen(false);
    window.clearTimeout(hideRef.current);
    hideRef.current = window.setTimeout(() => setRendered(false), CLOSE_UNMOUNT_MS);
  };

  if (!rendered) return null;

  return (
    <section
      className={cn("cc theme-keep", open && "is-open")}
      role="dialog"
      aria-modal="false"
      aria-label="Cookie and privacy preferences"
      aria-describedby="cc-copy"
      inert={!open}
    >
      <span className="cc-rule" aria-hidden />
      <div className="cc-inner">
        <span className="cc-sign" aria-hidden>
          <span className="cc-sign-shield">Toll</span>
          <svg className="cc-sign-cookie" viewBox="0 0 48 48">
            <path d="M24 4a20 20 0 1 0 20 20 7 7 0 0 1-8-7 7 7 0 0 1-7-8 5 5 0 0 1-5-5Z" />
            <circle cx="16" cy="20" r="3" />
            <circle cx="27" cy="31" r="3" />
            <circle cx="15" cy="32" r="2" />
            <circle cx="34" cy="24" r="1.6" />
          </svg>
        </span>

        <div className="cc-text">
          <p className="cc-kicker">
            <span className="cc-pill">Checkpoint</span>
            <span className="cc-hindi" lang="hi">
              ज़रा रुकिए
            </span>
          </p>
          <p id="cc-copy" className="cc-copy">
            We use essential cookies and local storage to keep this site running and remember your
            preferences. With your permission, embedded services like Google Maps and YouTube may set
            their own cookies. By choosing &ldquo;Accept all&rdquo; you agree to our{" "}
            <TransitionLink href="/privacy-policy" className="cc-link">
              Privacy Policy
            </TransitionLink>{" "}
            and{" "}
            <TransitionLink href="/cookies-policy" className="cc-link">
              Cookies Policy
            </TransitionLink>
            .
          </p>
        </div>

        <div className="cc-actions">
          <button type="button" className="cc-btn is-accept" onClick={() => choose("all")}>
            Accept all
            <span aria-hidden>→</span>
          </button>
          <button type="button" className="cc-btn is-essential" onClick={() => choose("essential")}>
            Essentials only
          </button>
        </div>
      </div>
    </section>
  );
}
