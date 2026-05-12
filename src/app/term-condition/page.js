import React from 'react';
import PageHeader from '@/components/PageHeader';

export const metadata = {
  title: 'Terms & Conditions | VietnamCredit',
  description: 'Read the terms and conditions for using VietnamCredit services.',
};

const TermsPage = () => {
  return (
    <main className="min-h-screen bg-gray-50">
      <PageHeader title="Terms & Conditions" />
      
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-12 prose prose-blue max-w-none">
          <p className="text-gray-500 text-sm mb-8 italic">Last Updated: May 2013</p>
          
          <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Acceptance of Terms</h2>
          <p className="text-gray-600 mb-6">
            By accessing and using this website, you agree to be bound by these Terms and Conditions. 
            If you do not agree with any part of these terms, you must not use our services.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Use of Services</h2>
          <p className="text-gray-600 mb-6">
            Our business information and credit reports are intended for professional use. 
            The information provided is for internal decision-making purposes and should not be redistributed 
            without prior written consent from VietnamCredit.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Accuracy of Information</h2>
          <p className="text-gray-600 mb-6">
            While we strive for 100% accuracy, our reports are based on available data from various sources. 
            VietnamCredit does not guarantee the absolute accuracy or completeness of the information provided 
            and shall not be liable for any losses resulting from decisions based on our reports.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Intellectual Property</h2>
          <p className="text-gray-600 mb-6">
            All content on this website, including reports, designs, and software, is the property of VietnamCredit 
            and is protected by international copyright laws.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Limitation of Liability</h2>
          <p className="text-gray-600 mb-6">
            VietnamCredit shall not be liable for any indirect, incidental, or consequential damages 
            arising out of the use or inability to use our services.
          </p>

          <div className="mt-12 pt-8 border-t border-gray-100 text-center">
            <p className="text-gray-500">For more information, please contact our legal department at <a href="mailto:legal@vietnamcredit.com.vn" className="text-brand-blue underline">legal@vietnamcredit.com.vn</a></p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default TermsPage;
