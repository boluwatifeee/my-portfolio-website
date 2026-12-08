import Link from "next/link";
import Logo from "./Logo";

export default function Navbar() {
  return (
    <nav className="page-container flex items-center justify-between py-4">
      <Logo />

      <div className="flex space-x-4">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/projects">Projects</Link>
      </div>
    </nav>
  );
}
