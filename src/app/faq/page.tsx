'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: "What is NXTKIND?",
      a: "NXTKIND is a scientifically formulated, plant-based complete nutrition meal replacement designed for everyday wellness. It provides all essential nutrients your body needs in one convenient serving.",
    },
    {
      q: "How do I use NXTKIND?",
      a: "Simply mix one serving with 250–300 ml of water or your preferred milk alternative, shake well for 30 seconds, and enjoy. You can adjust the liquid amount to achieve your preferred thickness.",
    },
    {
      q: "Is NXTKIND vegan and gluten-free?",
      a: "Yes! NXTKIND is completely vegan, dairy-free, soy-free, and gluten-free. It contains no artificial colors, flavors, or preservatives, making it suitable for most dietary restrictions.",
    },
    {
      q: "Can I use NXTKIND for weight management?",
      a: "Absolutely. NXTKIND can replace 1–2 meals per day depending on your goals. Each serving is nutritionally complete and portion-controlled. We recommend consulting a healthcare professional for personalized advice.",
    },
    {
      q: "Who should avoid NXTKIND?",
      a: "Individuals with specific medical conditions, allergies to any listed ingredients, or those who are pregnant or nursing should consult a healthcare professional before using NXTKIND.",
    },
    {
      q: "How long does NXTKIND last?",
      a: "Unopened, NXTKIND has a shelf life of 24 months. Once opened, we recommend consuming within 3 months for optimal freshness and nutritional value.",
    },
    {
      q: "Can I mix NXTKIND with other ingredients?",
      a: "Yes! NXTKIND works great with fruits, nut butters, or other healthy additions. Get creative and make it your own while maintaining the nutritional benefits.",
    },
    {
      q: "What makes NXTKIND different from other meal replacements?",
      a: "NXTKIND is formulated with premium plant-based ingredients, backed by science, and designed for optimal absorption. It's not just a protein shake—it's complete nutrition.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-gray-50 to-white py-20 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 xl:px-24">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black text-black mb-6 font-league-spartan relative leading-[14vh] mx-16 sm:mx-20 md:mx-24 lg:mx-32 xl:mx-40">
            <div className="relative text-left">
              <span className="block">Frequently</span>
              <span className="block" style={{paddingLeft: '3rem'}}>Asked</span>
              <span className="block text-[#7ED957]" style={{paddingLeft: '6rem'}}>Questions</span>
            </div>
          </h1>
          <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 max-w-3xl mx-auto font-medium">
            Everything you need to know about NXTKIND and how it can transform your nutrition
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-white py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 xl:px-24">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16 lg:mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 font-league-spartan">
              Everything You Need to Know
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4">
              Find answers to the most common questions about NXTKIND and how it can transform your nutrition.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-lg sm:rounded-xl lg:rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 ease-in-out border border-gray-200 h-fit"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-3 sm:p-4 lg:p-6 hover:bg-opacity-50 transition-colors duration-200"
                >
                  {openIndex === index ? (
                    // Expanded state: text on left, chevron on right
                    <>
                      <div className="flex items-center space-x-2.5 sm:space-x-3 lg:space-x-4 transition-all duration-500 ease-out">
                        <div className="text-left">
                          <span className="text-gray-900 font-bold text-sm sm:text-base lg:text-lg xl:text-xl transition-all duration-500 ease-out block leading-tight font-league-spartan">
                            {faq.q}
                          </span>
                          <span className="text-[#7ED957] text-xs sm:text-sm font-medium">Click to collapse</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1.5 sm:space-x-2 lg:space-x-3">
                        <svg className="w-5 h-5 text-gray-500 text-sm sm:text-base lg:text-lg transition-transform duration-300 ease-out" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                        </svg>
                      </div>
                    </>
                  ) : (
                    // Collapsed state: text on left, chevron on right
                    <>
                      <div className="flex items-center space-x-2.5 sm:space-x-3 lg:space-x-4 transition-all duration-500 ease-out">
                        <div className="text-left">
                          <span className="text-gray-900 font-bold text-sm sm:text-base lg:text-lg xl:text-xl transition-all duration-500 ease-out block leading-tight font-league-spartan">
                            {faq.q}
                          </span>
                          <span className="text-gray-500 text-xs sm:text-sm">Click to learn more</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1.5 sm:space-x-2 lg:space-x-3">
                        <svg className="w-5 h-5 text-gray-500 text-sm sm:text-base lg:text-lg transition-transform duration-300 ease-out" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </>
                  )}
                </button>
                
                <div className={`overflow-hidden transition-all duration-700 ease-in-out ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}>
                  <div className={`p-3 sm:p-4 lg:p-6 pt-0 transition-all duration-500 ease-out ${
                    openIndex === index ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
                  }`}>
                    <div className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-4 lg:p-6 shadow-sm border border-gray-100">
                      <p className="text-xs sm:text-sm lg:text-base xl:text-lg text-gray-700 leading-relaxed font-medium">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-gradient-to-br from-[#7ED957] via-green-500 to-emerald-600 text-white py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 xl:px-24">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-6 sm:mb-8 font-league-spartan leading-tight">
            Still have <br/>
            <span className="text-white/90">questions?</span>
          </h3>
          <p className="text-lg sm:text-xl lg:text-2xl mb-8 sm:mb-10 max-w-3xl mx-auto px-4 text-white/90 font-medium">
            Our support team is here to help you get the most out of your NXTKIND experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="mailto:support@nxtkind.com"
              className="px-8 sm:px-10 py-4 sm:py-5 bg-white text-[#7ED957] font-bold rounded-full hover:bg-gray-50 transition-colors duration-300 text-lg sm:text-xl shadow-lg hover:shadow-xl"
            >
              Email Support
            </a>
            <Link
              href="/contact"
              className="px-8 sm:px-10 py-4 sm:py-5 bg-transparent border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-[#7ED957] transition-colors duration-300 text-lg sm:text-xl"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}


