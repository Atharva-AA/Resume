import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed top-0 inset-x-0 z-50 backdrop-blur bg-black/20 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-semibold">FlowCoach</Link>
        <div className="hidden md:flex gap-6 text-white/80">
          <Link href="#how">How it works</Link>
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/api/auth/google">Sign in</Link>
        </div>
      </div>
    </nav>
  );
}
