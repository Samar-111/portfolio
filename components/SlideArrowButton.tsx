'use client';

import { ArrowRight } from 'lucide-react';

interface SlideArrowButtonProps {
  label: string;
  href?: string;
  onClick?: () => void;
  download?: string;
  target?: string;
  rel?: string;
  variant?: 'accent' | 'dark' | 'ghost' | 'inverted';
  className?: string;
  cursorLabel?: string;
  type?: 'button' | 'submit';
}

export default function SlideArrowButton({
  label,
  href,
  onClick,
  download,
  target,
  rel,
  variant = 'accent',
  className = '',
  cursorLabel,
  type = 'button',
}: SlideArrowButtonProps) {
  const variantClass =
    variant === 'dark'
      ? 'ref-btn-dark'
      : variant === 'ghost'
      ? 'ref-btn-ghost'
      : variant === 'inverted'
      ? 'ref-btn-inv'
      : '';

  const content = (
    <>
      <span>{label}</span>
      <span className="ref-btn-ic" aria-hidden="true">
        <ArrowRight className="ar1" strokeWidth={2} />
        <ArrowRight className="ar2" strokeWidth={2} />
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        download={download}
        target={target}
        rel={rel}
        onClick={onClick}
        data-cursor={cursorLabel}
        className={`ref-btn ${variantClass} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      data-cursor={cursorLabel}
      className={`ref-btn ${variantClass} ${className}`}
    >
      {content}
    </button>
  );
}
