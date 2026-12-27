"use client";

import { useEffect, useRef, useState } from "react";

export default function MiniGamesDiscovery() {
  const [visible, setVisible] = useState(false);
  const discoveryRef = useRef(null);

  useEffect(() => {
    const first = document.getElementById("mini-jeux");
    if (!first) return;
    let arrivedFromLink = false;
    let centeringTimers = [];
    let centering = false;
    let lastScrollY = window.scrollY;

    const cancelCentering = () => {
      centeringTimers.forEach((id) => window.clearTimeout(id));
      centeringTimers = [];
      centering = false;
    };

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (arrivedFromLink && !centering && currentScrollY !== lastScrollY) {
        setVisible(currentScrollY < lastScrollY);
      }
      lastScrollY = currentScrollY;
    };
    const navigateToGames = () => {
      arrivedFromLink = true;
      cancelCentering();
      centering = true;
      setVisible(true);
      // The banner can change height after hydration and when it enters view.
      // Recalculate its center once those layout changes have settled.
      [0, 250, 750].forEach((delay) => {
        centeringTimers.push(window.setTimeout(() => {
          const banner = document.getElementById("first-banner") || first;
          const rect = banner.getBoundingClientRect();
          window.scrollTo({
            top: window.scrollY + rect.top + rect.height / 2 - window.innerHeight / 2,
            behavior: "instant",
          });
          if (delay === 750) {
            centering = false;
            lastScrollY = window.scrollY;
          }
        }, delay));
      });
    };
    const navigateToOtherGames = () => {
      const target = document.getElementById("autres-mini-jeux");
      if (!target) return;
      cancelCentering();
      centering = true;
      setVisible(false);
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      // Recenter after the destination and the content above it have laid out.
      [0, 550, 1100].forEach((delay) => {
        centeringTimers.push(window.setTimeout(() => {
          const banner = document.getElementById("second-banner") || target;
          const rect = banner.getBoundingClientRect();
          window.scrollTo({
            top: window.scrollY + rect.top + rect.height / 2 - window.innerHeight / 2,
            behavior: reducedMotion || delay === 1100 ? "instant" : "smooth",
          });
          if (delay === 1100) {
            centering = false;
            lastScrollY = window.scrollY;
          }
        }, delay));
      });
    };
    const handleHashChange = () => {
      if (window.location.hash === "#mini-jeux") navigateToGames();
    };
    const handleMiniGamesClick = (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element && event.target.closest('a[href="/mentions-legales#mini-jeux"]');
      if (link) navigateToGames();
    };
    const handleKeyDown = (event) => {
      if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) cancelCentering();
    };
    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);
    document.addEventListener("click", handleMiniGamesClick, true);
    window.addEventListener("smq:discover-other-games", navigateToOtherGames);
    window.addEventListener("wheel", cancelCentering, { passive: true });
    window.addEventListener("touchmove", cancelCentering, { passive: true });
    window.addEventListener("pointerdown", cancelCentering, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      cancelCentering();
      window.removeEventListener("hashchange", handleHashChange);
      document.removeEventListener("click", handleMiniGamesClick, true);
      window.removeEventListener("smq:discover-other-games", navigateToOtherGames);
      window.removeEventListener("wheel", cancelCentering);
      window.removeEventListener("touchmove", cancelCentering);
      window.removeEventListener("pointerdown", cancelCentering);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const discovery = discoveryRef.current;
    const backToTop = document.querySelector(".back-to-top:not(.mini-games-discovery)");
    if (!discovery || !backToTop) return;

    const positionNextToBackToTop = () => {
      const styles = window.getComputedStyle(backToTop);
      const right = parseFloat(styles.right) || 0;
      const bottom = parseFloat(styles.bottom) || 0;
      const gap = 16;
      const leftOffset = right + backToTop.offsetWidth + gap;
      const fitsSideBySide = leftOffset + discovery.offsetWidth <= window.innerWidth - gap;
      discovery.style.right = `${fitsSideBySide ? leftOffset : right}px`;
      discovery.style.bottom = `${fitsSideBySide ? bottom : bottom + backToTop.offsetHeight + gap}px`;
    };
    const observer = new ResizeObserver(positionNextToBackToTop);
    observer.observe(backToTop);
    observer.observe(discovery);
    window.addEventListener("resize", positionNextToBackToTop);
    positionNextToBackToTop();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", positionNextToBackToTop);
    };
  }, []);

  return (
    <button ref={discoveryRef} type="button" className={`back-to-top mini-games-discovery${visible ? " is-visible" : ""}`}
      aria-hidden={!visible} tabIndex={visible ? 0 : -1}
      onClick={() => window.dispatchEvent(new Event("smq:discover-other-games"))}>
      <svg className="back-to-top-arrow" viewBox="0 0 16 12" aria-hidden="true">
        <path d="M2 2 8 8 14 2" />
      </svg>
      <span>Découvrir les autres mini-jeux</span>
    </button>
  );
}
