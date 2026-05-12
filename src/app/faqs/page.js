import React from 'react';
import PageHeader from '@/components/PageHeader';

export const metadata = {
  title: 'FAQs | VietnamCredit',
  description: 'Frequently asked questions about VietnamCredit services and reports.',
};

const FAQsPage = () => {
  const faqs = [
    {
      q: "What is a VietnamCredit report?",
      a: "A VietnamCredit report is a comprehensive business intelligence document that includes company profile, financial data, credit ratings, and risk assessment for businesses operating in Vietnam."
    },
    {
      q: "How do you source your data?",
      a: "We source our data from various official and private channels, including the Department of Planning and Investment (DPI), Tax Authorities, Customs, and our own proprietary database built over 10+ years."
    },
    {
      q: "How long does it take to get a fresh report?",
      a: "While many reports are available instantly in our database, a fresh 'Investigation Report' typically takes 3-5 business days depending on the complexity of the company."
    },
    {
      q: "Do you provide credit ratings for small businesses?",
      a: "Yes, we provide credit scores and ratings for companies of all sizes, from SMEs to large corporations and state-owned enterprises."
    },
    {
      q: "Can I dispute information in a report?",
      a: "Absolutely. Please visit our Claims Assistance page to learn how to submit a dispute or update your company's information."
    },
    {
      q: "Is my payment information secure?",
      a: "Yes, we use industry-standard SSL encryption and partner with trusted payment gateways to ensure all transactions are 100% secure."
    }
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      <PageHeader title="Frequently Asked Questions" />
      
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="space-y-6">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
              <div className="p-6 md:p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex gap-4">
                  <span className="text-brand-blue font-black text-2xl leading-none">Q.</span>
                  {faq.q}
                </h3>
                <div className="flex gap-4 pl-0 md:pl-10">
                  <p className="text-gray-600 leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center p-12 bg-white rounded-3xl border border-dashed border-gray-200">
          <h3 className="text-xl font-bold text-gray-900 mb-2">Still have questions?</h3>
          <p className="text-gray-600 mb-8">We're here to help you find the information you need.</p>
          <a 
            href="/contact" 
            className="inline-block px-10 py-4 bg-brand-blue text-white font-bold rounded-xl hover:bg-[#0056b3] transition-colors shadow-lg shadow-brand-blue/20"
          >
            Contact Support
          </a>
        </div>
      </div>
    </main>
  );
};

export default FAQsPage;
