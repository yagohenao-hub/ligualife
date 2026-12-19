import React from 'react'

export type ButtonVariant = 'primary' | 'cyan' | 'jade' | 'purple' | 'danger' | 'ghost' | 'soft'
export type ButtonSize = 'md' | 'sm' | 'icon'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
}

const variantMap: Record<ButtonVariant, string> = {
  primary: '',
  cyan: 'll-btn--cyan',
  jade: 'll-btn--jade',
  purple: 'll-btn--purple',
  danger: 'll-btn--danger',
  ghost: 'll-btn--ghost',
  soft: 'll-btn--soft',
}

const sizeMap: Record<ButtonSize, string> = {
  md: '',
  sm: 'll-btn--sm',
  icon: 'll-btn--icon',
}

export function getButtonClassName(
  variant: ButtonVariant = 'primary',
  size: ButtonSize = 'md',
  fullWidth = false,
  className = ''
) {
  return ['ll-btn', variantMap[variant], sizeMap[size], fullWidth ? 'll-btn--block' : '', className]
    .filter(Boolean)
    .join(' ')
}

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  type = 'button',
  className = '',
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={getButtonClassName(variant, size, fullWidth, className)}
      {...rest}
    >
      {children}
    </button>
  )
}
