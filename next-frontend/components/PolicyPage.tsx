import React from 'react';
import Link from 'next/link';
import { CONTACT_INFO } from '../lib/constants';

export const POLICY_LINKS = [
  { href: '/terms-and-condition', label: 'Terms & Conditions' },
  { href: '/privacy-policy', label: 'Privacy Policy' },
  { href: '/refund-policy', label: 'Refunds & Cancellation' },
  { href: '/shipping-policy', label: 'Shipping Policy' },
];

export type PolicySection = { title: string; points: string[] };

export function PolicyPage({ title, updated, intro, sections }: { title: string; updated: string; intro: string; sections: PolicySection[] }) {
  return (
    <div className="bg-black min-h-screen pt-24 pb-24 text-white">
      <div className="py-16 border-b border-white/5 container mx-auto px-4 text-center">
        <span className="text-[#d4af37] text-[10px] uppercase tracking-[0.4em] block mb-3">Legal & Policy</span>
        <h1 className="font-serif text-4xl md:text-6xl mb-4">{title}</h1>
        <p className="text-white/40 max-w-xl mx-auto text-sm">{intro}</p>
        <p className="text-white/30 text-xs mt-4">Last updated: {updated}</p>
      </div>

      <div className="container mx-auto px-4 lg:px-8 mt-16 max-w-3xl">
        {sections.map((s, i) => (
          <section key={s.title} className="mb-10 border-l border-[#d4af37]/20 pl-6">
            <h2 className="font-serif text-lg md:text-xl mb-4 uppercase tracking-widest">{i + 1}. {s.title}</h2>
            <ul className="space-y-3 text-white/60 text-sm leading-relaxed font-light list-disc pl-4">
              {s.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </section>
        ))}

        <div className="mt-16 p-8 border border-white/10 bg-neutral-900/50 rounded-sm text-sm text-white/60 space-y-2">
          <h2 className="font-serif text-lg text-[#d4af37] mb-4">Contact Us</h2>
          <p>{CONTACT_INFO.address}</p>
          <p><a href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`} className="hover:text-[#d4af37]">{CONTACT_INFO.phone}</a></p>
          <p><a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-[#d4af37]">{CONTACT_INFO.email}</a></p>
        </div>

        <nav className="mt-10 flex flex-wrap justify-center gap-4 text-[10px] uppercase tracking-widest text-white/50">
          {POLICY_LINKS.map((l) => <Link key={l.href} href={l.href} className="hover:text-[#d4af37]">{l.label}</Link>)}
        </nav>
      </div>
    </div>
  );
}
