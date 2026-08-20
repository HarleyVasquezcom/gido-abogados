import React from 'react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost'
  children: React.ReactNode
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  className,
  children,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-heading transition-colors focus:outline-none'

  const variantStyles = {
    primary: 'bg-blue-primary text-white hover:bg-blue-dark px-6 py-3 rounded-btn font-semibold',
    secondary: 'border-2 border-blue-primary text-blue-primary hover:bg-blue-pale px-6 py-3 rounded-btn font-medium',
    ghost: 'text-blue-primary hover:underline px-4 py-2 font-medium',
  }

  return (
    <button
      className={twMerge(clsx(baseStyles, variantStyles[variant], className))}
      {...props}
    >
      {children}
    </button>
  )
}
