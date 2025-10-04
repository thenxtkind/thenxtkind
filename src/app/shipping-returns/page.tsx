export default function ShippingReturnsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-[#7ED957] via-green-500 to-emerald-600 text-white py-20 sm:py-24 lg:py-32">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 font-league-spartan leading-tight">
            Shipping & <br/>
            <span className="text-white/90">Returns</span>
          </h1>
          <p className="text-lg sm:text-xl lg:text-2xl text-white/90 max-w-3xl mx-auto font-medium">
            Everything you need to know about our shipping and return policies
          </p>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="space-y-12">
          {/* Shipping Information */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 sm:p-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 font-league-spartan">
              Shipping Information
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Free Shipping</h3>
                <p className="text-gray-700 leading-relaxed">
                  We offer free shipping on all orders within India. No minimum order value required.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Delivery Time</h3>
                <p className="text-gray-700 leading-relaxed">
                  Standard delivery: 3-5 business days<br/>
                  Express delivery: 1-2 business days (additional charges apply)
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Shipping Areas</h3>
                <p className="text-gray-700 leading-relaxed">
                  We currently ship to all major cities and towns across India. For remote areas, delivery may take an additional 2-3 days.
                </p>
              </div>
            </div>
          </div>

          {/* Returns Information */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 sm:p-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 font-league-spartan">
              Return Policy
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">30-Day Return Window</h3>
                <p className="text-gray-700 leading-relaxed">
                  You can return any unopened product within 30 days of delivery for a full refund.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Return Conditions</h3>
                <ul className="text-gray-700 leading-relaxed space-y-2">
                  <li>• Product must be unopened and in original packaging</li>
                  <li>• Return request must be initiated within 30 days</li>
                  <li>• Customer is responsible for return shipping costs</li>
                  <li>• Refund will be processed within 5-7 business days</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">How to Return</h3>
                <ol className="text-gray-700 leading-relaxed space-y-2">
                  <li>1. Contact our support team at support@nxtkind.com</li>
                  <li>2. Provide your order number and reason for return</li>
                  <li>3. We&apos;ll provide you with return instructions</li>
                  <li>4. Ship the product back to us</li>
                  <li>5. Receive your refund once we process the return</li>
                </ol>
              </div>
            </div>
          </div>

          {/* Contact Section */}
          <div className="bg-gradient-to-r from-[#7ED957] to-green-500 rounded-3xl p-8 sm:p-12 text-center text-white">
            <div className="max-w-2xl mx-auto">
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 font-league-spartan">
                Need Help?
              </h3>
              <p className="text-lg sm:text-xl text-white/90 mb-6 font-medium">
                Our support team is here to help with any shipping or return questions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <a
                  href="mailto:support@nxtkind.com"
                  className="bg-white text-[#7ED957] px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-50 transition-colors duration-200 shadow-lg"
                >
                  Email Support
                </a>
                <a
                  href="tel:+911234567890"
                  className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-[#7ED957] transition-colors duration-200"
                >
                  Call Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
