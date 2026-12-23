import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container-x py-32 text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-signal-deep">404</p>
      <h1 className="font-display mb-6 text-4xl font-bold md:text-6xl">This page could not be found.</h1>
      <Link href="/" className="font-medium underline underline-offset-4">Back to the homepage</Link>
    </div>
  );
}
