'use client';

import { useState } from 'react';

export default function HomePage() {
  const [formData, setFormData] = useState({
    restaurantName: '',
    phone: '',
    email: '',
    menuSource: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Integrate with Netlify Forms or Resend
    console.log('Form submitted:', formData);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-orange-600">MenuReady</div>
          <a 
            href="#pricing" 
            className="bg-orange-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-orange-600 transition"
          >
            Get Started
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
          Your Menu, Digital.<br />Done in 48 Hours.
        </h1>
        <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto">
          You run the restaurant. We'll handle going digital.
        </p>
        <a 
          href="#try-free" 
          className="inline-block bg-orange-500 text-white px-10 py-4 rounded-lg text-xl font-bold hover:bg-orange-600 transition shadow-lg"
        >
          Try Free - See Your Menu Live
        </a>
        <p className="mt-4 text-gray-600">No credit card required</p>
      </section>

      {/* How It Works */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">How It Works</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '1', title: 'Send Your Menu', desc: 'Photo, PDF, or Yelp link' },
              { step: '2', title: 'We Build It', desc: 'Professional digital menu in 48h' },
              { step: '3', title: 'You Approve', desc: 'See it live before you pay' },
              { step: '4', title: 'Go Live', desc: 'Share QR code, done!' }
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="w-16 h-16 bg-orange-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Savings Comparison */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold text-center mb-16">Why MenuReady Wins</h2>
        <div className="overflow-x-auto">
          <table className="w-full bg-white rounded-lg shadow-lg">
            <thead className="bg-orange-500 text-white">
              <tr>
                <th className="px-6 py-4 text-left">Option</th>
                <th className="px-6 py-4 text-left">Cost</th>
                <th className="px-6 py-4 text-left">Time</th>
                <th className="px-6 py-4 text-left">Quality</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="px-6 py-4 font-semibold">Agency</td>
                <td className="px-6 py-4">$800-2,000</td>
                <td className="px-6 py-4">2-4 weeks</td>
                <td className="px-6 py-4">⭐⭐⭐⭐</td>
              </tr>
              <tr className="border-b">
                <td className="px-6 py-4 font-semibold">Freelancer</td>
                <td className="px-6 py-4">$300-600</td>
                <td className="px-6 py-4">1-3 weeks</td>
                <td className="px-6 py-4">⭐⭐⭐</td>
              </tr>
              <tr className="border-b">
                <td className="px-6 py-4 font-semibold">DIY</td>
                <td className="px-6 py-4">Free (your time)</td>
                <td className="px-6 py-4">Who knows?</td>
                <td className="px-6 py-4">⭐⭐</td>
              </tr>
              <tr className="bg-orange-50 font-bold">
                <td className="px-6 py-4 text-orange-600">MenuReady</td>
                <td className="px-6 py-4 text-orange-600">$149</td>
                <td className="px-6 py-4 text-orange-600">48 hours</td>
                <td className="px-6 py-4 text-orange-600">⭐⭐⭐⭐⭐</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4">Simple Pricing</h2>
          <p className="text-center text-gray-600 mb-16">Choose what works for you</p>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Pay Upfront */}
            <div className="bg-white border-2 border-gray-200 rounded-lg p-8 hover:border-orange-500 transition">
              <h3 className="text-2xl font-bold mb-2">Pay Upfront</h3>
              <div className="text-4xl font-bold text-orange-600 mb-4">$149</div>
              <p className="text-gray-600 mb-6">One-time payment, done.</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <span className="text-orange-500 mr-2">✓</span>
                  <span>Digital menu in 48h</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-2">✓</span>
                  <span>Mobile-optimized</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-2">✓</span>
                  <span>QR code included</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-2">✓</span>
                  <span>Free updates (first month)</span>
                </li>
              </ul>
              <button className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition">
                Get Started
              </button>
            </div>

            {/* 3-Payment Plan */}
            <div className="bg-white border-2 border-orange-500 rounded-lg p-8 relative transform md:scale-105 shadow-xl">
              <div className="absolute top-0 right-0 bg-orange-500 text-white px-4 py-1 text-sm font-bold rounded-bl-lg rounded-tr-lg">
                POPULAR
              </div>
              <h3 className="text-2xl font-bold mb-2">3-Payment Plan</h3>
              <div className="text-4xl font-bold text-orange-600 mb-4">$160</div>
              <p className="text-gray-600 mb-6">$60 now, 2x $50 later</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <span className="text-orange-500 mr-2">✓</span>
                  <span>Everything in Pay Upfront</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-2">✓</span>
                  <span>Spread the cost</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-2">✓</span>
                  <span>Flexible payments</span>
                </li>
              </ul>
              <button className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition">
                Get Started
              </button>
            </div>

            {/* Try Free */}
            <div className="bg-white border-2 border-gray-200 rounded-lg p-8 hover:border-orange-500 transition">
              <h3 className="text-2xl font-bold mb-2">Try Free</h3>
              <div className="text-4xl font-bold text-orange-600 mb-4">$199</div>
              <p className="text-gray-600 mb-6">Pay only if you love it</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <span className="text-orange-500 mr-2">✓</span>
                  <span>We build it first</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-2">✓</span>
                  <span>You see it live</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-2">✓</span>
                  <span>Pay only if satisfied</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-2">✓</span>
                  <span>Zero risk</span>
                </li>
              </ul>
              <a 
                href="#try-free"
                className="block w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition text-center"
              >
                Try Free
              </a>
            </div>
          </div>

          <div className="text-center mt-12">
            <div className="inline-flex items-center gap-2 bg-green-50 border border-green-200 rounded-lg px-6 py-3">
              <span className="text-2xl">✓</span>
              <span className="font-semibold text-green-800">30-Day Money Back Guarantee</span>
            </div>
          </div>
        </div>
      </section>

      {/* Try Free Form */}
      <section id="try-free" className="max-w-3xl mx-auto px-4 py-20">
        <div className="bg-white rounded-lg shadow-xl p-8 md:p-12">
          <h2 className="text-3xl font-bold text-center mb-4">Try Free - No Risk</h2>
          <p className="text-center text-gray-600 mb-8">
            We'll build your menu first. You only pay if you love it.
          </p>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold mb-2">Restaurant Name *</label>
                <input
                  type="text"
                  required
                  value={formData.restaurantName}
                  onChange={(e) => setFormData({...formData, restaurantName: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  placeholder="Sunrise Diner"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Phone Number *</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  placeholder="(555) 123-4567"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Email *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  placeholder="owner@sunrisediner.com"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Send me a photo of your menu or link to your Yelp *
                </label>
                <textarea
                  required
                  value={formData.menuSource}
                  onChange={(e) => setFormData({...formData, menuSource: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 h-32"
                  placeholder="Paste Yelp link here, or describe where we can find your menu..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-orange-500 text-white py-4 rounded-lg text-lg font-bold hover:bg-orange-600 transition"
              >
                Get My Free Demo Menu →
              </button>

              <p className="text-center text-sm text-gray-500">
                We'll have your demo menu live in 48 hours. No credit card required.
              </p>
            </form>
          ) : (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🎉</div>
              <h3 className="text-2xl font-bold mb-2">We're on it!</h3>
              <p className="text-gray-600">
                Expect your demo menu within 48 hours. We'll email you when it's ready.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold text-center mb-16">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {[
            {
              q: "How long does it really take?",
              a: "48 hours from when we receive your menu. Most are done faster."
            },
            {
              q: "Can I update my menu later?",
              a: "Yes! First month of updates is free. After that, $25/update or $10/month unlimited."
            },
            {
              q: "What if I don't like it?",
              a: "Try Free option: pay nothing. Pay Upfront: 30-day money back guarantee."
            },
            {
              q: "Do you host it or do I?",
              a: "We handle everything. You get a link (like sunrisediner.menuready.com) and a QR code."
            },
            {
              q: "What if I don't have a digital menu?",
              a: "Perfect! Just send us a photo of your physical menu or your Yelp page. We'll handle the rest."
            },
            {
              q: "Can I use my own domain?",
              a: "Yes! We can set up yourrestaurant.com for an extra $20."
            }
          ].map((faq, idx) => (
            <div key={idx} className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="font-bold text-lg mb-2">{faq.q}</h3>
              <p className="text-gray-600">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="text-2xl font-bold text-orange-500 mb-4">MenuReady</div>
          <p className="text-gray-400 mb-4">Your menu, digital. Done in 48 hours.</p>
          <p className="text-gray-500 text-sm">
            contact@menuready.com | Made with ❤️ for restaurant owners
          </p>
        </div>
      </footer>
    </div>
  );
}
