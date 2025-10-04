'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { reviews } from '@/data/reviews';

export default function ReviewsCarousel() {
  const [current, setCurrent] = useState(0);

  // Auto-rotate every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((c) => (c + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + reviews.length) % reviews.length);
  const next = () => setCurrent((c) => (c + 1) % reviews.length);

  return (
    <section className="bg-gradient-to-b from-white to-gray-50 py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 xl:px-24">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center sm:text-left mb-8 sm:mb-12 lg:mb-16">
          <h1 className="text-7xl sm:text-6xl md:text-8xl lg:text-12xl font-black text-gray-900 mb-3 sm:mb-4 lg:mb-6 font-league-spartan leading-[12vh] md:leading-[8vh] lg:leading-[10vh]">
            What Our <br/> <span className="text-[#7ED957]">Community</span> <br/> Says...
          </h1>
          {/* <p className="text-sm sm:text-base md:text-lg lg:text-xl font-bold text-black max-w-3xl mx-auto sm:mx-0 px-4 font-league-spartan">
            Real stories from real people who have transformed their nutrition and performance with nxtkind.
          </p> */}
        </div>

        {/* Testimonials Carousel */}
        <div className="relative">
          {/* Main Testimonial */}
          <div className="relative bg-white rounded-lg sm:rounded-xl lg:rounded-2xl xl:rounded-3xl border border-gray-100 overflow-hidden">
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={current}
                className="flex flex-col lg:flex-row items-center px-8 sm:px-12 md:px-16 lg:px-20 xl:px-24 py-4 sm:py-6 md:py-8 lg:py-10 xl:py-12"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ type: 'spring', duration: 0.6 }}
              >
                {/* Testimonial Content */}
                <div className="w-full">
                  <div className="text-center lg:text-left">
                    <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 mb-2 sm:mb-3 lg:mb-4 font-league-spartan leading-tight">
                      {reviews[current].title}
                    </h3>
                    <blockquote className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed mb-3 sm:mb-4 lg:mb-6 italic font-league-spartan">
                      &ldquo;{reviews[current].quote}&rdquo;
                    </blockquote>
                    <div className="flex items-center justify-center lg:justify-start">
                      <div className="w-6 sm:w-8 md:w-10 lg:w-12 h-0.5 bg-[#7ED957] mr-2 sm:mr-3 lg:mr-4"></div>
                      <span className="text-sm sm:text-base lg:text-lg font-semibold text-gray-900 font-league-spartan">
                        {reviews[current].author}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Arrows */}
            {reviews.length > 1 && (
              <>
                <button
                  onClick={prev}
                  className="absolute left-2 sm:left-3 md:left-4 lg:left-6 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 bg-white/90 backdrop-blur-sm rounded-full shadow-lg border border-gray-200 flex items-center justify-center hover:bg-white hover:shadow-xl transition-all duration-200 z-10 group"
                  aria-label="Previous Review"
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-7 lg:h-7 text-gray-600 group-hover:text-gray-800 transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  onClick={next}
                  className="absolute right-2 sm:right-3 md:right-4 lg:right-6 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 bg-white/90 backdrop-blur-sm rounded-full shadow-lg border border-gray-200 flex items-center justify-center hover:bg-white hover:shadow-xl transition-all duration-200 z-10 group"
                  aria-label="Next Review"
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-7 lg:h-7 text-gray-600 group-hover:text-gray-800 transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </>
            )}
          </div>

          {/* Review Indicators */}
          {reviews.length > 1 && (
            <div className="hidden lg:flex justify-center mt-4 lg:mt-6 xl:mt-8 space-x-2 lg:space-x-3 xl:space-x-4">
              {reviews.map((review, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`w-3 h-3 lg:w-4 lg:h-4 xl:w-5 xl:h-5 rounded-full transition-all duration-300 ${
                    index === current ? 'bg-[#7ED957] scale-125' : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to review ${index + 1}`}
                />
              ))}
            </div>
          )}

          {/* Mobile Navigation */}
          {reviews.length > 1 && (
            <div className="flex justify-center items-center mt-4 sm:mt-6 lg:hidden space-x-4">
              {/* Mobile Previous Button */}
              <button
                onClick={prev}
                className="w-10 h-10 sm:w-12 sm:h-12 bg-[#7ED957] rounded-full shadow-lg flex items-center justify-center hover:bg-green-600 transition-all duration-200"
                aria-label="Previous Review"
              >
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              
              {/* Mobile Dots */}
              <div className="flex space-x-1.5 sm:space-x-2">
                {reviews.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrent(index)}
                    className={`w-2 h-2 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3 rounded-full transition-all duration-300 ${
                      index === current ? 'bg-[#7ED957] scale-125' : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                    aria-label={`Go to review ${index + 1}`}
                  />
                ))}
              </div>
              
              {/* Mobile Next Button */}
              <button
                onClick={next}
                className="w-10 h-10 sm:w-12 sm:h-12 bg-[#7ED957] rounded-full shadow-lg flex items-center justify-center hover:bg-green-600 transition-all duration-200"
                aria-label="Next Review"
              >
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          )}
        </div>

        {/* Bottom CTA */}
        {/* <div className="text-center mt-8 sm:mt-12 lg:mt-16">
          <div className="bg-white rounded-lg sm:rounded-xl lg:rounded-2xl shadow-lg p-4 sm:p-6 lg:p-8 border border-gray-100">
            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-2 sm:mb-3 lg:mb-4 leading-tight">
              Join Our Community
            </h3>
            <p className="text-xs sm:text-sm lg:text-base text-gray-600 mb-3 sm:mb-4 lg:mb-6 max-w-2xl mx-auto px-4">
              Experience the same transformation and share your story with thousands of others who have upgraded their nutrition game.
            </p>
            <button className="px-4 sm:px-6 lg:px-8 py-2 sm:py-2.5 lg:py-3 bg-[#7ED957] text-white font-semibold rounded-full hover:bg-green-700 transition-colors duration-200 text-xs sm:text-sm lg:text-base">
              Start Your Journey
            </button>
          </div>
        </div> */}
      </div>
    </section>
  );
}