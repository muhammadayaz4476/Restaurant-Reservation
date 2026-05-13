"use client"

import * as React from 'react'

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'default' | 'outline' | 'ghost'
}

export function Button({ className = '', variant = 'default', ...props }: ButtonProps) {
  const base = 'inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-medium transition-all duration-300 ease-out focus:outline-none focus:ring-2 focus:ring-amber-400/60 disabled:opacity-50 disabled:pointer-events-none hover:-translate-y-0.5'
  const styles = {
    default: 'bg-amber-400 text-black shadow-[0_0_0_rgba(251,191,36,0)] hover:bg-amber-300 hover:shadow-[0_0_22px_rgba(251,191,36,0.42)]',
    outline: 'border border-white/15 bg-white/5 text-white shadow-[0_0_0_rgba(255,255,255,0)] hover:bg-white/10 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]',
    ghost: 'text-white/90 shadow-[0_0_0_rgba(255,255,255,0)] hover:bg-white/8 hover:shadow-[0_0_18px_rgba(255,255,255,0.16)]',
  }

  return <button className={`${base} ${styles[variant]} ${className}`} {...props} />
}