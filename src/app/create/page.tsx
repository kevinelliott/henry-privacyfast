"use client";

import { useState } from "react";
import Link from "next/link";
import { generatePolicy, PolicyData } from "@/lib/generatePolicy";

const STEPS = [
  { id: 1, label: "Business Info" },
  { id: 2, label: "Data Collection" },
  { id: 3, label: "Third Parties" },
  { id: 4, label: "User Rights" },
  { id: 5, label: "Your Policy" },
];

const PURPOSE_OPTIONS = [
  "Providing and improving our services",
  "Processing your orders and transactions",
  "Sending marketing and promotional communications",
  "Sending transactional and account notifications",
  "Responding to customer support inquiries",
  "Conducting research and analytics",
  "Personalizing your experience",
  "Complying with legal obligations",
];

const defaultData: PolicyData = {
  companyName: "",
  websiteUrl: "",
  contactEmail: "",
  businessAddress: "",
  effectiveDate: new Date().toISOString().split("T")[0],
  collectsEmail: true,
  collectsName: true,
  collectsPhone: false,
  collectsAddress: false,
  collectsPayment: false,
  collectsIP: true,
  collectsCookies: true,
  collectsUsageData: true,
  collectsLocation: false,
  collectsDevice: true,
  dataCollectionPurpose: [
    "Providing and improving our services",
    "Responding to customer support inquiries",
    "Sending transactional and account notifications",
  ],
  usesGoogleAnalytics: true,
  usesGoogleAds: false,
  usesFacebook: false,
  usesStripe: false,
  usesMailchimp: false,
  usesIntercom: false,
  usesSendgrid: false,
  usesHotjar: false,
  otherThirdParties: "",
  allowsUserAccounts: false,
  sellsData: false,
  sharesDataForMarketing: false,
  retentionPeriod: "90 days",
  childrenUnder13: false,
  cookieBanner: false,
  doNotTrackHonored: false,
  hasGDPR: true,
  hasCCPA: true,
  hasCalOPPA: true,
  dpoEmail: "",
};

export default function CreatePage() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<PolicyData>(defaultData);
  const [policy, setPolicy] = useState("");
  const [copied, setCopied] = useState(false);

  const set = (key: keyof PolicyData, val: unknown) => {
    setData((d) => ({ ...d, [key]: val }));
  };

  const togglePurpose = (purpose: string) => {
    setData((d) => ({
      ...d,
      dataCollectionPurpose: d.dataCollectionPurpose.includes(purpose)
        ? d.dataCollectionPurpose.filter((p) => p !== purpose)
        : [...d.dataCollectionPurpose, purpose],
    }));
  };

  const handleGenerate = () => {
    const generated = generatePolicy(data);
    setPolicy(generated);
    setStep(5);
  };

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(policy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadTxt = () => {
    const blob = new Blob([policy], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `privacy-policy-${data.companyName.toLowerCase().replace(/\s+/g, "-") || "my-company"}.txt`;
    a.click();
  };

  const downloadHtml = () => {
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Privacy Policy — ${data.companyName}</title>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 800px; margin: 40px auto; padding: 0 24px; color: #1a1a1a; line-height: 1.7; }
  h1 { font-size: 2em; margin-bottom: 0.5em; }
  pre { white-space: pre-wrap; font-family: inherit; font-size: 1em; }
</style>
</head>
<body>
<pre>${policy.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</pre>
</body>
</html>`;
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `privacy-policy-${data.companyName.toLowerCase().replace(/\s+/g, "-") || "my-company"}.html`;
    a.click();
  };

  const progress = ((step - 1) / (STEPS.length - 1)) * 100;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Nav */}
      <nav className="bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 bg-violet-600 rounded flex items-center justify-center">
              <span className="text-white text-xs font-bold">P</span>
            </div>
            <span className="font-bold text-slate-800">PrivacyFast</span>
          </Link>
          <div className="text-sm text-slate-500">Step {step} of {STEPS.length}</div>
        </div>
        {/* Progress bar */}
        <div className="h-1 bg-slate-100">
          <div
            className="h-1 bg-violet-600 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </nav>

      {/* Steps indicator */}
      <div className="max-w-4xl mx-auto px-4 pt-6 pb-2">
        <div className="flex items-center gap-1 overflow-x-auto">
          {STEPS.map((s, i) => (
            <div key={s.id} className="flex items-center gap-1 shrink-0">
              <div
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  s.id === step
                    ? "bg-violet-100 text-violet-700"
                    : s.id < step
                    ? "bg-violet-600 text-white"
                    : "bg-white text-slate-400 border border-slate-200"
                }`}
              >
                <span>{s.id < step ? "✓" : s.id}</span>
                <span>{s.label}</span>
              </div>
              {i < STEPS.length - 1 && <span className="text-slate-300 text-xs">›</span>}
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Step 1: Business Info */}
        {step === 1 && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Tell us about your business</h2>
            <p className="text-slate-500 mb-8">This information will appear in your privacy policy header and contact section.</p>
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Company / Business Name *</label>
                  <input
                    type="text"
                    value={data.companyName}
                    onChange={(e) => set("companyName", e.target.value)}
                    placeholder="Acme Corp"
                    className="w-full border border-slate-300 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Website URL *</label>
                  <input
                    type="url"
                    value={data.websiteUrl}
                    onChange={(e) => set("websiteUrl", e.target.value)}
                    placeholder="https://acme.com"
                    className="w-full border border-slate-300 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500"
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Contact Email *</label>
                  <input
                    type="email"
                    value={data.contactEmail}
                    onChange={(e) => set("contactEmail", e.target.value)}
                    placeholder="privacy@acme.com"
                    className="w-full border border-slate-300 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Effective Date</label>
                  <input
                    type="date"
                    value={data.effectiveDate}
                    onChange={(e) => set("effectiveDate", e.target.value)}
                    className="w-full border border-slate-300 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Business Address (optional)</label>
                <input
                  type="text"
                  value={data.businessAddress}
                  onChange={(e) => set("businessAddress", e.target.value)}
                  placeholder="123 Main St, San Francisco, CA 94105"
                  className="w-full border border-slate-300 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">DPO Email (for GDPR compliance, optional)</label>
                <input
                  type="email"
                  value={data.dpoEmail}
                  onChange={(e) => set("dpoEmail", e.target.value)}
                  placeholder="dpo@acme.com"
                  className="w-full border border-slate-300 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
                <p className="text-xs text-slate-400 mt-1">Required for companies that process large volumes of EU personal data</p>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Data Collection */}
        {step === 2 && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">What data do you collect?</h2>
            <p className="text-slate-500 mb-8">Be honest — your policy must accurately reflect what you collect. Check all that apply.</p>

            <div className="mb-8">
              <h3 className="font-semibold text-slate-800 mb-4">Personal Information</h3>
              <div className="grid md:grid-cols-2 gap-3">
                {[
                  { key: "collectsName", label: "Full name", icon: "👤" },
                  { key: "collectsEmail", label: "Email address", icon: "📧" },
                  { key: "collectsPhone", label: "Phone number", icon: "📱" },
                  { key: "collectsAddress", label: "Postal/billing address", icon: "🏠" },
                  { key: "collectsPayment", label: "Payment information", icon: "💳" },
                  { key: "collectsLocation", label: "Precise location data", icon: "📍" },
                ].map(({ key, label, icon }) => (
                  <label
                    key={key}
                    className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-colors ${
                      data[key as keyof PolicyData]
                        ? "border-violet-500 bg-violet-50"
                        : "border-slate-200 hover:border-violet-200"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={data[key as keyof PolicyData] as boolean}
                      onChange={(e) => set(key as keyof PolicyData, e.target.checked)}
                      className="sr-only"
                    />
                    <span className="text-xl">{icon}</span>
                    <span className="text-sm font-medium text-slate-700">{label}</span>
                    {data[key as keyof PolicyData] && <span className="ml-auto text-violet-600">✓</span>}
                  </label>
                ))}
              </div>
            </div>

            <div className="mb-8">
              <h3 className="font-semibold text-slate-800 mb-4">Technical Data (usually automatic)</h3>
              <div className="grid md:grid-cols-2 gap-3">
                {[
                  { key: "collectsIP", label: "IP address", icon: "🌐" },
                  { key: "collectsCookies", label: "Cookies & tracking IDs", icon: "🍪" },
                  { key: "collectsUsageData", label: "Usage/analytics data", icon: "📊" },
                  { key: "collectsDevice", label: "Device & browser info", icon: "💻" },
                ].map(({ key, label, icon }) => (
                  <label
                    key={key}
                    className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-colors ${
                      data[key as keyof PolicyData]
                        ? "border-violet-500 bg-violet-50"
                        : "border-slate-200 hover:border-violet-200"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={data[key as keyof PolicyData] as boolean}
                      onChange={(e) => set(key as keyof PolicyData, e.target.checked)}
                      className="sr-only"
                    />
                    <span className="text-xl">{icon}</span>
                    <span className="text-sm font-medium text-slate-700">{label}</span>
                    {data[key as keyof PolicyData] && <span className="ml-auto text-violet-600">✓</span>}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-slate-800 mb-4">Why do you collect this data? (select all that apply)</h3>
              <div className="space-y-2">
                {PURPOSE_OPTIONS.map((purpose) => (
                  <label
                    key={purpose}
                    className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                      data.dataCollectionPurpose.includes(purpose)
                        ? "border-violet-500 bg-violet-50"
                        : "border-slate-200 hover:border-violet-200"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={data.dataCollectionPurpose.includes(purpose)}
                      onChange={() => togglePurpose(purpose)}
                      className="w-4 h-4 text-violet-600"
                    />
                    <span className="text-sm text-slate-700">{purpose}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Third Parties */}
        {step === 3 && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Third-party services</h2>
            <p className="text-slate-500 mb-8">
              Check every service you use. Your policy must disclose these under GDPR Article 28 and CCPA.
            </p>

            <div className="grid md:grid-cols-2 gap-3 mb-6">
              {[
                { key: "usesGoogleAnalytics", label: "Google Analytics", desc: "Traffic analysis", logo: "📊" },
                { key: "usesGoogleAds", label: "Google Ads / GTM", desc: "Advertising & remarketing", logo: "🎯" },
                { key: "usesFacebook", label: "Meta (Facebook) Pixel", desc: "Social ads tracking", logo: "📘" },
                { key: "usesStripe", label: "Stripe", desc: "Payment processing", logo: "💳" },
                { key: "usesMailchimp", label: "Mailchimp", desc: "Email marketing", logo: "📧" },
                { key: "usesIntercom", label: "Intercom", desc: "Customer chat & support", logo: "💬" },
                { key: "usesSendgrid", label: "SendGrid / Twilio", desc: "Transactional email", logo: "✉️" },
                { key: "usesHotjar", label: "Hotjar", desc: "Session recording / heatmaps", logo: "🔥" },
              ].map(({ key, label, desc, logo }) => (
                <label
                  key={key}
                  className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-colors ${
                    data[key as keyof PolicyData]
                      ? "border-violet-500 bg-violet-50"
                      : "border-slate-200 hover:border-violet-200"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={data[key as keyof PolicyData] as boolean}
                    onChange={(e) => set(key as keyof PolicyData, e.target.checked)}
                    className="sr-only"
                  />
                  <span className="text-2xl">{logo}</span>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-slate-800">{label}</div>
                    <div className="text-xs text-slate-500">{desc}</div>
                  </div>
                  {data[key as keyof PolicyData] && <span className="text-violet-600 font-bold">✓</span>}
                </label>
              ))}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Other third-party services (comma-separated)
              </label>
              <input
                type="text"
                value={data.otherThirdParties}
                onChange={(e) => set("otherThirdParties", e.target.value)}
                placeholder="Mixpanel, Segment, Amplitude, Zendesk..."
                className="w-full border border-slate-300 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>
          </div>
        )}

        {/* Step 4: User Rights & Settings */}
        {step === 4 && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">User rights & data settings</h2>
            <p className="text-slate-500 mb-8">A few more questions to make your policy accurate and complete.</p>

            <div className="space-y-5">
              {[
                { key: "allowsUserAccounts", label: "Does your site have user accounts / logins?" },
                { key: "sellsData", label: "Do you sell or share user data with third parties for their marketing?" },
                { key: "sharesDataForMarketing", label: "Do you share data with advertising partners or data brokers?" },
                { key: "childrenUnder13", label: "Is your service directed to children under 13? (COPPA compliance)" },
                { key: "cookieBanner", label: "Do you show a cookie consent banner?" },
                { key: "doNotTrackHonored", label: "Does your site honor Do Not Track (DNT) browser signals?" },
                { key: "hasGDPR", label: "Include full GDPR rights section (EEA users)?" },
                { key: "hasCCPA", label: "Include CCPA rights section (California users)?" },
              ].map(({ key, label }) => (
                <label key={key} className="flex items-center justify-between p-4 rounded-xl border border-slate-200 hover:border-violet-200 cursor-pointer transition-colors gap-4">
                  <span className="text-sm text-slate-700 font-medium">{label}</span>
                  <div
                    onClick={() => set(key as keyof PolicyData, !data[key as keyof PolicyData])}
                    className={`w-12 h-6 rounded-full transition-colors relative flex-shrink-0 ${
                      data[key as keyof PolicyData] ? "bg-violet-600" : "bg-slate-200"
                    }`}
                  >
                    <div
                      className={`w-5 h-5 bg-white rounded-full shadow absolute top-0.5 transition-transform ${
                        data[key as keyof PolicyData] ? "translate-x-6" : "translate-x-0.5"
                      }`}
                    />
                  </div>
                </label>
              ))}

              {data.allowsUserAccounts && (
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Data retention period after account deletion</label>
                  <select
                    value={data.retentionPeriod}
                    onChange={(e) => set("retentionPeriod", e.target.value)}
                    className="w-full border border-slate-300 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500"
                  >
                    <option>30 days</option>
                    <option>60 days</option>
                    <option>90 days</option>
                    <option>6 months</option>
                    <option>1 year</option>
                    <option>3 years</option>
                  </select>
                </div>
              )}
            </div>

            <div className="mt-8 p-4 bg-violet-50 rounded-xl border border-violet-200">
              <p className="text-sm text-violet-800 font-medium">⚖️ Legal disclaimer reminder</p>
              <p className="text-sm text-violet-700 mt-1">
                This generator creates a comprehensive privacy policy template. For businesses processing large volumes of EU personal data, serving California consumers, or operating in regulated industries, we recommend having an attorney review the final document.
              </p>
            </div>
          </div>
        )}

        {/* Step 5: Output */}
        {step === 5 && policy && (
          <div>
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 mb-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-green-600 text-2xl">✅</span>
                    <h2 className="text-2xl font-bold text-slate-900">Your Privacy Policy is Ready!</h2>
                  </div>
                  <p className="text-slate-500">GDPR + CCPA + CalOPPA compliant · Generated for {data.companyName || "your company"}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 mb-6">
                <button
                  onClick={copyToClipboard}
                  className="bg-violet-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-violet-700 transition-colors"
                >
                  {copied ? "✓ Copied!" : "📋 Copy Text"}
                </button>
                <button
                  onClick={downloadTxt}
                  className="bg-slate-800 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-900 transition-colors"
                >
                  ⬇️ Download .txt
                </button>
                <button
                  onClick={downloadHtml}
                  className="border border-slate-300 text-slate-700 px-5 py-2.5 rounded-lg text-sm font-medium hover:border-violet-400 hover:text-violet-700 transition-colors"
                >
                  🌐 Download .html
                </button>
                <button
                  onClick={() => window.print()}
                  className="border border-slate-300 text-slate-700 px-5 py-2.5 rounded-lg text-sm font-medium hover:border-slate-400 transition-colors"
                >
                  🖨️ Print
                </button>
              </div>

              {/* Compliance badges */}
              <div className="flex flex-wrap gap-2 mb-6">
                {data.hasGDPR && <span className="bg-blue-50 text-blue-700 text-xs font-medium px-3 py-1 rounded-full">🇪🇺 GDPR Compliant</span>}
                {data.hasCCPA && <span className="bg-green-50 text-green-700 text-xs font-medium px-3 py-1 rounded-full">🇺🇸 CCPA/CPRA Compliant</span>}
                <span className="bg-purple-50 text-purple-700 text-xs font-medium px-3 py-1 rounded-full">📋 CalOPPA Compliant</span>
                {data.childrenUnder13 && <span className="bg-orange-50 text-orange-700 text-xs font-medium px-3 py-1 rounded-full">👶 COPPA Compliant</span>}
              </div>

              {/* Policy preview */}
              <div className="bg-slate-50 rounded-xl border border-slate-200 p-6 max-h-96 overflow-y-auto">
                <pre className="text-xs text-slate-700 whitespace-pre-wrap font-mono leading-relaxed">
                  {policy}
                </pre>
              </div>
            </div>

            {/* Upgrade CTA */}
            <div className="bg-gradient-to-r from-violet-600 to-purple-600 rounded-2xl p-8 text-white text-center">
              <h3 className="text-2xl font-bold mb-2">Want Terms of Service, Cookie Policy & more?</h3>
              <p className="text-violet-200 mb-6">PrivacyFast Pro includes all 6 legal documents your website needs — updated automatically when regulations change.</p>
              <Link href="/pricing" className="bg-white text-violet-700 px-6 py-3 rounded-xl font-semibold hover:bg-violet-50 transition-colors inline-block">
                See Pro Plans →
              </Link>
            </div>
          </div>
        )}

        {/* Navigation */}
        {step < 5 && (
          <div className="flex justify-between mt-6">
            {step > 1 ? (
              <button
                onClick={() => setStep(step - 1)}
                className="border border-slate-300 text-slate-700 px-6 py-3 rounded-xl font-medium hover:border-slate-400 transition-colors"
              >
                ← Back
              </button>
            ) : (
              <Link href="/" className="border border-slate-300 text-slate-700 px-6 py-3 rounded-xl font-medium hover:border-slate-400 transition-colors">
                ← Home
              </Link>
            )}

            {step < 4 ? (
              <button
                onClick={() => setStep(step + 1)}
                disabled={step === 1 && (!data.companyName || !data.websiteUrl || !data.contactEmail)}
                className="bg-violet-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-violet-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Continue →
              </button>
            ) : (
              <button
                onClick={handleGenerate}
                className="bg-violet-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-violet-700 transition-colors text-lg shadow-lg shadow-violet-200"
              >
                🎉 Generate My Policy →
              </button>
            )}
          </div>
        )}

        {step === 5 && (
          <div className="mt-6 text-center">
            <button
              onClick={() => { setStep(1); setData(defaultData); setPolicy(""); }}
              className="text-violet-600 hover:text-violet-700 text-sm font-medium underline"
            >
              Generate another policy
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
