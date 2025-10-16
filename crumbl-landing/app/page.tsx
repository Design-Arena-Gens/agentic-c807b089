'use client';

import { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [currentProof, setCurrentProof] = useState(0);

  const socialProofs = [
    "✅ Marcus from Austin, TX just claimed their $100 reward",
    "✅ Sarah from Miami, FL just claimed their $100 reward",
    "✅ Jake from Seattle, WA just claimed their $100 reward",
    "✅ Emily from Denver, CO just claimed their $100 reward"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentProof((prev) => (prev + 1) % socialProofs.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [socialProofs.length]);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      question: "How long does it take?",
      answer: "Most users complete the process in 15-30 minutes. Your gift card will be delivered within 24-48 hours after completing all requirements."
    },
    {
      question: "What kind of offers are required?",
      answer: "Simple tasks like downloading apps, signing up for free trials, or completing short surveys. You choose which offers to complete from a variety of options."
    },
    {
      question: "How will I get the gift card?",
      answer: "Your $100 Crumbl gift card will be sent directly to your email address as a digital code that you can use online or in-store."
    },
    {
      question: "Is this really free?",
      answer: "Yes! Some offers may require a small trial purchase or subscription, but you'll receive full value back with your $100 gift card. Always read the offer terms."
    },
    {
      question: "Can I do this more than once?",
      answer: "This offer is limited to one per person/household to ensure everyone has a fair chance to participate."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="py-4 px-6 border-b border-gray-100">
        <div className="max-w-6xl mx-auto flex justify-end">
          <span className="text-2xl font-bold text-[#FFC0CB]">Crumbl</span>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Get a $100 Crumbl Gift Card
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Review your favorite cookie flavors and earn a $100 gift card as a thank you for your feedback.
            </p>
            <button className="bg-black text-white px-12 py-4 rounded-full text-lg font-semibold hover:bg-gray-800 transition-all transform hover:scale-105 shadow-lg">
              START NOW
            </button>

            {/* Social Proof */}
            <div className="mt-8 space-y-3">
              <div className="text-sm text-gray-700 font-medium animate-fade-in">
                {socialProofs[currentProof]}
              </div>
              <div className="text-sm text-gray-600">
                👥 850 users browsing now
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="relative">
              <div className="bg-gradient-to-br from-[#FFC0CB] to-[#FFB6C1] rounded-3xl p-8 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform">
                <div className="bg-white rounded-2xl p-6 text-center">
                  <div className="text-6xl mb-4">🍪</div>
                  <div className="text-2xl font-bold text-gray-900 mb-2">Crumbl</div>
                  <div className="text-4xl font-bold text-[#FFC0CB]">$100</div>
                  <div className="text-sm text-gray-600 mt-2">GIFT CARD</div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 shadow-lg">
                ✔️ Verified by TikTok
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600">
              Five simple steps to earn your Crumbl gift card
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-8">
            {/* Step 1 */}
            <div className="text-center">
              <div className="bg-white rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center shadow-lg">
                <span className="text-3xl">✨</span>
              </div>
              <div className="bg-[#FFC0CB] text-white rounded-full w-8 h-8 mx-auto mb-3 flex items-center justify-center font-bold">
                1
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Click &apos;START NOW&apos;</h3>
              <p className="text-sm text-gray-600">Begin your journey to earning a $100 Crumbl gift card</p>
            </div>

            {/* Step 2 */}
            <div className="text-center">
              <div className="bg-white rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center shadow-lg">
                <span className="text-3xl">✉️</span>
              </div>
              <div className="bg-[#FFC0CB] text-white rounded-full w-8 h-8 mx-auto mb-3 flex items-center justify-center font-bold">
                2
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Enter your email</h3>
              <p className="text-sm text-gray-600">Tell us about your favorite Crumbl flavors</p>
            </div>

            {/* Step 3 */}
            <div className="text-center">
              <div className="bg-white rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center shadow-lg">
                <span className="text-3xl">📋</span>
              </div>
              <div className="bg-[#FFC0CB] text-white rounded-full w-8 h-8 mx-auto mb-3 flex items-center justify-center font-bold">
                3
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Complete survey</h3>
              <p className="text-sm text-gray-600">Share your honest feedback about cookie experiences</p>
            </div>

            {/* Step 4 */}
            <div className="text-center">
              <div className="bg-white rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center shadow-lg">
                <span className="text-3xl">✅</span>
              </div>
              <div className="bg-[#FFC0CB] text-white rounded-full w-8 h-8 mx-auto mb-3 flex items-center justify-center font-bold">
                4
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Finish 5+ offers</h3>
              <p className="text-sm text-gray-600">Complete quick tasks like app downloads or surveys</p>
            </div>

            {/* Step 5 */}
            <div className="text-center">
              <div className="bg-white rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center shadow-lg">
                <span className="text-3xl">🎁</span>
              </div>
              <div className="bg-[#FFC0CB] text-white rounded-full w-8 h-8 mx-auto mb-3 flex items-center justify-center font-bold">
                5
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Receive reward</h3>
              <p className="text-sm text-gray-600">Get your reward delivered via email within 24-48 hours</p>
            </div>
          </div>

          <div className="text-center mt-12">
            <button className="bg-black text-white px-12 py-4 rounded-full text-lg font-semibold hover:bg-gray-800 transition-all transform hover:scale-105 shadow-lg">
              START NOW
            </button>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center">
            <div className="text-[#FFC0CB] text-6xl mb-6">&ldquo;</div>
            <div className="flex justify-center mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <span key={star} className="text-[#FFC0CB] text-2xl">★</span>
              ))}
            </div>
            <blockquote className="text-2xl md:text-3xl italic text-gray-800 mb-6 leading-relaxed">
              Reviewed a few cookies, got my gift card two days later. I bought six boxes. No regrets.
            </blockquote>
            <cite className="text-gray-600 not-italic">— Tyler S., Scottsdale, AZ</cite>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Everything you need to know about earning your reward
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-lg shadow-sm overflow-hidden">
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-5 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-900 text-lg">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-500 transition-transform ${
                      openFaq === index ? 'transform rotate-180' : ''
                    }`}
                  />
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-5 text-gray-600 leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
            Ready to Get Your $100 Crumbl Gift Card?
          </h2>
          <button className="bg-black text-white px-16 py-5 rounded-full text-xl font-semibold hover:bg-gray-800 transition-all transform hover:scale-105 shadow-lg">
            START NOW
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-8">
        <div className="max-w-6xl mx-auto px-6 text-center text-sm text-gray-500">
          <p>© 2025 Crumbl Cookie Rewards. All rights reserved.</p>
          <p className="mt-2">This is an independent rewards program and is not affiliated with Crumbl Cookies LLC.</p>
        </div>
      </footer>
    </div>
  );
}
