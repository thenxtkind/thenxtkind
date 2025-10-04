import ProductImages from "@/components/ProductImages";
import { wixClientServer } from "@/lib/wixClientServer";
import { notFound } from "next/navigation";
import DOMPurify from "isomorphic-dompurify";

type tParams = Promise<{ slug: string }>;

// Define subscription plan interface
interface SubscriptionPlan {
  _id: string;
  name?: string;
  billingCycle?: string;
  price?: {
    amount: number;
  };
}

const SinglePage = async ({ params }: { params: tParams }) => {
  const { slug } = await params;
  const wixClient = await wixClientServer();

  const products = await wixClient.products
    .queryProducts()
    .eq("slug", slug)
    .find();

  if (!products.items[0]) {
    return notFound();
  }

  const product = products.items[0];

  // Check for subscription options (Wix supports pricing plans for subscriptions)
  // Note: pricingPlans might not be available in the current Wix SDK version
  // This is a placeholder for future subscription functionality
  const hasSubscriptionOption = false; // (product as any).pricingPlans && (product as any).pricingPlans.length > 0;
  const subscriptionPlans: SubscriptionPlan[] = []; // (product as any).pricingPlans || [];

  return (
    <div className="min-h-screen bg-gray-50 pt-20 sm:pt-24">
      {/* Breadcrumb Navigation */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <span>Products</span>
            <span>/</span>
            <span className="text-gray-900 font-medium">{product.name}</span>
          </div>
        </div>
      </div>

      {/* Hero Section - Material Design Card */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Product Images */}
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                <ProductImages items={product?.media?.items || []} />
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              <div className="text-right">
                <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-2">
                  {product.name ? product.name.split(' ').slice(0, -1).join(' ') : 'Product'}
                </h1>
                <h1 className="text-8xl lg:text-9xl font-bold text-gray-900 leading-tight">
                  {product.name ? product.name.split(' ').slice(-1)[0] : 'Name'}
                </h1>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-4xl lg:text-5xl font-bold text-[#7ED957]">
                    ₹{Number(product.priceData?.discountedPrice || product.priceData?.price || 0).toFixed(2)}
                  </span>
                  <p className="text-lg text-gray-600 leading-relaxed font-bold">
                    25g of complete plant-based <br/> protein per serving
                  </p>
                </div>
              </div>

              {/* Product Details Section */}
              <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-gray-900">Product Details</h3>
                  
                  {/* Product Specifications */}
                  <div className="bg-white rounded-xl p-4 border border-gray-200">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-[#7ED957] mb-1">25g</div>
                        <div className="text-sm text-gray-600">Protein per serving</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-[#7ED957] mb-1">25+</div>
                        <div className="text-sm text-gray-600">Vitamins & Minerals</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-[#7ED957] mb-1">0g</div>
                        <div className="text-sm text-gray-600">Added Sugar</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-[#7ED957] mb-1">100%</div>
                        <div className="text-sm text-gray-600">Plant-Based</div>
                      </div>
                    </div>
                  </div>

                  {/* Purchase Options */}
                  <div className="bg-white rounded-xl p-4 border border-gray-200">
                    <h4 className="font-medium text-gray-900 mb-3">Available on</h4>
                    <div className="flex items-center justify-center space-x-6">
                      {/* Amazon Icon */}
                      <a 
                        href="https://www.amazon.in/s?k=nxtkind" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex flex-col items-center space-y-2 hover:scale-105 transition-transform duration-200"
                      >
                        <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                          <svg className="w-6 h-6 text-orange-600" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M23.27 6.5c-.15-.15-.4-.15-.55 0l-1.2 1.2c-.15.15-.15.4 0 .55l.8.8c.15.15.4.15.55 0l1.2-1.2c.15-.15.15-.4 0-.55l-.8-.8zM20.5 8.5l-1.2 1.2c-.15.15-.15.4 0 .55l.8.8c.15.15.4.15.55 0l1.2-1.2c.15-.15.15-.4 0-.55l-.8-.8z"/>
                          </svg>
                        </div>
                        <span className="text-sm font-medium text-gray-700">Amazon</span>
                      </a>

                      {/* Blinkit Icon */}
                      <a 
                        href="https://blinkit.com/search?q=nxtkind" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex flex-col items-center space-y-2 hover:scale-105 transition-transform duration-200"
                      >
                        <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                          <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                          </svg>
                        </div>
                        <span className="text-sm font-medium text-gray-700">Blinkit</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Product Description */}
              {product.additionalInfoSections && (
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-gray-900">About This Product</h3>
                  <div className="prose prose-lg max-w-none">
                    {product.additionalInfoSections.map((section) => (
                      <div key={section.title} className="text-gray-700 leading-relaxed">
                        {section.title === "shortDesc" && (
                          <div
                            className="text-base"
                            dangerouslySetInnerHTML={{
                              __html: DOMPurify.sanitize(section.description || ""),
                            }}
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      </section>



      {/* CTA Section */}
      <section className="bg-gradient-to-r from-green-600 to-green-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Ready to Experience the Difference?
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
            Join thousands of hustlers who have transformed their nutrition with NXTKIND&apos;s scientifically formulated products.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="https://www.amazon.in/s?k=nxtkind" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-8 py-4 bg-white text-green-600 font-semibold rounded-xl hover:bg-gray-100 transition-colors duration-300 text-lg shadow-lg"
            >
              Shop on Amazon
            </a>
            <a 
              href="https://blinkit.com/search?q=nxtkind" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-green-600 transition-colors duration-300 text-lg"
            >
              Shop on Blinkit
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SinglePage;
