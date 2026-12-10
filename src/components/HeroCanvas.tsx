import { useEffect, useRef } from 'react';
import type { BarberSceneHandle } from '../three/barberScene';

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function supportsWebGL(): boolean {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

/** Mounts the three.js hero scene; loads three.js lazily so first paint stays fast. */
export function HeroCanvas({ sectionRef }: { sectionRef: React.RefObject<HTMLElement | null> }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const section = sectionRef.current;
    if (!host || !section || !supportsWebGL()) return;

    let handle: BarberSceneHandle | null = null;
    let cancelled = false;
    const cleanups: (() => void)[] = [];

    import('../three/barberScene').then(({ createBarberScene }) => {
      if (cancelled) return;
      handle = createBarberScene(host, { reducedMotion: prefersReducedMotion() });
      host.dataset.ready = 'true';

      const onPointer = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return;
        handle?.setPointer((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
      };
      const onScroll = () => {
        const rect = section.getBoundingClientRect();
        handle?.setScroll(-rect.top / Math.max(1, rect.height));
      };
      const ro = new ResizeObserver(() => handle?.resize());
      ro.observe(host);
      const io = new IntersectionObserver(([entry]) => handle?.setActive(entry.isIntersecting && !document.hidden));
      io.observe(host);
      const onVisibility = () => handle?.setActive(!document.hidden);

      window.addEventListener('pointermove', onPointer, { passive: true });
      window.addEventListener('scroll', onScroll, { passive: true });
      document.addEventListener('visibilitychange', onVisibility);
      onScroll();

      cleanups.push(() => {
        window.removeEventListener('pointermove', onPointer);
        window.removeEventListener('scroll', onScroll);
        document.removeEventListener('visibilitychange', onVisibility);
        ro.disconnect();
        io.disconnect();
      });
    });

    return () => {
      cancelled = true;
      cleanups.forEach((fn) => fn());
      handle?.dispose();
    };
  }, [sectionRef]);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="absolute inset-0 opacity-0 transition-opacity duration-1000 data-[ready=true]:opacity-100"
    />
  );
}
