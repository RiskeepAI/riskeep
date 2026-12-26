'use client'

import Link from 'next/link'
import { ButtonHTMLAttributes, forwardRef } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
}

/* Los colores salen de las variables --btn*, que cambian en las zonas .luz */
const VARIANTS = {
  primary:   'bg-[var(--btn-bg)] text-[var(--btn-fg)] hover:bg-[var(--btn-hover)]',
  secondary: 'text-[var(--btn2-fg)] border border-[var(--btn2-line)] hover:bg-[var(--btn2-hover)]',
  ghost:     'text-[var(--btn2-fg)] hover:bg-[var(--btn2-hover)]',
  danger:    'bg-red-600 text-white hover:bg-red-700',
}
const SIZES = {
  sm: 'text-[15px] px-4 min-h-10 gap-1.5',
  md: 'text-base px-5 min-h-11 gap-2',
  lg: 'text-[17px] px-7 min-h-[52px] gap-2',
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', loading, children, className = '', disabled, ...props }, ref) => (
    <button
      ref={ref}
      className={`inline-flex items-center justify-center font-semibold rounded-[10px] transition-colors duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <svg className="animate-spin -ml-1 w-4 h-4" fill="none" viewBox="0 0 24 24" aria-hidden>
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      )}
      {children}
    </button>
  )
)
Button.displayName = 'Button'
export default Button

/* Un enlace con aspecto de botón */
export function ButtonLink({ href, variant = 'primary', children }: { href: string; variant?: keyof typeof VARIANTS; children: React.ReactNode }) {
  return <Link href={href} className={`inline-flex items-center justify-center rounded-[10px] font-semibold transition-colors duration-150 ${VARIANTS[variant]} ${SIZES.md}`}>{children}</Link>
}
