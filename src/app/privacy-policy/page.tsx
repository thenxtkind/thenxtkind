'use client';

import { useState } from 'react';

export default function PrivacyPolicyPage() {
  const [activeTab, setActiveTab] = useState('introduction');

  const tabs = [
    { id: 'introduction', label: 'Introduction' },
    { id: 'information', label: 'Information We Collect' },
    { id: 'usage', label: 'How We Use Information' },
    { id: 'sharing', label: 'Information Sharing' },
    { id: 'security', label: 'Data Security' },
    { id: 'cookies', label: 'Cookies & Tracking' },
    { id: 'third-party', label: 'Third-Party Links' },
    { id: 'children', label: 'Children\'s Privacy' },
    { id: 'changes', label: 'Policy Changes' },
    { id: 'contact', label: 'Contact Us' }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'introduction':
        return (
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
              NxtKind Private Limited (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting the privacy of our users. This Privacy Policy describes how we collect, use, process, and disclose your information when you access or use our website (www.nxtkind.com) and services. By using our website, you agree to the collection and use of your information in accordance with this policy.
            </p>
          </div>
        );
      case 'information':
        return (
          <div className="space-y-6">
            <p className="text-gray-700 leading-relaxed text-base sm:text-lg mb-6">
              We collect various types of information from and about you to provide and improve our services.
            </p>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Information You Provide to Us</h3>
              <p className="text-gray-700 leading-relaxed mb-3">When you register for an account, place an order, or interact with our services, you may provide us with personal information, including:</p>
              <ul className="text-gray-700 leading-relaxed space-y-2">
                <li>• <strong>Contact Information:</strong> Full Name, Email Address, Mobile Number</li>
                <li>• <strong>Shipping & Billing Information:</strong> Shipping Address, Billing Address</li>
                <li>• <strong>Account Credentials:</strong> Password (stored securely and encrypted)</li>
                <li>• <strong>Communication Data:</strong> Information you provide when contacting our customer support, sending feedback, or participating in surveys</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Information We Collect Automatically</h3>
              <ul className="text-gray-700 leading-relaxed space-y-2">
                <li>• <strong>Usage Data:</strong> Information about how you access and use the website, such as your browsing patterns, pages viewed, time spent on pages, and referring URLs</li>
                <li>• <strong>Device Information:</strong> Your IP address, browser type, operating system, device type, and unique device identifiers</li>
                <li>• <strong>Cookies and Tracking Technologies:</strong> We use cookies and similar tracking technologies to track activity on our service and hold certain information</li>
              </ul>
            </div>
          </div>
        );
      case 'usage':
        return (
          <div className="space-y-4">
            <p className="text-gray-700 leading-relaxed text-base sm:text-lg mb-6">
              We use the information we collect for various purposes, including:
            </p>
            <ul className="text-gray-700 leading-relaxed space-y-3">
              <li>• <strong>To Process Orders and Deliver Products:</strong> To manage your purchases, process payments, deliver products to your specified address, and provide order confirmations and updates</li>
              <li>• <strong>To Manage Your Account:</strong> To create and maintain your user account, verify your identity, and provide access to your order history</li>
              <li>• <strong>To Provide Customer Support:</strong> To respond to your inquiries, provide assistance, and resolve issues related to your orders or account</li>
              <li>• <strong>To Personalize Your Experience:</strong> To tailor product recommendations, content, and offers based on your preferences and purchase history</li>
              <li>• <strong>For Marketing and Promotions:</strong> To send you updates, newsletters, promotional materials, and special offers (you can opt-out of marketing communications at any time)</li>
              <li>• <strong>For Website Improvement and Analytics:</strong> To monitor and analyze website usage, perform data analysis, improve website functionality, and develop new features and services</li>
              <li>• <strong>For Security and Fraud Prevention:</strong> To protect the security and integrity of our website, prevent fraudulent transactions, and detect and address security breaches</li>
              <li>• <strong>For Legal and Regulatory Compliance:</strong> To comply with applicable laws, regulations, legal processes, and governmental requests</li>
            </ul>
          </div>
        );
      case 'sharing':
        return (
          <div>
            <p className="text-gray-700 leading-relaxed text-lg mb-6">
              We may share your personal information with third parties only in the following circumstances:
            </p>
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Third-Party Service Providers</h3>
                <p className="text-gray-700 leading-relaxed mb-3">We share information with trusted third-party partners who perform services on our behalf, such as:</p>
                <ul className="text-gray-700 leading-relaxed space-y-2">
                  <li>• <strong>Logistics Partners:</strong> For shipping and delivery of your orders</li>
                  <li>• <strong>Payment Gateways:</strong> To process your payments securely</li>
                  <li>• <strong>IT and Infrastructure Providers:</strong> For hosting, data storage, and website maintenance</li>
                  <li>• <strong>Analytics Providers:</strong> To help us understand website usage</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Other Circumstances</h3>
                <ul className="text-gray-700 leading-relaxed space-y-2">
                  <li>• <strong>Business Transfers:</strong> In the event of a merger, acquisition, sale of assets, or bankruptcy, your personal information may be transferred as part of the transaction</li>
                  <li>• <strong>Legal Requirements:</strong> We may disclose your information if required to do so by law, in response to a subpoena, court order, or other legal process</li>
                  <li>• <strong>With Your Consent:</strong> We may share your information with third parties when we have your explicit consent to do so</li>
                </ul>
              </div>
            </div>
          </div>
        );
      case 'security':
        return (
          <div>
            <p className="text-gray-700 leading-relaxed text-lg">
              We implement reasonable security measures to protect your personal information from unauthorized access, 
              alteration, disclosure, or destruction. These measures include encryption, firewalls, and secure socket layer technology (SSL). However, no method of transmission over the Internet or electronic storage is 100% secure. Therefore, while we strive to use commercially acceptable means to protect your personal information, we cannot guarantee its absolute security.
            </p>
          </div>
        );
      case 'cookies':
        return (
          <div>
            <p className="text-gray-700 leading-relaxed text-lg mb-4">
              We use cookies and similar tracking technologies to enhance your browsing experience, analyze website traffic, and understand where our visitors are coming from.
            </p>
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">What are Cookies?</h3>
                <p className="text-gray-700 leading-relaxed">
                  Cookies are small data files placed on your device. They help us remember your preferences, keep you logged in, and provide relevant content.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Cookie Management</h3>
                <p className="text-gray-700 leading-relaxed">
                  You have the option to accept or refuse cookies. Most web browsers automatically accept cookies, but you can usually modify your browser setting to decline cookies if you prefer. However, if you choose to decline cookies, you may not be able to use some portions of our Service.
                </p>
              </div>
            </div>
          </div>
        );
      case 'third-party':
        return (
          <div>
            <p className="text-gray-700 leading-relaxed text-lg">
              Our website may contain links to other websites that are not operated by us. If you click on a third-party link, you will be directed to that third party&apos;s site. We strongly advise you to review the Privacy Policy of every site you visit. We have no control over and assume no responsibility for the content, privacy policies, or practices of any third-party sites or services.
            </p>
          </div>
        );
      case 'children':
        return (
          <div>
            <p className="text-gray-700 leading-relaxed text-lg">
              Our website and products are not intended for individuals under the age of 18. We do not knowingly collect personally identifiable information from anyone under the age of 18. If you are a parent or guardian and you are aware that your child has provided us with personal data, please contact us. If we become aware that we have collected personal data from children without verification of parental consent, we take steps to remove that information from our servers.
            </p>
          </div>
        );
      case 'changes':
        return (
          <div>
            <p className="text-gray-700 leading-relaxed text-lg">
              We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the &quot;Last Updated&quot; date at the top of this Privacy Policy. You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.
            </p>
          </div>
        );
      case 'contact':
        return (
          <div>
            <p className="text-gray-700 leading-relaxed text-lg mb-4">
              If you have any questions about this Privacy Policy, please contact us:
            </p>
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="text-gray-700 leading-relaxed">
                <strong>By email:</strong> listen@nxtkind.in
              </p>
            </div>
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
            Privacy Policy
          </h1>
          <p className="body-responsive-lg text-gray-600 max-w-2xl mx-auto md:mx-0">
            Your privacy is important to us. Learn how we collect, use, and protect your information.
          </p>
        </div>
        
      </section>

      {/* Main Content */}
      <section className="bg-white py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 xl:px-24">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <h2 className="heading-responsive-2 text-gray-900 mb-4 sm:mb-6">
              Privacy Policy
            </h2>
            <p className="subheading-responsive text-gray-600 max-w-3xl mx-auto px-4">
              Comprehensive information about how we handle your personal data and protect your privacy.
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
