'use client';

import React from 'react';
import Link from 'next/link';

export function MenoaChatIcon({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className="mn-chat-ico"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="11" fill="#2AABEE" />
      <path
        d="M16.95 7.45L6.28 11.57c-.73.29-.72.7-.13.88l2.74.85 6.34-4c.3-.18.57-.08.35.12l-5.14 4.64-.19 2.86c.28 0 .4-.13.56-.28l1.35-1.31 2.8 2.07c.52.28.89.14 1.02-.48l1.84-8.68c.19-.76-.29-1.1-.87-.89z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export default function MenoaButton({
  href = '#',
  label,
  variant = 'primary', // 'primary' (#050505) | 'secondary' (#F7F7F7)
  icon = null,
  external = false,
  onClick,
  className = '',
}) {
  const isInternal = href && href.startsWith('/') && !href.endsWith('.pdf') && !external;

  const content = (
    <>
      {icon && <span className="mn-btn-icon" aria-hidden="true">{icon}</span>}
      <span className="mn-btn-label-wrap">
        <span className="mn-btn-label mn-btn-label--top">{label}</span>
        <span className="mn-btn-label mn-btn-label--bot" aria-hidden="true">{label}</span>
      </span>
    </>
  );

  const classes = `mn-btn mn-btn--${variant} ${className}`;

  if (onClick && (!href || href === '#')) {
    return (
      <button type="button" onClick={onClick} className={classes}>
        {content}
      </button>
    );
  }

  if (isInternal) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={classes}
    >
      {content}
    </a>
  );
}
