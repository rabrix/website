import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

interface ButtonProps {
  children: React.ReactNode;
  href: string;
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md';
  className?: string;
  arrow?: boolean;
}

const variants = {
  primary: 'bg-[#06B6D4] text-white hover:bg-[#0891B2] shadow-lg shadow-[#06B6D4]/40',
  secondary: 'bg-transparent text-ink ring-1 ring-inset ring-line hover:ring-ink/30 hover:bg-white',
};

const sizes = {
  sm: 'h-9 px-4 text-[13px]',
  md: 'h-11 px-5 text-[15px]',
};

export const Button: React.FC<ButtonProps> = ({
  children,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  arrow = false,
}) => (
  <Link
    href={href}
    className={`group inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-[-0.01em] transition-colors duration-200 ${variants[variant]} ${sizes[size]} ${arrow ? 'pr-1.5' : ''} ${className}`}
  >
    {children}
    {arrow && (
      <span className="ml-1 flex h-8 w-8 items-center justify-center rounded-full bg-white text-accent-ink transition-transform duration-300 group-hover:rotate-45">
        <ArrowUpRight className="h-4 w-4" strokeWidth={2.25} aria-hidden />
      </span>
    )}
  </Link>
);

export const demoUrl = process.env.NEXT_PUBLIC_CALENDLY_URL || '#';
