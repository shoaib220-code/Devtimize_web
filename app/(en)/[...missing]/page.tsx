import { notFound } from 'next/navigation';

// Sends unknown URLs to (en)/not-found so the 404 keeps the site header and footer.
export default function Missing() {
  notFound();
}
