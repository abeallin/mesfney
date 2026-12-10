import { notFound } from 'next/navigation';

// Any address under /en or /ti that matches no page shows the site's own 404
// ([locale]/not-found.tsx, with header and footer) instead of Next's plain one.
export default function UnknownPage() {
  notFound();
}
