"use client";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-violet-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-bold">P</span>
            </div>
            <span className="font-bold text-slate-900 text-lg">PrivacyFast</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/pricing" className="text-slate-600 hover:text-slate-900 text-sm">Pricing</Link>
            <Link href="/create" className="bg-violet-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-violet-700 transition-colors">
              Generate Free →
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-4 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-red-50 text-red-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
          ⚠️ GDPR fines up to €20M · CCPA violations up to $7,500 each
        </div>
        <h1 className="text-5xl font-black text-slate-900 leading-tight mb-6">
          Your website needs a<br />
          <span className="text-violet-600">privacy policy.</span><br />
          Generate one in 5 minutes.
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10">
          GDPR, CCPA, and CalOPPA compliant. Covers cookies, analytics, data collection, user rights, 
          and third-party sharing. No lawyer needed. No signup. Free.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/create" className="bg-violet-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-violet-700 transition-colors shadow-lg shadow-violet-200">
            Generate My Privacy Policy →
          </Link>
          <Link href="/pricing" className="border-2 border-slate-200 text-slate-700 px-8 py-4 rounded-xl text-lg font-semibold hover:border-slate-300 transition-colors">
            See Pricing
          </Link>
        </div>
        <p className="text-sm text-slate-500 mt-4">100% free · No account required · Instant download</p>
      </section>

      {/* Stats bar */}
      <section className="bg-slate-900 py-8">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { num: "€20M", label: "Max GDPR fine" },
            { num: "$7,500", label: "Per CCPA violation" },
            { num: "5 min", label: "To generate yours" },
            { num: "100%", label: "Free core tool" },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-2xl font-black text-violet-400">{s.num}</div>
              <div className="text-slate-400 text-sm mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Regulations covered */}
      <section className="max-w-5xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-slate-900 text-center mb-4">Covers all major privacy regulations</h2>
        <p className="text-center text-slate-500 mb-12">Ignore one of these and you're exposed. We cover them all.</p>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              flag: "🇪🇺",
              reg: "GDPR",
              full: "EU General Data Protection Regulation",
              fine: "Up to €20M or 4% global revenue",
              items: ["Lawful basis for processing", "Right to access & erasure", "Data breach notification", "Cookie consent requirements"],
            },
            {
              flag: "🇺🇸",
              reg: "CCPA / CPRA",
              full: "California Consumer Privacy Act",
              fine: "Up to $7,500 per intentional violation",
              items: ["Right to know what's collected", "Right to delete data", "Right to opt-out of sale", "Non-discrimination rights"],
            },
            {
              flag: "🇺🇸",
              reg: "CalOPPA",
              full: "California Online Privacy Protection Act",
              fine: "Required for all commercial websites",
              items: ["Must be conspicuously posted", "Must state what PII is collected", "Must disclose third-party sharing", "Must describe Do Not Track response"],
            },
          ].map((r) => (
            <div key={r.reg} className="border border-slate-200 rounded-2xl p-6">
              <div className="text-3xl mb-3">{r.flag}</div>
              <div className="font-bold text-slate-900 text-xl mb-1">{r.reg}</div>
              <div className="text-slate-500 text-sm mb-3">{r.full}</div>
              <div className="bg-red-50 text-red-700 text-xs px-3 py-1 rounded-full inline-block mb-4">{r.fine}</div>
              <ul className="space-y-2">
                {r.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                    <span className="text-violet-500 mt-0.5">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">Generate your policy in 5 steps</h2>
          <div className="grid md:grid-cols-5 gap-4">
            {[
              { step: "1", title: "Business Info", desc: "Company name, website, contact" },
              { step: "2", title: "Data Collection", desc: "What you collect and why" },
              { step: "3", title: "Third Parties", desc: "Analytics, ads, payment processors" },
              { step: "4", title: "User Rights", desc: "Access, deletion, portability" },
              { step: "5", title: "Download", desc: "Copy HTML or plain text instantly" },
            ].map((s, i) => (
              <div key={s.step} className="text-center">
                <div className="w-12 h-12 bg-violet-600 rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-3">
                  {s.step}
                </div>
                <div className="font-semibold text-slate-800 mb-1">{s.title}</div>
                <div className="text-slate-500 text-sm">{s.desc}</div>
                {i < 4 && (
                  <div className="hidden md:block absolute mt-[-40px] ml-[100%] text-slate-300 text-2xl">→</div>
                )}
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/create" className="bg-violet-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-violet-700 transition-colors">
              Start Generating →
            </Link>
          </div>
        </div>
      </section>

      {/* vs competitors */}
      <section className="max-w-5xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-slate-900 text-center mb-4">Vs. the alternatives</h2>
        <p className="text-center text-slate-500 mb-12">Why pay $300/year when this is free?</p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-slate-50">
                <th className="text-left p-4 text-slate-700">Feature</th>
                <th className="p-4 text-violet-700 font-bold">PrivacyFast</th>
                <th className="p-4 text-slate-500">Lawyer</th>
                <th className="p-4 text-slate-500">Termly</th>
                <th className="p-4 text-slate-500">iubenda</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["GDPR compliant", "✅", "✅", "✅", "✅"],
                ["CCPA compliant", "✅", "✅", "✅", "✅"],
                ["Instant generation", "✅", "❌ (days)", "✅", "✅"],
                ["No account required", "✅", "N/A", "❌", "❌"],
                ["100% free core", "✅", "❌", "❌", "❌"],
                ["Custom to your business", "✅", "✅", "Partial", "Partial"],
                ["Monthly cost", "$0", "$300–2,000", "$10–29/mo", "$27/mo"],
              ].map(([feat, ...cols]) => (
                <tr key={feat} className="border-t border-slate-100">
                  <td className="p-4 text-slate-700 text-sm font-medium">{feat}</td>
                  <td className="p-4 text-center text-violet-700 font-semibold">{cols[0]}</td>
                  <td className="p-4 text-center text-slate-500 text-sm">{cols[1]}</td>
                  <td className="p-4 text-center text-slate-500 text-sm">{cols[2]}</td>
                  <td className="p-4 text-center text-slate-500 text-sm">{cols[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-violet-600 py-20">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-black text-white mb-4">Don't risk a six-figure fine.</h2>
          <p className="text-violet-200 text-xl mb-8">
            GDPR fines have exceeded €4 billion since 2018. Your website needs a privacy policy today.
          </p>
          <Link href="/create" className="bg-white text-violet-700 px-8 py-4 rounded-xl text-lg font-bold hover:bg-violet-50 transition-colors inline-block">
            Generate My Privacy Policy — It's Free →
          </Link>
          <p className="text-violet-300 mt-4 text-sm">No account. No credit card. Ready in 5 minutes.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 py-8">
        <div className="max-w-5xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-violet-600 rounded flex items-center justify-center">
              <span className="text-white text-xs font-bold">P</span>
            </div>
            <span className="font-semibold text-slate-700">PrivacyFast</span>
          </div>
          <div className="text-slate-500 text-sm">
            Not a substitute for legal advice. Consult an attorney for your specific situation.
          </div>
          <div className="flex gap-6">
            <Link href="/create" className="text-slate-500 hover:text-slate-700 text-sm">Generate</Link>
            <Link href="/pricing" className="text-slate-500 hover:text-slate-700 text-sm">Pricing</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
