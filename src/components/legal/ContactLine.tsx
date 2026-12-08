import { Link } from 'react-router-dom';
import { CONTACT_EMAIL } from '@/ads/config';

const cls = 'text-brand-600 underline-offset-2 hover:underline dark:text-brand-300';

/** Email if VITE_CONTACT_EMAIL is set, otherwise the contact form. */
export function ContactLine() {
  return CONTACT_EMAIL ? (
    <a className={cls} href={`mailto:${CONTACT_EMAIL}`}>
      {CONTACT_EMAIL}
    </a>
  ) : (
    <Link className={cls} to="/contact">
      our contact form
    </Link>
  );
}
