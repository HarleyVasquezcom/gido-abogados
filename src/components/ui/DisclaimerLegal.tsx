import React from 'react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export interface DisclaimerLegalProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode
}

export const DisclaimerLegal: React.FC<DisclaimerLegalProps> = ({
  children = 'Este contenido es informativo y no constituye asesoría jurídica.',
  className,
  ...props
}) => {
  return (
    <div
      className={twMerge(
        clsx(
          'font-legal italic text-sm text-text-muted border-l-2 border-silver-dark pl-4',
          className
        )
      )}
      {...props}
    >
      {children}
    </div>
  )
}
