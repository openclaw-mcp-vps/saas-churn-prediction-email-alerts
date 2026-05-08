export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          SaaS Analytics
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Know before they leave.
          <br />
          <span className="text-[#58a6ff]">Email alerts for churn signals.</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          ChurnAlert monitors your SaaS usage data and automatically emails your sales team the moment a customer shows pre-churn behavior — fewer surprises, more saves.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block px-8 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold text-base hover:bg-[#79b8ff] transition-colors"
        >
          Start for $18/mo
        </a>
        <ul className="mt-10 flex flex-col sm:flex-row justify-center gap-4 text-sm text-[#8b949e]">
          <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Login frequency tracking</li>
          <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Feature usage drop alerts</li>
          <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Configurable churn rules</li>
        </ul>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="rounded-2xl border border-[#30363d] bg-[#161b22] p-8 text-center">
          <p className="text-xs uppercase tracking-widest text-[#58a6ff] mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$18</p>
          <p className="text-sm text-[#8b949e] mb-6">per month</p>
          <ul className="text-sm text-[#c9d1d9] space-y-3 mb-8 text-left">
            <li className="flex items-start gap-2"><span className="text-[#58a6ff] mt-0.5">✓</span> Unlimited customer monitoring</li>
            <li className="flex items-start gap-2"><span className="text-[#58a6ff] mt-0.5">✓</span> Automated email alerts</li>
            <li className="flex items-start gap-2"><span className="text-[#58a6ff] mt-0.5">✓</span> Custom churn signal rules</li>
            <li className="flex items-start gap-2"><span className="text-[#58a6ff] mt-0.5">✓</span> REST API integration</li>
            <li className="flex items-start gap-2"><span className="text-[#58a6ff] mt-0.5">✓</span> Team inbox support</li>
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold hover:bg-[#79b8ff] transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div className="border border-[#30363d] rounded-xl p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">How does ChurnAlert detect churn signals?</h3>
            <p className="text-sm text-[#8b949e]">You connect your product data via our REST API. ChurnAlert evaluates configurable rules — like login frequency drops or feature usage declines — and fires email alerts when thresholds are crossed.</p>
          </div>
          <div className="border border-[#30363d] rounded-xl p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">Who receives the alert emails?</h3>
            <p className="text-sm text-[#8b949e]">You configure one or more team inboxes (e.g. your sales or customer success team). Each alert includes the customer name, the triggered signal, and recent usage context.</p>
          </div>
          <div className="border border-[#30363d] rounded-xl p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">Can I customize the churn rules?</h3>
            <p className="text-sm text-[#8b949e]">Yes. You define thresholds per metric — for example, alert when logins drop more than 50% week-over-week, or when a key feature goes unused for 14 days. Rules are fully configurable per customer segment.</p>
          </div>
        </div>
      </section>

      <footer className="text-center pb-10 text-xs text-[#484f58]">
        &copy; {new Date().getFullYear()} ChurnAlert. All rights reserved.
      </footer>
    </main>
  );
}
