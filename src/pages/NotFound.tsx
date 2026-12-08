import { Link } from 'react-router-dom';
import { PageShell } from '@/components/layout/PageShell';

export function NotFound() {
  return (
    <PageShell title="Page not found" subtitle="The page you are looking for does not exist.">
      <p className="text-sm text-slate-600 dark:text-slate-300">
        Try the <Link className="font-semibold text-brand-600 dark:text-brand-300" to="/">background remover</Link>{' '}
        or browse <Link className="font-semibold text-brand-600 dark:text-brand-300" to="/tools">all tools</Link>.
      </p>
    </PageShell>
  );
}
