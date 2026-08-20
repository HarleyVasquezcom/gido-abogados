import React from 'react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  hoverable?: boolean
}

export const Card: React.FC<CardProps> = ({
  children,
  hoverable = true,
  className,
  ...props
}) => {
  const baseStyles = 'bg-white border border-silver-medium rounded-card shadow-card p-6'
  const hoverStyles = hoverable
    ? 'hover:shadow-card-hover hover:border-blue-light transition-all duration-300'
    : ''

  return (
    <div
      className={twMerge(clsx(baseStyles, hoverStyles, className))}
      {...props}
    >
      {children}
    </div>
  )
}
