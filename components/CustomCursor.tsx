'use client';

import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const pos = useRef({ x: -100, y: -100, tx: -100, ty: -100 });
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<'default' | 'link' | 'label'>('default');
  const [label, setLabel] = useState('');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reduced.matches) return;

    setEnabled(true);

    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      pos.current.tx = e.clientX;
      pos.current.ty = e.clientY;
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const labelEl = target.closest('[data-cursor]') as HTMLElement | null;
      if (labelEl) {
        const text = labelEl.getAttribute('data-cursor') || '';
        setMode('label');
        setLabel(text);
        return;
      }

      const interactiveEl = target.closest('a, button, [role="button"], input, textarea');
      if (interactiveEl) {
        setMode('link');
        setLabel('');
        return;
      }

      setMode('default');
      setLabel('');
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    const tick = () => {
      pos.current.x += (pos.current.tx - pos.current.x) * 0.22;
      pos.current.y += (pos.current.ty - pos.current.y) * 0.22;
      if (cursorRef.current) {
        cursorRef.current.style.left = `${pos.current.x}px`;
        cursorRef.current.style.top = `${pos.current.y}px`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
      cancelAnimationFrame(rafId);
    };
  }, [visible]);

  if (!enabled) return null;

  const sizeClass =
    mode === 'label'
      ? 'w-[78px] h-[78px] bg-[#ff4d1f] text-white'
      : mode === 'link'
      ? 'w-[34px] h-[34px] bg-[#ff4d1f]/90'
      : 'w-[10px] h-[10px] bg-transparent backdrop-grayscale backdrop-invert';

  return (
    <div
      ref={cursorRef}
      className={`cur-circle hidden md:flex items-center justify-center ${sizeClass} ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
      aria-hidden="true"
    >
      {mode === 'label' && (
        <span className="ref-mono text-[11px] font-medium text-white tracking-tight">
          {label}
        </span>
      )}
    </div>
  );
}
