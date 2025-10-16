'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function LandingPage() {
  return (
    <main className="min-h-screen">
      <section className="max-w-6xl mx-auto px-6 py-24">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-7xl font-semibold tracking-tight"
        >
          Money that adapts to your life.
        </motion.h1>
        <p className="mt-6 text-lg md:text-xl text-white/70 max-w-2xl">
          AI-powered coaching for freelancers and gig workers. Stay on track with smart insights, reminders, and goals.
        </p>
        <div className="mt-8 flex gap-3">
          <Link href="/dashboard" className="px-6 py-3 rounded-lg bg-brand.accent text-black font-medium">Try the dashboard</Link>
          <Link href="#how" className="px-6 py-3 rounded-lg border border-white/20">How it works</Link>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-8">
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
          <h3 className="text-2xl font-semibold">AI insights</h3>
          <p className="text-white/70 mt-2">Detect overspending, income dips, and get adaptive recommendations.</p>
        </div>
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
          <h3 className="text-2xl font-semibold">Goal tracking</h3>
          <p className="text-white/70 mt-2">Plan buffers for slow months and track savings goals.</p>
        </div>
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
          <h3 className="text-2xl font-semibold">Smart reminders</h3>
          <p className="text-white/70 mt-2">Bills, taxes, and stash alerts when income spikes.</p>
        </div>
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
          <h3 className="text-2xl font-semibold">Data privacy</h3>
          <p className="text-white/70 mt-2">AES-256 encryption with full user control of data.</p>
        </div>
      </section>

      <section id="how" className="max-w-6xl mx-auto px-6 py-24">
        <h2 className="text-3xl md:text-5xl font-semibold">How it works</h2>
        <ol className="mt-8 grid md:grid-cols-4 gap-6 text-white/80">
          <li className="p-6 rounded-xl bg-white/5 border border-white/10">Connect bank or upload CSV</li>
          <li className="p-6 rounded-xl bg-white/5 border border-white/10">AI categorizes and analyzes</li>
          <li className="p-6 rounded-xl bg-white/5 border border-white/10">Get insights and reminders</li>
          <li className="p-6 rounded-xl bg-white/5 border border-white/10">Track progress on dashboard</li>
        </ol>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16">
        <h3 className="text-2xl font-semibold">What users say</h3>
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          {['Aarav', 'Zara', 'Kabir'].map((name) => (
            <div key={name} className="p-6 rounded-xl bg-white/5 border border-white/10">
              <p className="text-white/80">“I finally have a system that works with my gigs.”</p>
              <p className="mt-3 text-white/50">{name}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
