import { useCallback, useEffect, useLayoutEffect, useRef } from 'react';

/* Same condition as the "PROJECTS SHOWCASE" block in style.css */
const PIN_QUERY = '(min-width: 1101px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)';
/* Shorter screens: let the heading scroll away first, so the photos get the room. Pinning starts at the filters. */
const SHORT_QUERY = '(max-height: 899px)';
const SHORT_GAP = 24;   // space kept above the filters

/* Desktop: the section stays on screen while scrolling down moves its track of cards sideways.
   The section gets extra height (--shift) equal to the distance the track has to travel.
   Returns { reset, reveal }: call after the cards change / to bring one card into view. */
export function usePinnedTrack({ sectionRef, trackRef, barRef, enabled }) {
  const st = useRef({ on: false, shift: 0, cur: 0, target: 0, top: 0, pad: 0, items: [], raf: 0 });

  const paint = useCallback(() => {
    const s = st.current, track = trackRef.current;
    if (!track) return;
    track.style.transform = s.on ? `translate3d(${-s.cur}px, 0, 0)` : '';
    // photos drift slightly slower than their cards
    s.items.forEach(({ el, x, w }) => {
      const t = Math.max(-1, Math.min(1, (x + w / 2 - s.cur) / s.view * 2 - 1));
      el.style.setProperty('--px', s.on ? `${(-t * w * .06).toFixed(1)}px` : '0px');
    });
    barRef.current?.style.setProperty('--p', s.shift ? (s.cur / s.shift).toFixed(4) : 1);
  }, [trackRef, barRef]);

  const read = useCallback(() => {
    const s = st.current;
    s.target = Math.max(0, Math.min(s.shift, s.top - s.pad - sectionRef.current.getBoundingClientRect().top));
  }, [sectionRef]);

  const tick = useCallback(function frame() {
    const s = st.current;
    s.raf = 0;
    const gap = s.target - s.cur;
    s.cur = Math.abs(gap) < .4 ? s.target : s.cur + gap * .16;   // glide to the new position
    paint();
    if (s.cur !== s.target) s.raf = requestAnimationFrame(frame);
  }, [paint]);

  const sync = useCallback(() => {
    const s = st.current, section = sectionRef.current, track = trackRef.current;
    if (!section || !track) return;
    s.on = enabled && window.matchMedia(PIN_QUERY).matches;
    const header = document.getElementById('siteHeader')?.offsetHeight || 0;
    const filters = section.querySelector('.filters');
    const lift = s.on && filters && window.matchMedia(SHORT_QUERY).matches ? Math.max(0, filters.offsetTop - SHORT_GAP) : 0;
    s.top = header - lift;   // where the pinned block's top edge rests
    s.items = [...track.children].filter((el) => el.offsetWidth).map((el) => ({ el, x: el.offsetLeft, w: el.offsetWidth }));
    s.view = track.clientWidth;
    const end = Math.max(0, ...s.items.map((i) => i.x + i.w));
    s.shift = s.on ? Math.max(0, Math.round(end - s.view)) : 0;
    section.style.setProperty('--hdr', header + 'px');
    section.style.setProperty('--lift', lift + 'px');
    section.style.setProperty('--shift', s.shift + 'px');
    section.classList.toggle('is-scrolling-x', s.shift > 0);
    s.pad = parseFloat(getComputedStyle(section).paddingTop);   // pinning starts after the section's top space
    read();
    s.cur = s.target;
    paint();
  }, [enabled, sectionRef, trackRef, read, paint]);

  useLayoutEffect(sync, [sync]);
  useEffect(() => {
    if (!enabled) return;
    const s = st.current;
    const onScroll = () => {
      if (!s.on) return;
      read();
      if (!s.raf && s.cur !== s.target) s.raf = requestAnimationFrame(tick);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', sync);
    document.fonts?.ready.then(sync);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', sync);
      cancelAnimationFrame(s.raf);
      s.raf = 0;
    };
  }, [enabled, read, tick, sync]);

  /* Page position of the pinned section, `x` px into its sideways travel */
  const goTo = useCallback((x) => {
    const s = st.current;
    window.scrollTo({ top: sectionRef.current.getBoundingClientRect().top + window.scrollY + s.pad - s.top + x, behavior: 'instant' });
  }, [sectionRef]);

  /* The cards changed (filter): measure again and, if the section was mid-travel, go back to its start */
  const reset = useCallback(() => {
    const s = st.current;
    const pinned = s.on && sectionRef.current.getBoundingClientRect().top + s.pad < s.top;
    if (pinned) goTo(0);
    sync();
  }, [sectionRef, goTo, sync]);

  /* Keyboard focus landed on a card: bring it into view */
  const reveal = useCallback((el) => {
    const s = st.current;
    const seen = el.offsetLeft >= s.cur - 1 && el.offsetLeft + el.offsetWidth <= s.cur + s.view + 1;
    if (s.on && s.shift && !seen) goTo(Math.max(0, Math.min(s.shift, el.offsetLeft - (s.view - el.offsetWidth) / 2)));
  }, [goTo]);

  return { reset, reveal };
}
