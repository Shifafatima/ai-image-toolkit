import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { MODULES } from '@/lib/modules';

/** "I need to…" → which tool. Plain advice for people who don't know the tool names. */
const CHOOSER: { need: string; slug: string; label: string; why: string }[] = [
  { need: 'A form says my photo is too large', slug: 'compressor', label: 'Image Compressor', why: 'Pick the limit in KB and it finds the best quality that fits. If the photo is also the wrong shape, crop it first.' },
  { need: 'A form asks for an exact size in pixels', slug: 'crop-resize', label: 'Crop & Resize', why: 'Type the width and height, and the crop box locks to that shape so nothing is stretched.' },
  { need: 'A program will not open my file', slug: 'converter', label: 'Image Converter', why: 'Usually the file is a WEBP. Convert it to JPG for photos or PNG for graphics.' },
  { need: 'I need a cutout with nothing behind it', slug: 'background-remover', label: 'AI Background Remover', why: 'Saves a transparent PNG or WEBP, with brushes to repair the edge by hand.' },
  { need: 'I need a white, coloured or blurred background', slug: 'background-editor', label: 'Background Editor', why: 'Cuts out the subject and puts the new background in place in one tool.' },
  { need: 'My picture is too small', slug: 'upscaler', label: 'Image Upscaler', why: 'Makes it 2 or 4 times larger and sharpens it. Look for a larger original first, because no enlargement beats one.' },
  { need: 'I share my photos and want my name on them', slug: 'watermark', label: 'Watermark Tool', why: 'Text or logo, in nine positions, with the opacity you choose.' },
  { need: 'I have a folder of pictures to prepare', slug: 'batch', label: 'Batch Processing', why: 'The same width, format, quality and text on up to 50 pictures, returned as one ZIP.' },
  { need: 'One photo has to go on every network', slug: 'social', label: 'Social Media Toolkit', why: 'Makes eight sizes at once, from a square post to a LinkedIn banner.' },
];

const GROUPS = ['Core', 'Studio', 'Batch'] as const;

export function Tools() {
  return (
    <div className="mx-auto w-full max-w-6xl">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
          All tools
        </h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          {MODULES.length} tools, and every one runs entirely on your device.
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
                      className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl ${m.gradient} text-white shadow-glow transition group-hover:scale-110`}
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

      <section className="mb-10 max-w-3xl">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          Not sure which one you need?
        </h2>
        <dl className="mt-4 space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {CHOOSER.map((c) => (
            <div key={c.slug}>
              <dt className="font-semibold text-slate-900 dark:text-white">{c.need}</dt>
              <dd className="mt-1">
                <Link
                  to={`/tool/${c.slug}`}
                  className="font-semibold text-brand-600 hover:underline dark:text-brand-300"
                >
                  {c.label}
                </Link>
                . {c.why}
              </dd>
            </div>
          ))}
        </dl>
        <h2 className="mt-8 font-display text-xl font-bold text-slate-900 dark:text-white">
          Using more than one? Mind the order
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Cut out or crop first, resize second, add a watermark third, and compress last. Every JPG
          save loses a little detail, so do the compressing once, at the end, and use PNG for the
          steps in between.
        </p>
      </section>
    </div>
  );
}
