import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface Props {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  delay?: number;
}

export function GlassCard({ children, className, hover = false, delay = 0 }: Props) {
  return (
    <div
      style={delay ? { animationDelay: `${delay}s` } : undefined}
      className={cn(
        'glass fade-up p-5',
        hover && 'transition hover:-translate-y-1 hover:shadow-glow',
        className,
      )}
    >
      {children} 
    </div>
  ); 
}
