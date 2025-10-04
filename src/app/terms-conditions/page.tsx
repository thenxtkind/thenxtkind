'use client';

import { useState } from 'react';

export default function TermsConditionsPage() {
  const [activeTab, setActiveTab] = useState('introduction');

  const tabs = [
    { id: 'introduction', label: 'Introduction' },
    { id: 'website-owner', label: 'Website Owner & Purpose' },
    { id: 'registration', label: 'User Registration' },
    { id: 'products', label: 'Products & Services' },
    { id: 'conduct', label: 'User Conduct' },
    { id: 'intellectual', label: 'Intellectual Property' },
    { id: 'warranties', label: 'Disclaimer of Warranties' },
    { id: 'liability', label: 'Limitation of Liability' },
    { id: 'disputes', label: 'Dispute Resolution' },
    { id: 'governing', label: 'Governing Law' },
    { id: 'changes', label: 'Changes to Terms' }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'introduction':
        return (
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
              Welcome to NxtKind Private Limited! These Terms and Conditions govern your use of the Nxtkind website, which operates as an e-commerce platform for food products. By accessing or using our website, you agree to be bound by these Terms and Conditions and our Privacy Policy. If you do not agree to these terms, please do not use our website.
            </p>
          </div>
        );
      case 'website-owner':
        return (
          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Website Owner</h3>
              <p className="text-gray-700 leading-relaxed">NxtKind Private Limited</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Website Purpose</h3>
              <p className="text-gray-700 leading-relaxed">Our website serves as an e-commerce platform dedicated to the sale of food and beverage products.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Content Type</h3>
              <p className="text-gray-700 leading-relaxed">The primary content on our website consists of product listings.</p>
            </div>
          </div>
        );
      case 'registration':
        return (
          <div className="space-y-6">
            <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
              To place an order on our website, all users are required to register and create an account.
            </p>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Information We Collect</h3>
              <p className="text-gray-700 leading-relaxed mb-3">During the registration process, we collect the following information:</p>
              <ul className="text-gray-700 leading-relaxed space-y-2 ml-4">
                <li>• Full Name</li>
                <li>• Email Address</li>
                <li>• Mobile Number</li>
                <li>• Shipping and Billing Address</li>
                <li>• Password (secured and encrypted)</li>
              </ul>
              <p className="text-gray-700 leading-relaxed mt-4">
                This information is essential to process your orders, deliver your products efficiently, and provide a personalized user experience.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">User Responsibilities</h3>
              <p className="text-gray-700 leading-relaxed mb-3">By registering, users agree to:</p>
              <ul className="text-gray-700 leading-relaxed space-y-2 ml-4">
                <li>• Provide accurate and up-to-date information</li>
                <li>• Keep their account credentials secure</li>
                <li>• Take full responsibility for all activities carried out through their account</li>
              </ul>
            </div>
            <div>
              <p className="text-gray-700 leading-relaxed">
                We reserve the right to suspend or terminate any account that is found to be in violation of our terms, including providing false information or engaging in unauthorized activity.
              </p>
            </div>
          </div>
        );
      case 'products':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Type of Products</h3>
              <p className="text-gray-700 leading-relaxed">
                NxtKind Private Limited specializes in food and beverage products categorized by FSSAI as Food for Special Dietary Use (FSDU), specifically &quot;meal replacement for weight management and control&quot;.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Specific Disclaimers for NxtKind Meal Replacement Powder</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Nature of the Product</h4>
                  <p className="text-gray-700 leading-relaxed">
                    Users acknowledge that the NxtKind Meal Replacement Powder is a &quot;Proprietary of Food: Food for Special Dietary Use (Meal Replacement for Weight Control/ Management)&quot;.
                  </p>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Important Disclaimers</h4>
                  <ul className="text-gray-700 leading-relaxed space-y-2 ml-4">
                    <li>• <strong>NOT FOR MEDICINAL USE:</strong> This product is NOT FOR MEDICINAL USE</li>
                    <li>• <strong>No Disease Claims:</strong> This product is not meant to diagnose, treat, cure or prevent any disease</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Consultation Requirements</h4>
                  <ul className="text-gray-700 leading-relaxed space-y-2 ml-4">
                    <li>• Adolescents, elderly, pregnant and lactating women or anyone with any medical condition should consult with a healthcare practitioner/nutritionist before taking this product</li>
                    <li>• People with high blood pressure should consult a healthcare professional before using the product, as it contains sodium</li>
                    <li>• Always consult a healthcare practitioner/nutritionist before taking any dietary supplement</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Usage Guidelines</h4>
                  <ul className="text-gray-700 leading-relaxed space-y-2 ml-4">
                    <li>• <strong>Dosage:</strong> 3 scoops (30g each scoop) in 500 ml of water or directed by your healthcare practitioner</li>
                    <li>• <strong>Suitability:</strong> This product is not suitable for infants and children</li>
                    <li>• <strong>Administration:</strong> The product is for oral consumption only</li>
                    <li>• <strong>Allergen Information:</strong> This product is processed in a plant where nut(s) containing products are manufactured</li>
                    <li>• <strong>Storage:</strong> Do not use if the seal is broken or missing. Store below 25°C in a cool and dry place. Keep out of reach of children</li>
                  </ul>
                </div>
                <div>
                  <p className="text-gray-700 leading-relaxed">
                    <strong>FDA Statement:</strong> This statement has not been evaluated by the food and drug administration.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      case 'conduct':
        return (
          <div className="space-y-6">
            <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
              To maintain a secure, respectful, and trustworthy environment for all visitors, we require users of the NXTKIND website to adhere to responsible and lawful behavior at all times.
            </p>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Prohibited Activities</h3>
              <p className="text-gray-700 leading-relaxed mb-3">Users are strictly prohibited from engaging in any of the following activities:</p>
              <ul className="text-gray-700 leading-relaxed space-y-2 ml-4">
                <li>• <strong>Unlawful Use:</strong> Using the website for any activity that violates local, state, national, or international laws or regulations</li>
                <li>• <strong>Offensive Content:</strong> Posting, uploading, or distributing content that is abusive, defamatory, obscene, harassing, hateful, threatening, discriminatory, or otherwise objectionable</li>
                <li>• <strong>Spamming:</strong> Sending unsolicited promotions, advertisements, or repetitive messages via our contact forms, review sections, or any communication channel on the site</li>
                <li>• <strong>Unauthorized Access:</strong> Attempting to gain unauthorized access to user accounts, backend systems, databases, or restricted areas of the site</li>
                <li>• <strong>Malware:</strong> Uploading or distributing viruses, worms, Trojan horses, or any other form of malicious code</li>
                <li>• <strong>Intellectual Property Infringement:</strong> Using, copying, or distributing any content, logos, images, or materials found on the NXTKIND site without prior authorization</li>
                <li>• <strong>Impersonation:</strong> Impersonating any person, brand, or entity, or misrepresenting your affiliation with NXTKIND</li>
                <li>• <strong>Unauthorized Commercial Activity:</strong> Using the website for your own commercial purposes without express written permission</li>
                <li>• <strong>Harassment:</strong> Engaging in behavior that harasses, threatens, or harms NXTKIND staff, customer support agents, or other users</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Reporting Inappropriate Conduct</h3>
              <p className="text-gray-700 leading-relaxed mb-3">
                If you notice any content or behavior that violates these guidelines, we strongly encourage you to report it by contacting our support team at listen@nxtkind.com or using the reporting feature available on the website.
              </p>
              <p className="text-gray-700 leading-relaxed">
                All reports will be reviewed promptly and appropriate action will be taken. NXTKIND reserves the right to terminate access to the website for any user found to be in violation of these terms, without prior notice.
              </p>
            </div>
          </div>
        );
      case 'intellectual':
        return (
          <div>
            <p className="text-gray-700 leading-relaxed text-lg">
              All content on this website—including but not limited to product descriptions, images, videos, logos, trademarks, design elements, and written content—is the property of NXTKIND Private Limited or its content suppliers and is protected by applicable intellectual property laws.
            </p>
            <p className="text-gray-700 leading-relaxed text-lg mt-4">
              You may not reproduce, distribute, modify, display, publish, or use any content from the site without prior written permission from NXTKIND.
            </p>
          </div>
        );
      case 'warranties':
        return (
          <div>
            <p className="text-gray-700 leading-relaxed text-lg mb-4">
              All products and services provided through the NXTKIND website are offered on an &quot;as is&quot; and &quot;as available&quot; basis, without any warranties or guarantees—either express or implied—except as explicitly stated.
            </p>
            <p className="text-gray-700 leading-relaxed text-lg mb-4">We do not warrant that:</p>
            <ul className="text-gray-700 leading-relaxed space-y-2 ml-4">
              <li>• The website will be available uninterrupted or error-free at all times</li>
              <li>• The products will meet your specific expectations or health goals unless clearly defined</li>
              <li>• Any defects will be corrected immediately</li>
            </ul>
          </div>
        );
      case 'liability':
        return (
          <div>
            <p className="text-gray-700 leading-relaxed text-lg mb-4">
              NXTKIND, its founders, employees, agents, or affiliates shall not be liable for any indirect, incidental, special, or consequential damages arising out of or related to the use of this website or the consumption of our products.
            </p>
            <p className="text-gray-700 leading-relaxed text-lg mb-4">This includes but is not limited to:</p>
            <ul className="text-gray-700 leading-relaxed space-y-2 ml-4">
              <li>• Health reactions caused by individual allergies or misuse</li>
              <li>• Delays in delivery</li>
              <li>• Site downtimes or errors</li>
              <li>• Loss of data, profits, or goodwill</li>
            </ul>
            <p className="text-gray-700 leading-relaxed text-lg mt-4">
              Your sole remedy for dissatisfaction with the website or products is to stop using the site and discontinue purchases.
            </p>
          </div>
        );
      case 'disputes':
        return (
          <div>
            <p className="text-gray-700 leading-relaxed text-lg mb-4">
              In the event of a dispute, we encourage customers to first contact our support team at listen@nxtkind.in to attempt an informal resolution.
            </p>
            <p className="text-gray-700 leading-relaxed text-lg">
              If unresolved, all disputes arising under or related to these terms shall be resolved through binding arbitration in accordance with the Arbitration and Conciliation Act, 1996. The arbitration will be conducted in English and the venue will be Bengaluru, India.
            </p>
          </div>
        );
      case 'governing':
        return (
          <div>
            <p className="text-gray-700 leading-relaxed text-lg">
              These Terms and Conditions shall be governed by and construed in accordance with the laws of India, without regard to its conflict of law provisions. All legal proceedings shall be subject to the exclusive jurisdiction of the courts located in Bengaluru, Karnataka.
            </p>
          </div>
        );
      case 'changes':
        return (
          <div>
            <p className="text-gray-700 leading-relaxed text-lg mb-4">
              NXTKIND reserves the right to modify, update, or revise these Terms and Conditions at any time. When changes are made, the &quot;Last Updated&quot; date at the top of this page will be revised accordingly.
            </p>
            <p className="text-gray-700 leading-relaxed text-lg">
              We recommend users review this page periodically. Continued use of the website after any updates constitutes acceptance of the revised Terms.
            </p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="scroll-smooth text-gray-800 font-sans pt-14 sm:pt-16 lg:pt-20">
      {/* Hero Section */}
      <section className="min-h-[50vh] sm:min-h-[40vh] flex flex-col md:flex-row items-center justify-between px-4 sm:px-6 lg:px-8 xl:px-24 bg-gradient-to-r from-gray-50 to-white py-8 sm:py-12 lg:py-16">
        <div className="w-full md:w-2/3 text-center md:text-left py-4 sm:py-6 lg:py-8">
          <h1 className="heading-responsive-1 text-black mb-4 sm:mb-6">
            Terms & Conditions
          </h1>
          <p className="body-responsive-lg text-gray-600 max-w-2xl mx-auto md:mx-0">
            Please read these terms and conditions carefully before using our services.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-white py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 xl:px-24">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <h2 className="heading-responsive-2 text-gray-900 mb-4 sm:mb-6">
              Terms & Conditions
            </h2>
            <p className="subheading-responsive text-gray-600 max-w-3xl mx-auto px-4">
              Comprehensive terms and conditions governing the use of our website and services.
            </p>
          </div>

          {/* Tabs Navigation */}
          <div className="mb-8">
            <div className="flex flex-wrap justify-center gap-2 sm:gap-4">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 sm:px-6 sm:py-3 rounded-full text-sm sm:text-base font-medium transition-colors duration-300 ${
                    activeTab === tab.id
                      ? 'bg-[#7ED957] text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Content Box */}
          <div className="bg-white rounded-2xl sm:rounded-3xl shadow-lg p-6 sm:p-8 md:p-12">
            <div className="prose prose-lg max-w-none">
              {renderContent()}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
