import { science } from "@/data/data";

export default function SciencePage() {
  return (
    <div className="scroll-smooth text-gray-800 font-sans pt-14 sm:pt-16 lg:pt-20">
      {/* Hero Section */}
      <section className="min-h-[50vh] sm:min-h-[40vh] flex flex-col md:flex-row items-center justify-between px-4 sm:px-6 lg:px-8 xl:px-24 py-8 sm:py-12 lg:py-16">
        <div className="w-full md:w-2/3 text-center md:text-left py-4 sm:py-6 lg:py-8">
          <h1 className="text-12xl sm:text-8xl md:text-10xl lg:text-12xl xl:text-12xl font-bold leading-tight mb-4 sm:mb-6">
            The Nxt <br/> <span className="text-[#7ED957]">Formula</span>
          </h1>
          <p className="body-responsive-lg text-gray-600 max-w-2xl mx-auto md:mx-0">
            Discover the clinical precision and scientific formulation that makes NXTKIND more than just a supplement—it&apos;s nutrition engineered for performance.
          </p>
        </div>
        
      </section>

      {/* Main Science Content */}
      <section className="bg-white py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 xl:px-24">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <h2 className="heading-responsive-2 text-gray-900 mb-4 sm:mb-6">
              Evidence-Based Formulation
            </h2>
            <p className="subheading-responsive text-gray-600 max-w-3xl mx-auto px-4">
              Every ingredient in NXTKIND is backed by clinical research and carefully selected for its proven benefits.
            </p>
          </div>

          <div className="bg-white rounded-2xl sm:rounded-3xl shadow-lg p-6 sm:p-8 md:p-12 mb-8 sm:mb-12 lg:mb-16">
            <div className="prose prose-lg max-w-none">
              <div className="whitespace-pre-line text-gray-700 leading-relaxed text-base sm:text-lg">
                {science.content}
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* CTA Section */}
      <section className="bg-gradient-to-r from-[#7ED957] to-green-600 text-white py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 xl:px-24">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="heading-responsive-2 mb-4 sm:mb-6">
            Experience the Science of Nutrition
          </h2>
          <p className="subheading-responsive mb-6 sm:mb-8 max-w-3xl mx-auto px-4">
            Join thousands who have transformed their health with NXTKIND&apos;s scientifically formulated meal replacement system.
          </p>
          <button className="px-6 sm:px-8 py-3 sm:py-4 bg-white text-[#7ED957] font-bold rounded-full hover:bg-gray-100 transition-colors duration-300 text-base sm:text-lg">
            Try NXTKIND Today
          </button>
        </div>
      </section>
    </div>
  );
}
