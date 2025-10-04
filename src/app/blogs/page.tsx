"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { blogs } from "@/data/data";
import { subscribeToNewsletter } from "@/lib/actions";

export default function BlogsPage() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    setIsSuccess(false);

    if (!email.trim()) {
      setMessage("Please enter your email address");
      return;
    }

    if (!validateEmail(email)) {
      setMessage("Please enter a valid email address");
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await subscribeToNewsletter(email, "blogs");
      setIsSuccess(result.success);
      setMessage(result.message);
      
      if (result.success) {
        setEmail("");
      }
    } catch {
      setMessage("Failed to subscribe. Please try again.");
      setIsSuccess(false);
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <div className="scroll-smooth text-gray-800 font-sans pt-14 sm:pt-16 lg:pt-20">
      {/* Hero Section */}
      <section className="min-h-[50vh] sm:min-h-[40vh] flex flex-col md:flex-row items-center justify-between px-4 sm:px-6 lg:px-8 xl:px-24 py-8 sm:py-12 lg:py-16">
        <div className="w-full md:w-2/3 text-center md:text-left py-4 sm:py-6 lg:py-8">
          <h1 className="text-9xl sm:text-6xl md:text-8xl lg:text-12xl font-bold leading-[10vh] mb-4 sm:mb-6">
            Reads, <br/> Researches <br/> & <span className="text-[#7ED957]">Resources</span>
          </h1>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto md:mx-0">
            Discover insights, tips, and stories about nutrition, wellness, and sustainable living from our team of experts.
          </p>
        </div>
        <div className="w-full md:w-1/3 mt-6 sm:mt-8 md:mt-0 flex justify-center">
          
        </div>
      </section>

      {/* Blog Grid */}
      <section className="bg-white py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 xl:px-24">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
              Latest Articles
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4">
              Stay informed with our latest research, tips, and insights on nutrition and wellness.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {blogs.map((post) => (
              <Link
                href={`/blogs/${post.slug}`}
                key={post._id}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2 border border-gray-100"
              >
                {/* Blog Image */}
                <div className="relative h-48 sm:h-56 lg:h-64 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Blog Content */}
                <div className="p-4 sm:p-6">
                  {/* Meta Information */}
                  <div className="flex items-center justify-between text-xs sm:text-sm text-gray-500 mb-3">
                    <span>{new Date(post.date).toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}</span>
                    <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                      {post.readTime}
                    </span>
                  </div>

                  {/* Title */}
                  <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 group-hover:text-[#7ED957] transition-colors duration-300 line-clamp-2">
                    {post.title}
                  </h2>

                  {/* Excerpt */}
                  <p className="text-sm sm:text-base text-gray-600 line-clamp-3 mb-4 leading-relaxed">
                    {post.excerpt}
                  </p>

                  {/* Read More */}
                  <div className="flex items-center text-[#7ED957] font-semibold group-hover:text-green-700 transition-colors duration-300">
                    Read More
                    <svg 
                      className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-300" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="bg-gradient-to-b from-gray-50 to-white py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 xl:px-24">
        <div className="w-full">
          <div className="bg-white rounded-2xl sm:rounded-3xl shadow-lg p-6 sm:p-8 md:p-12 text-center">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
              Stay Updated with Our Latest Articles
            </h3>
            <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8 max-w-2xl mx-auto px-4">
              Get the latest insights on nutrition, wellness, and sustainable living delivered straight to your inbox.
            </p>
            <form onSubmit={handleSubmit} className="max-w-lg mx-auto">
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7ED957] focus:border-transparent text-sm sm:text-base"
                  disabled={isSubmitting}
                />
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="px-4 sm:px-6 py-2 sm:py-3 bg-[#7ED957] text-white font-semibold rounded-lg hover:bg-green-700 transition-colors duration-300 text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Subscribing..." : "Subscribe"}
                </button>
              </div>
              
              {/* Message Display */}
              {message && (
                <div className={`mt-4 p-3 rounded-lg text-sm ${
                  isSuccess 
                    ? 'bg-green-50 text-green-700 border border-green-200' 
                    : 'bg-red-50 text-red-700 border border-red-200'
                }`}>
                  {message}
                </div>
              )}
              
              <p className="text-xs sm:text-sm text-gray-500 mt-3 sm:mt-4">
                No spam, unsubscribe at any time.
              </p>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
