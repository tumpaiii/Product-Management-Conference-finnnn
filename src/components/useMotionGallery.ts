import { useEffect, useRef } from 'react';

export function useMotionGallery(velocity: number, isDialogOpen = false) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const state = {
      speed: velocity,
      direction: 1,
      paused: false,
      visible: false,
      lastUser: 0,
      position: 0,
      started: false,
    };

    let rafId = 0;
    let lastMotion = performance.now();
    let lastScrollY = window.scrollY;
    let scrollBoost = 0;

    const drift = (now: number) => {
      rafId = 0;
      const dt = Math.min((now - lastMotion) / 1000, 0.05);
      lastMotion = now;
      scrollBoost *= 0.96;

      if (!document.hidden && !isDialogOpen) {
        const max = el.scrollWidth - el.clientWidth;
        if (!state.visible || state.paused || max < 2 || now - state.lastUser < 1800) {
          state.position = el.scrollLeft;
        } else {
          if (el.scrollLeft >= max - 1) state.direction = -1;
          if (el.scrollLeft <= 1) state.direction = 1;
          state.position = Math.max(
            0,
            Math.min(max, state.position + state.direction * state.speed * (1 + scrollBoost * 0.35) * dt)
          );
          el.scrollLeft = state.position;
        }
      }

      if (!document.hidden && state.visible) {
        rafId = requestAnimationFrame(drift);
      }
    };

    const resume = () => {
      if (!document.hidden && !rafId && state.visible) {
        lastMotion = performance.now();
        rafId = requestAnimationFrame(drift);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          state.visible = entry.isIntersecting;
          if (state.visible && !state.started) {
            el.scrollLeft = 0;
            state.position = 0;
            state.direction = 1;
            state.lastUser = performance.now();
            state.started = true;
          }
          if (state.visible) {
            resume();
          }
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(el);

    const onEnter = () => {
      state.paused = true;
    };
    const onLeave = () => {
      state.paused = false;
    };
    const onFocusIn = () => {
      state.paused = true;
    };
    const onFocusOut = (e: FocusEvent) => {
      if (!el.contains(e.relatedTarget as Node)) {
        state.paused = false;
      }
    };
    const onUserInteract = () => {
      state.lastUser = performance.now();
    };
    const onScroll = () => {
      scrollBoost = Math.min(1.2, Math.abs(window.scrollY - lastScrollY) / 100);
      lastScrollY = window.scrollY;
    };
    const onVisChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      } else {
        resume();
      }
    };

    el.addEventListener('pointerenter', onEnter);
    el.addEventListener('pointerleave', onLeave);
    el.addEventListener('focusin', onFocusIn);
    el.addEventListener('focusout', onFocusOut);
    ['pointerdown', 'touchstart', 'wheel', 'keydown'].forEach((evt) =>
      el.addEventListener(evt, onUserInteract, { passive: true })
    );
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisChange);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      el.removeEventListener('pointerenter', onEnter);
      el.removeEventListener('pointerleave', onLeave);
      el.removeEventListener('focusin', onFocusIn);
      el.removeEventListener('focusout', onFocusOut);
      ['pointerdown', 'touchstart', 'wheel', 'keydown'].forEach((evt) =>
        el.removeEventListener(evt, onUserInteract)
      );
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisChange);
    };
  }, [velocity, isDialogOpen]);

  return ref;
}
