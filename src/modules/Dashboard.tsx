import { useCallback, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Quote, Sparkles, Wand2 } from 'lucide-react';
import { MODULES, moduleBySlug } from '@/lib/modules';
import { FAQS, FEATURES, STATS, STEPS, TESTIMONIALS, USE_CASES } from '@/lib/homeContent';
import { GlassCard } from '@/components/ui/GlassCard';
import { BackgroundRemoverWorkspace } from '@/components/bg/BackgroundRemoverWorkspace';
import { DemoVideo } from '@/components/home/DemoVideo';
import { FaqAccordion } from '@/components/home/FaqAccordion';
import { FeedbackSection } from '@/components/home/FeedbackSection';
import { ShowcaseCard } from '@/components/home/ShowcaseCard';
import { cn } from '@/lib/cn';

const HERO_POINTS = [
  'Transparent PNG in a few seconds',
  'Nothing is uploaded — it runs in this tab',
  'Free, unlimited, no account, no watermark',
];

const FEATURED_SLUG = 'background-remover';

function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.4 }}
      className="mx-auto mb-8 max-w-2xl text-center"
    >
      {eyebrow && (
        <span className="text-xs font-bold uppercase tracking-widest text-brand-600 dark:text-brand-300">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm leading-relaxed text-slate-500 dark:text-slate-400 sm:text-base">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

/** Fade-and-rise wrapper used by the marketing sections below the hero. */
function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function Dashboard() {
  // Once a photo is dropped in, the workspace needs the full width, so the demo
  // video steps aside.
  const [working, setWorking] = useState(false);
  const handleActiveChange = useCallback((active: boolean) => setWorking(active), []);

  const featured = moduleBySlug(FEATURED_SLUG)!;
  const rest = MODULES.filter((m) => m.slug !== FEATURED_SLUG);

  return (
    <div className="mx-auto w-full max-w-6xl">
      {/* ── Hero headline, centred ─────────────────────────────────────── */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="mx-auto mb-10 max-w-3xl text-center"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/20 bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-700 dark:text-brand-200">
          <Sparkles className="h-3.5 w-3.5" /> Powered by in-browser AI
        </span>
        <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
          Remove image backgrounds{' '}
          <span className="bg-gradient-to-r from-brand-600 to-accent-500 bg-clip-text text-transparent">
            100% automatically
          </span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
          Drop in a photo and get a clean, transparent cutout in seconds. The AI
          runs on your own device, so the image never leaves this browser tab —
          no upload, no sign-up, no watermark.
        </p>
        <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          {HERO_POINTS.map((p) => (
            <li
              key={p}
              className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300"
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                <Check className="h-3 w-3" strokeWidth={3} />
              </span>
              {p}
            </li>
          ))}
        </ul>
      </motion.section>

      {/* ── Demo on the left, the actual tool on the right ─────────────── */}
      <section id="demo" className="mb-16 scroll-mt-24">
        <div
          className={cn(
            'grid grid-cols-1 items-stretch gap-6',
            !working && 'lg:grid-cols-[1.15fr_1fr]',
          )}
        >
          {!working && (
            <Reveal className="flex flex-col">
              <DemoVideo />
            </Reveal>
          )}
          <div className={cn(!working && 'flex flex-col')}>
            <BackgroundRemoverWorkspace
              variant="hero"
              onActiveChange={handleActiveChange}
            />
          </div>
        </div>
      </section>

      {/* ── Three steps ────────────────────────────────────────────────── */}
      <section className="mb-16">
        <SectionHeading
          eyebrow="How it works"
          title="Three steps, start to finish"
          subtitle="No settings to learn before your first cutout — the defaults are picked for your hardware."
        />
        <div className="relative grid grid-cols-1 gap-4 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <div className="glass relative h-full overflow-hidden p-6">
                <span className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-glow">
                  <s.icon className="h-5 w-5" />
                </span>
                <h3 className="relative mt-4 font-display text-base font-bold text-slate-900 dark:text-white">
                  {s.title}
                </h3>
                <p className="relative mt-1.5 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                  {s.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Use cases, shown rather than described ─────────────────────── */}
      <section className="mb-16">
        <SectionHeading
          eyebrow="What people cut out"
          title="See it on every kind of subject"
          subtitle="Hover any card to erase its background and leave the subject on transparency."
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {USE_CASES.map((u, i) => (
            <Reveal
              key={u.scene}
              delay={(i % 3) * 0.06}
              className={cn(u.wide && 'sm:col-span-2')}
            >
              <ShowcaseCard
                scene={u.scene}
                title={u.title}
                body={u.body}
                wide={u.wide}
                before={u.before}
                after={u.after}
              />
            </Reveal>
          ))}

          {/* Closes the grid with a full-width nudge toward the tool. */}
          <Reveal delay={0.12} className="sm:col-span-2 lg:col-span-3">
            <Link
              to="/tool/background-remover"
              className="glass group flex h-full flex-col items-center justify-center gap-3 p-6 text-center transition hover:-translate-y-1 hover:shadow-glow"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-glow transition group-hover:scale-110">
                <Wand2 className="h-6 w-6" />
              </span>
              <p className="font-display text-base font-bold text-slate-900 dark:text-white">
                Something else entirely?
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                The model is not limited to these six. Throw your hardest image
                at it and see.
              </p>
              <span className="inline-flex items-center gap-1 text-sm font-bold text-brand-600 dark:text-brand-300">
                Try it now <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ── Supporting reasons ─────────────────────────────────────────
          One column rather than a grid: the list is an odd length, so a
          three-across layout always left a visible empty cell. */}
      <section className="mb-16">
        <div className="mx-auto max-w-3xl divide-y divide-brand-200/50 overflow-hidden rounded-2xl border border-brand-200/60 bg-brand-50/70 dark:divide-white/10 dark:border-white/10 dark:bg-brand-500/[0.07]">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.05}>
              <div className="flex gap-4 p-5 sm:p-6">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500/15 to-accent-500/15 text-brand-600 dark:text-brand-300">
                  <f.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    {f.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                    {f.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Stats ──────────────────────────────────────────────────────── */}
      <section className="mb-16 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <GlassCard key={s.label} delay={i * 0.05} className="flex items-center gap-3 p-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500/15 to-accent-500/15 text-brand-600 dark:text-brand-300">
              <s.icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-400">{s.label}</p>
              <p className="font-display text-sm font-bold text-slate-800 dark:text-slate-100">
                {s.value}
              </p>
            </div>
          </GlassCard>
        ))}
      </section>

      {/* ── Testimonials ───────────────────────────────────────────────── */}
      <section className="mb-16">
        <SectionHeading eyebrow="From the community" title="What people use it for" />
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <figure
                className={cn(
                  'glass flex h-full flex-col p-6',
                  i === 1 && 'lg:-translate-y-3 lg:shadow-glow',
                )}
              >
                <Quote className="h-6 w-6 text-brand-500/40" />
                <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-slate-200/70 pt-4 dark:border-white/10">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-accent-500 font-display text-sm font-bold text-white">
                    {t.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block font-display text-sm font-bold text-slate-900 dark:text-white">
                      {t.name}
                    </span>
                    <span className="block text-xs text-slate-400">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Toolkit: one featured tool, the rest as a compact list ─────── */}
      <section className="mb-16">
        <SectionHeading
          eyebrow="The full toolkit"
          title={`${MODULES.length} tools, one tab`}
          subtitle="Once the background is gone, keep going — the cutout flows straight into the next tool."
        />
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1.25fr]">
          <Reveal>
            <Link
              to={`/tool/${featured.slug}`}
              className={cn(
                'group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br p-7 text-white shadow-glow transition hover:-translate-y-1',
                featured.gradient,
              )}
            >
              <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-white/15 blur-2xl" />
              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider backdrop-blur">
                  Most used
                </span>
                <featured.icon className="mt-6 h-10 w-10" />
                <h3 className="mt-4 font-display text-2xl font-extrabold">
                  {featured.title}
                </h3>
                <p className="mt-2 max-w-xs text-sm text-white/85">
                  {featured.description}
                </p>
              </div>
              <span className="relative mt-8 inline-flex items-center gap-2 text-sm font-bold">
                Open tool
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="glass grid h-full grid-cols-1 gap-px overflow-hidden bg-slate-200/60 p-0 dark:bg-white/10 sm:grid-cols-2">
              {rest.map((m) => (
                <Link
                  key={m.slug}
                  to={`/tool/${m.slug}`}
                  className="group flex items-center gap-3 bg-white/70 p-4 transition hover:bg-white dark:bg-[#12131f]/80 dark:hover:bg-white/5"
                >
                  <span
                    className={cn(
                      'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm transition group-hover:scale-110',
                      m.gradient,
                    )}
                  >
                    <m.icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-sm font-bold text-slate-900 dark:text-white">
                      {m.short}
                    </span>
                    <span className="block truncate text-xs text-slate-500 dark:text-slate-400">
                      {m.description}
                    </span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-brand-500" />
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────────────────────────── */}
      <section className="mb-16">
        <SectionHeading
          eyebrow="Questions"
          title="Frequently asked"
          subtitle="Still stuck? The FAQ page goes deeper, and How processing works explains what runs where."
        />
        <div className="mx-auto max-w-3xl">
          <FaqAccordion items={FAQS} />
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/faq" className="btn-ghost">
              Full FAQ
            </Link>
            <Link to="/how-it-works" className="btn-ghost">
              How processing works
            </Link>
            <Link to="/contact" className="btn-ghost">
              Contact us
            </Link>
          </div>
        </div>
      </section>

      {/* ── Feedback, and a tip jar for anyone who wants to ────────────── */}
      <section className="mb-16">
        <SectionHeading
          eyebrow="Your turn"
          title="Tell us how it went"
          subtitle="This is built and maintained by one person. Feedback shapes what gets fixed next — and tips are welcome, never expected."
        />
        <Reveal>
          <FeedbackSection />
        </Reveal>
      </section>

      {/* ── Closing CTA ────────────────────────────────────────────────── */}
      <Reveal>
        <section className="relative overflow-hidden rounded-3xl border border-white/30 bg-gradient-to-br from-brand-600/90 via-brand-500/80 to-accent-500/80 p-8 text-center text-white shadow-glow sm:p-12">
          <div className="absolute -right-10 -top-10 h-48 w-48 animate-float rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-16 left-1/3 h-56 w-56 rounded-full bg-accent-400/20 blur-3xl" />
          <div className="relative">
            <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
              Ready to cut out your first image?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-white/85 sm:text-base">
              No account, no upload, no limit. Scroll back up and drop a photo
              in, or open the full background remover with all its controls.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                to="/tool/background-remover"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-brand-700 shadow-lg transition hover:scale-[1.02] active:scale-95"
              >
                Open background remover <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/tools"
                className="inline-flex items-center gap-2 rounded-xl border border-white/40 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20"
              >
                Browse all tools
              </Link>
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
