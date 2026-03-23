"use client";

import type { Niche } from "@/lib/niches";

function PhoneMockup({ niche }: { niche: Niche }) {
  return (
    <div className="w-72 mx-auto">
      <div className="bg-gray-900 rounded-3xl p-3 shadow-2xl">
        <div className="bg-gray-800 rounded-2xl overflow-hidden">
          {/* Status bar */}
          <div className="bg-gray-800 px-4 py-2 flex justify-between text-xs text-gray-400">
            <span>9:41 AM</span>
            <span>📶 100%</span>
          </div>
          {/* Chat header */}
          <div className="bg-gray-700 px-4 py-3 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white text-sm font-bold">
              {niche.exampleBusiness[0]}
            </div>
            <div>
              <div className="text-white text-sm font-semibold">{niche.exampleBusiness}</div>
              <div className="text-gray-400 text-xs">Automated reply</div>
            </div>
          </div>
          {/* Messages */}
          <div className="bg-gray-900 p-4 min-h-48">
            <div className="flex justify-center mb-3">
              <span className="text-xs text-gray-500 bg-gray-800 px-3 py-1 rounded-full">
                Missed call · just now
              </span>
            </div>
            <div className="flex justify-start mb-3">
              <div className="bg-green-600 text-white rounded-2xl rounded-bl-md px-4 py-3 max-w-56 text-sm leading-relaxed shadow-lg">
                {niche.exampleText}
              </div>
            </div>
            <div className="flex justify-end">
              <div className="bg-blue-500 text-white rounded-2xl rounded-br-md px-4 py-2 text-sm shadow-lg">
                Hi! I need help with...
              </div>
            </div>
          </div>
          {/* Input bar */}
          <div className="bg-gray-800 px-4 py-3 flex items-center gap-2">
            <div className="flex-1 bg-gray-700 rounded-full px-4 py-2 text-sm text-gray-400">
              Message...
            </div>
            <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
              <span className="text-white text-xs">↑</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <div className="text-4xl md:text-5xl font-black text-gray-900">{value}</div>
      <div className="text-gray-500 text-sm mt-1">{label}</div>
    </div>
  );
}

export default function Landing({ niche }: { niche: Niche }) {
  return (
    <div className="min-h-screen">
      {/* Nav */}
      <nav className="border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-black text-gray-900">TextBack</span>
            <span className="text-green-500 text-2xl">●</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#pricing" className="text-gray-600 hover:text-gray-900 text-sm font-medium">Pricing</a>
            <a href="#how" className="text-gray-600 hover:text-gray-900 text-sm font-medium">How It Works</a>
            <a
              href="#start"
              className="bg-green-500 hover:bg-green-600 text-white font-semibold px-5 py-2.5 rounded-lg text-sm transition-colors"
            >
              Start Free Trial
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 pt-16 pb-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight text-gray-900">
              {niche.headline}
            </h1>
            <p className="text-xl text-gray-600 mt-6 leading-relaxed">
              {niche.subheadline}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a
                href="#start"
                className="bg-green-500 hover:bg-green-600 text-white font-bold px-8 py-4 rounded-xl text-lg transition-colors text-center shadow-lg shadow-green-500/20"
              >
                Start Free Trial →
              </a>
              <a
                href="#how"
                className="border-2 border-gray-200 hover:border-gray-300 text-gray-700 font-semibold px-8 py-4 rounded-xl text-lg transition-colors text-center"
              >
                See How It Works
              </a>
            </div>
            <p className="text-sm text-gray-400 mt-4">No credit card required · Set up in 5 minutes · Cancel anytime</p>
          </div>
          <PhoneMockup niche={niche} />
        </div>
      </section>

      {/* Pain Point Stats */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-gray-900">The problem is bigger than you think</h2>
            <p className="text-gray-600 mt-3 text-lg">{niche.painPoint}</p>
          </div>
          <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto">
            <Stat value={niche.missRate} label="of calls missed" />
            <Stat value={niche.avgJobValue} label="average job value" />
            <Stat value={niche.lostPerYear} label="lost per year" />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how" className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-black text-center text-gray-900 mb-16">How it works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "You miss a call",
                desc: "You're on a job, driving, or it's after hours. It happens. That's normal.",
              },
              {
                step: "2",
                title: "Customer gets a text instantly",
                desc: "Within seconds, your caller receives a friendly, personalized text from your business number.",
              },
              {
                step: "3",
                title: "You keep the customer",
                desc: "They reply, you follow up when you're free, and the job is yours. No more lost leads.",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center text-2xl font-black mx-auto">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mt-4">{item.title}</h3>
                <p className="text-gray-600 mt-2">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before/After */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-black text-center text-gray-900 mb-12">Before vs. After TextBack</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 border-2 border-red-100">
              <div className="text-red-500 text-lg font-bold mb-4">❌ Without TextBack</div>
              <ul className="space-y-3 text-gray-600">
                <li>Phone rings while you&apos;re on a job</li>
                <li>Caller gets voicemail</li>
                <li>85% of them never call back</li>
                <li>They call your competitor instead</li>
                <li>You lose a ${niche.avgJobValue} job and never even know</li>
              </ul>
            </div>
            <div className="bg-white rounded-2xl p-8 border-2 border-green-100">
              <div className="text-green-500 text-lg font-bold mb-4">✅ With TextBack</div>
              <ul className="space-y-3 text-gray-600">
                <li>Phone rings while you&apos;re on a job</li>
                <li>Caller gets a text in seconds</li>
                <li>They reply with what they need</li>
                <li>You follow up when you&apos;re free</li>
                <li>Job booked. Customer happy. Money made.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="text-5xl mb-6">&quot;</div>
          <blockquote className="text-2xl font-medium text-gray-800 leading-relaxed">
            {niche.testimonialQuote}
          </blockquote>
          <div className="mt-6">
            <div className="font-bold text-gray-900">{niche.testimonialName}</div>
            <div className="text-gray-500">{niche.testimonialTitle}</div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="bg-gray-50 py-20">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-black text-center text-gray-900 mb-4">Simple pricing</h2>
          <p className="text-center text-gray-600 mb-12">One missed {niche.avgJobValue} job pays for a full year of TextBack.</p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Starter",
                price: "$39",
                desc: "For solo operators",
                features: ["Automatic missed call texts", "Custom message", "Text conversation", "Works with your existing number", "Email notifications"],
                cta: "Start Free Trial",
                popular: false,
              },
              {
                name: "Professional",
                price: "$79",
                desc: "For growing businesses",
                features: ["Everything in Starter", "Smart conversations", "Customer info lookup", "After-hours scheduling", "Priority support", "Multiple phone numbers"],
                cta: "Start Free Trial",
                popular: true,
              },
              {
                name: "Business",
                price: "$149",
                desc: "For teams",
                features: ["Everything in Professional", "Full virtual receptionist", "Booking integration", "CRM integration", "Custom workflows", "Dedicated account manager"],
                cta: "Contact Us",
                popular: false,
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`bg-white rounded-2xl p-8 ${
                  plan.popular ? "border-2 border-green-500 shadow-xl shadow-green-500/10 relative" : "border border-gray-200"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-green-500 text-white text-xs font-bold px-4 py-1 rounded-full">
                    MOST POPULAR
                  </div>
                )}
                <h3 className="text-xl font-bold">{plan.name}</h3>
                <p className="text-gray-500 text-sm mt-1">{plan.desc}</p>
                <div className="mt-4">
                  <span className="text-4xl font-black">{plan.price}</span>
                  <span className="text-gray-500">/mo</span>
                </div>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="text-green-500 mt-0.5">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  className={`w-full mt-8 py-3 rounded-xl font-semibold text-sm transition-colors ${
                    plan.popular
                      ? "bg-green-500 hover:bg-green-600 text-white shadow-lg shadow-green-500/20"
                      : "bg-gray-100 hover:bg-gray-200 text-gray-700"
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="start" className="py-20">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-black text-gray-900">Stop losing customers to voicemail.</h2>
          <p className="text-xl text-gray-600 mt-4">Set up in 5 minutes. First 14 days free. Cancel anytime.</p>
          <div className="mt-8">
            <a
              href="#"
              className="inline-block bg-green-500 hover:bg-green-600 text-white font-bold px-10 py-4 rounded-xl text-lg transition-colors shadow-lg shadow-green-500/20"
            >
              Start Your Free Trial →
            </a>
          </div>
          <p className="text-sm text-gray-400 mt-4">No credit card required</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-8">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xl font-black text-gray-900">TextBack</span>
            <span className="text-green-500">●</span>
          </div>
          <div className="text-sm text-gray-400">
            © 2026 TextBack. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
