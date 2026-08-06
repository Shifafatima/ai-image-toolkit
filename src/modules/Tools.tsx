import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { MODULES } from '@/lib/modules';

const GROUPS = ['Core', 'Studio', 'Batch'] as const;

export function Tools() {
  return (
    <div className="mx-auto w-full max-w-6xl">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
          All tools
        </h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          {MODULES.length} modules — every one runs entirely on your device.
        </p>
      </div>

      {GROUPS.map((group) => (
        <section key={group} className="mb-10">
          <h2 className="mb-4 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            {group}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MODULES.filter((m) => m.group === group).map((m, i) => (
              <motion.div
                key={m.slug}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
              >
                <Link to={`/tool/${m.slug}`}>
                  <div className="glass group h-full p-5 transition hover:-translate-y-1 hover:shadow-glow">
                    <div
                      className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${m.gradient} text-white shadow-glow transition group-hover:scale-110`}
                    >
                      <m.icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                      {m.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                      {m.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 opacity-0 transition group-hover:opacity-100 dark:text-brand-300">
                      Open tool <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
