import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="font-display text-gradient text-8xl font-bold">404</p>
      <p className="text-mist">This page doesn&apos;t exist.</p>
      <Link href="/" className="rounded-full bg-white px-6 py-3 font-semibold text-ink">Back home</Link>
    </main>
  );
}
