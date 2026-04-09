"use client";

import Link from "next/link";

const FREE_FEATURES = [
  "Privacy Policy generator (GDPR + CCPA + CalOPPA)",
  "Covers all major data collection scenarios",
  "Third-party service disclosure (8 providers)",
  "User rights sections",
  "Copy, download .txt or .html",
  "No account required",
];

const PRO_FEATURES = [
  "Everything in Free",
  "Terms of Service generator",
  "Cookie Policy generator",
  "DMCA Policy generator",
  "Disclaimer generator",
  "End User License Agreement (EULA)",
  "Save & edit policies (localStorage)",
  "Professional HTML template with your branding",
  "Automatic regulation update alerts",
  "Priority email support",
];

const ENTERPRISE_FEATURES = [
  "Everything in Pro",
  "Unlimited team members",
  "Webhook alerts for regulation changes",
  "White-label branding",
  "Custom clause library",
  "DPA (Data Processing Agreement) templates",
  "DPIA (Data Protection Impact Assessment) templates",
  "Attorney review checklist PDF",
  "Priority support + 4h response SLA",
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-violet-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-bold">P</span>
            </div>
            <span className="font-bold text-slate-900 text-lg">PrivacyFast</span>
          </Link>
          <Link href="/create" className="bg-violet-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-violet-700 transition-colors">
            Generate Free →
          </Link>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-black text-slate-900 mb-4">
            Simple, honest pricing
          </h1>
          <p className="text-xl text-slate-500">
            The core privacy policy generator is free forever. Pro is for teams that need more.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Free */}
          <div className="border-2 border-slate-200 rounded-2xl p-8">
            <div className="text-slate-500 font-medium mb-2">Free</div>
            <div className="text-4xl font-black text-slate-900 mb-1">$0</div>
            <div className="text-slate-400 text-sm mb-6">Forever</div>
            <Link href="/create" className="block w-full text-center border-2 border-violet-600 text-violet-600 px-4 py-3 rounded-xl font-semibold hover:bg-violet-50 transition-colors mb-8">
              Generate Now →
            </Link>
            <div className="space-y-3">
              {FREE_FEATURES.map((f) => (
                <div key={f} className="flex items-start gap-2 text-sm text-slate-600">
                  <span className="text-violet-500 mt-0.5 flex-shrink-0">✓</span>
                  {f}
                </div>
              ))}
            </div>
          </div>

          {/* Pro */}
          <div className="border-2 border-violet-600 rounded-2xl p-8 relative bg-violet-50">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-violet-600 text-white text-xs font-bold px-4 py-1 rounded-full">
              MOST POPULAR
            </div>
            <div className="text-violet-600 font-semibold mb-2">Pro</div>
            <div className="text-4xl font-black text-slate-900 mb-1">$9</div>
            <div className="text-slate-400 text-sm mb-6">per month</div>
            <button className="w-full bg-violet-600 text-white px-4 py-3 rounded-xl font-semibold hover:bg-violet-700 transition-colors mb-8 opacity-80 cursor-not-allowed">
              Coming Soon
            </button>
            <div className="space-y-3">
              {PRO_FEATURES.map((f) => (
                <div key={f} className="flex items-start gap-2 text-sm text-slate-700">
                  <span className="text-violet-600 mt-0.5 flex-shrink-0 font-bold">✓</span>
                  {f}
                </div>
              ))}
            </div>
          </div>

          {/* Enterprise */}
          <div className="border-2 border-slate-900 rounded-2xl p-8 bg-slate-900">
            <div className="text-slate-400 font-medium mb-2">Enterprise</div>
            <div className="text-4xl font-black text-white mb-1">$49</div>
            <div className="text-slate-500 text-sm mb-6">per year</div>
            <button className="w-full border-2 border-slate-600 text-slate-300 px-4 py-3 rounded-xl font-semibold hover:border-slate-400 transition-colors mb-8 opacity-80 cursor-not-allowed">
              Coming Soon
            </button>
            <div className="space-y-3">
              {ENTERPRISE_FEATURES.map((f) => (
                <div key={f} className="flex items-start gap-2 text-sm text-slate-400">
                  <span className="text-violet-400 mt-0.5 flex-shrink-0">✓</span>
                  {f}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">Frequently asked questions</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                q: "Is the free privacy policy legally binding?",
                a: "The generated policy is a comprehensive, professionally structured legal document that addresses GDPR, CCPA, and CalOPPA requirements. However, it is a template — consult an attorney if you process sensitive data or serve regulated industries.",
              },
              {
                q: "Does this cover GDPR for EU users?",
                a: "Yes. The GDPR section includes all required elements: lawful basis for processing, data subject rights (Articles 15-22), data breach notification procedures, international transfer safeguards, and controller contact information.",
              },
              {
                q: "Do I need to update my policy regularly?",
                a: "Yes. Privacy laws evolve (CPRA went into effect 2023, various state laws keep passing). Pro plan users receive automatic alerts when major regulation changes affect their policy.",
              },
              {
                q: "Is my data stored anywhere?",
                a: "No. PrivacyFast is 100% client-side. Everything happens in your browser. We never see, store, or transmit your company information or generated policies.",
              },
              {
                q: "What if I use a service not listed?",
                a: "Use the 'Other third-party services' field to list additional providers. Their names will be included in your policy's third-party disclosure section.",
              },
              {
                q: "Do I need a cookie banner if I use Google Analytics?",
                a: "Yes, for EU visitors under GDPR. Google Analytics 4 with anonymized IPs still sets cookies, which require consent under GDPR. Enable the cookie banner option to include proper disclosure language.",
              },
            ].map(({ q, a }) => (
              <div key={q} className="border border-slate-200 rounded-xl p-6">
                <h3 className="font-semibold text-slate-900 mb-2">{q}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-20">
          <p className="text-slate-500 mb-4">Start with the free plan — no credit card, no account</p>
          <Link href="/create" className="bg-violet-600 text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-violet-700 transition-colors inline-block">
            Generate My Privacy Policy Free →
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-100 py-8 mt-16">
        <div className="max-w-5xl mx-auto px-4 text-center text-slate-400 text-sm">
          PrivacyFast — Not a substitute for legal advice. © {new Date().getFullYear()}
        </div>
      </footer>
    </div>
  );
}
