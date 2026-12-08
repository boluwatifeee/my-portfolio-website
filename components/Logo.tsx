import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="/"
      aria-label="Boluwatife Ladeinde — Home"
      className="inline-flex items-baseline gap-1 font-heading text-4xl font-light tracking-tight"
    >
      B.L
      <span className="logo-cursor" aria-hidden="true" />
    </Link>
  );
}
