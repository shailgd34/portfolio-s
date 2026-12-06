import React from 'react';

export default function Container({
  children,
  narrow = false,
  className = '',
  style,
  as: Tag = 'div',
}) {
  return (
    <Tag
      className={`pf-container ${narrow ? 'pf-container--narrow' : ''} ${className}`}
      style={style}
    >
      {children}
    </Tag>
  );
}
