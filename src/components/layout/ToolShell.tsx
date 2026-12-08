import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import { useToolHeading } from './ToolHeading';

interface Props {
  title: string;
  description: string;
  icon: LucideIcon;
  gradient: string;
  children: ReactNode;
}

/** Standard header + content frame shared by every tool page. */
export function ToolShell({ title, description, icon: Icon, gradient, children }: Props) {
  const override = useToolHeading();
  if (override) {
    title = override.title;
    description = override.description;
  }
  return (
    <div className="mx-auto w-full max-w-6xl">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 flex items-center gap-4"
      >
        <div
          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${gradient} text-white shadow-glow`}
        >
          <Icon className="h-7 w-7" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {title}
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">{description}</p>
        </div>
      </motion.div>
      {children}
    </div>
  );
}

/** Two-column grid: controls on the left, preview on the right. */
export function ToolGrid({ children }: { children: ReactNode }) {
  return <div className="grid gap-6 lg:grid-cols-[360px_1fr]">{children}</div>;
}
