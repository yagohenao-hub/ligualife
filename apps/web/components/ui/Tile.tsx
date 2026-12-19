import React from 'react'

export interface TileProps extends React.HTMLAttributes<HTMLDivElement> {
  featured?: boolean
  padding?: 'sm' | 'md' | 'lg'
  as?: 'div' | 'section' | 'article' | 'aside'
}

const padMap = {
  sm: 'var(--s-4)',
  md: '1.35rem',
  lg: 'var(--s-6)',
}

export function Tile({
  featured = false,
  padding = 'md',
  as: Tag = 'div',
  className = '',
  style,
  children,
  ...rest
}: TileProps) {
  return (
    <Tag
      className={`ll-tile ${featured ? 'll-tile--featured' : ''} ${className}`.trim()}
      style={{ padding: padMap[padding], ...style }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
