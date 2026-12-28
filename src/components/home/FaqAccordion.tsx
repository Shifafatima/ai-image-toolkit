import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/cn';

interface Props {
  items: { q: string; a: string }[];
}

export function FaqAccordion({ items }: Props) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="glass divide-y divide-slate-200/70 overflow-hidden dark:divide-white/10">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-slate-500/5 dark:hover:bg-white/5"
            >
              <span className="font-display text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                {item.q}
              </span>
              <ChevronDown
                className={cn(
                  'h-5 w-5 shrink-0 text-slate-400 transition',
                  isOpen && 'rotate-180 text-brand-500',
                )}
              />
            </button>
            {/* Answers stay in the page while closed, so search engines read them. */}
            <div
              className={cn(
                'grid transition-[grid-template-rows,visibility] duration-200 ease-out',
                isOpen ? 'visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]',
              )}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
