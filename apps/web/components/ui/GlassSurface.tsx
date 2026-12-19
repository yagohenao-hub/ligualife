import React from 'react'

export type GlassVariant = 'regular' | 'tint-ok' | 'tint-err' | 'scrim'

export interface GlassSurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: GlassVariant
  as?: 'div' | 'header' | 'nav' | 'aside'
}

const glassMap: Record<GlassVariant, string> = {
  regular: 'll-glass',
  'tint-ok': 'll-glass ll-glass--ok',
  'tint-err': 'll-glass ll-glass--err',
  scrim: 'll-glass ll-glass--scrim',
}

export function GlassSurface({
  variant = 'regular',
  as: Tag = 'div',
  className = '',
  children,
  ...rest
}: GlassSurfaceProps) {
  return (
    <Tag className={`${glassMap[variant]} ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  )
}
