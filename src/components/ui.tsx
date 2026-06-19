import * as React from 'react'
import { cn } from '@/lib/utils'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'

export function Button({
  className,
  variant = 'primary',
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant }) {
  return (
    <button
      className={cn(
        'inline-flex min-h-10 items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-zinc-900/20 disabled:pointer-events-none disabled:opacity-50',
        variant === 'primary' && 'bg-zinc-950 text-white hover:bg-zinc-800',
        variant === 'secondary' && 'border border-zinc-200 bg-white text-zinc-900 hover:bg-zinc-50',
        variant === 'ghost' && 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950',
        variant === 'danger' && 'bg-red-600 text-white hover:bg-red-700',
        className,
      )}
      {...props}
    />
  )
}

export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('rounded-lg border border-zinc-200 bg-white p-5 shadow-sm', className)} {...props} />
}

export function Badge({ className, tone = 'neutral', ...props }: React.HTMLAttributes<HTMLSpanElement> & { tone?: 'neutral' | 'success' | 'warning' | 'danger' | 'info' }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-medium',
        tone === 'neutral' && 'bg-zinc-100 text-zinc-700 ring-1 ring-inset ring-zinc-200',
        tone === 'success' && 'bg-emerald-50 text-emerald-600 ring-1 ring-inset ring-emerald-200',
        tone === 'warning' && 'bg-amber-50 text-amber-600 ring-1 ring-inset ring-amber-200',
        tone === 'danger' && 'bg-red-50 text-red-600 ring-1 ring-inset ring-red-200',
        tone === 'info' && 'bg-zinc-100 text-zinc-700 ring-1 ring-inset ring-zinc-200',
        className,
      )}
      {...props}
    />
  )
}