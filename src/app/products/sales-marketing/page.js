import React from 'react';
import PageHeader from '@/components/PageHeader';
import { FaUsers, FaBullseye, FaChartPie } from 'react-icons/fa';

export const metadata = {
  title: 'Sales & Marketing Solutions | VietnamCredit',
  description: 'Boost your growth with data-driven sales and marketing solutions in Vietnam.',
};

const SalesMarketingPage = () => {
  return (
    <main className="min-h-screen bg-gray-50">
      <PageHeader title="Sales & Marketing Solution" />
      
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Drive Your Growth with Precise Data</h2>
          <p className="text-gray-600 text-lg">
            Identify your target audience and reach them effectively with our curated business databases 
            and market segmentation tools.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: <FaUsers className="text-brand-blue" />,
              title: "Lead Generation",
              desc: "Access verified contact information for key decision-makers across various industries."
            },
            {
              icon: <FaBullseye className="text-brand-blue" />,
              title: "Target Marketing",
              desc: "Segment the market by region, industry, company size, and revenue to find your ideal clients."
            },
            {
              icon: <FaChartPie className="text-brand-blue" />,
              title: "Market Profiling",
              desc: "Understand your competitors and identify white spaces in the Vietnamese market."
            }
          ].map((item, i) => (
            <div key={i} className="bg-white p-12 rounded-[2rem] shadow-xl shadow-gray-200/50 border border-gray-100 flex flex-col items-center text-center">
              <div className="text-5xl mb-6">{item.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{item.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 p-12 bg-gradient-to-br from-brand-blue to-[#0056b3] rounded-[3rem] text-white flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="md:w-2/3">
            <h3 className="text-3xl font-bold mb-4">Ready to expand your pipeline?</h3>
            <p className="text-white/80 text-lg">Get access to our database of 1M+ companies and start growing today.</p>
          </div>
          <button className="px-10 py-5 bg-white text-brand-blue font-bold rounded-2xl hover:bg-gray-100 transition-all shadow-xl">
            Get Started Now
          </button>
        </div>
      </div>
    </main>
  );
};

export default SalesMarketingPage;
