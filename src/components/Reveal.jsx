import { useEffect, useRef, useState } from 'react';

// One IntersectionObserver shared by every Reveal on the page (instead of one per element).
const callbacks = new WeakMap();
let sharedObserver = null;

function observe(el, onVisible) {
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const cb = callbacks.get(entry.target);
          sharedObserver.unobserve(entry.target);
          callbacks.delete(entry.target);
          cb?.();
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
  }
  callbacks.set(el, onVisible);
  sharedObserver.observe(el);
  return () => {
    callbacks.delete(el);
    sharedObserver?.unobserve(el);
  };
}

// Scroll-triggered entrance animation. effect: up | fade | left | right | zoom
export default function Reveal({ as: Tag = 'div', effect = 'up', delay = 0, className = '', style, children, ...rest }) {
  const ref = useRef(null);
  // Without IntersectionObserver (very old browsers) everything is shown straight away
  const [visible, setVisible] = useState(() => typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return undefined;
    return observe(el, () => setVisible(true));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- observe once, on mount
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal reveal--${effect} ${visible ? 'is-visible' : ''} ${className}`.trim()}
      style={{ transitionDelay: delay ? `${delay}ms` : undefined, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
