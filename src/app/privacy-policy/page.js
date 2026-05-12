import React from 'react';
import PageHeader from '@/components/PageHeader';

export const metadata = {
  title: 'Privacy Policy | VietnamCredit',
  description: 'Learn how VietnamCredit protects your privacy and handles data.',
};

const PrivacyPage = () => {
  return (
    <main className="min-h-screen bg-gray-50">
      <PageHeader title="Privacy Policy" />
      
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-12 prose prose-blue max-w-none">
          <p className="text-gray-500 text-sm mb-8 italic">Last Updated: May 2013</p>
          
          <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Information We Collect</h2>
          <p className="text-gray-600 mb-6">
            We collect information from you when you register on our site, place an order, or subscribe to our newsletter. 
            This may include your name, email address, phone number, and company details.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">2. How We Use Your Information</h2>
          <p className="text-gray-600 mb-6">
            The information we collect may be used to:
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>Personalize your experience</li>
              <li>Improve our website and services</li>
              <li>Process transactions</li>
              <li>Send periodic emails regarding your orders or other products</li>
            </ul>
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Data Protection</h2>
          <p className="text-gray-600 mb-6">
            We implement a variety of security measures to maintain the safety of your personal information. 
            We use secure servers and all sensitive information is transmitted via Secure Socket Layer (SSL) technology.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Disclosure to Third Parties</h2>
          <p className="text-gray-600 mb-6">
            We do not sell, trade, or otherwise transfer your personally identifiable information to outside parties 
            without your consent, except for trusted third parties who assist us in operating our website and conducting our business.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Cookies</h2>
          <p className="text-gray-600 mb-6">
            We use cookies to help us remember and process the items in your shopping cart and understand your 
            preferences for future visits.
          </p>

          <div className="mt-12 pt-8 border-t border-gray-100 text-center text-gray-500">
            <p>If you have any questions regarding this privacy policy, you may contact us at <a href="mailto:privacy@vietnamcredit.com.vn" className="text-brand-blue underline">privacy@vietnamcredit.com.vn</a></p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default PrivacyPage;
