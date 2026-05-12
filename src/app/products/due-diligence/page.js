import React from 'react';
import PageHeader from '@/components/PageHeader';
import { FaShieldAlt, FaSearchPlus, FaUserShield } from 'react-icons/fa';

export const metadata = {
  title: 'Due Diligence Reports | VietnamCredit',
  description: 'In-depth due diligence and investigative reports for secure business partnerships.',
};

const DueDiligencePage = () => {
  return (
    <main className="min-h-screen bg-gray-50">
      <PageHeader title="Due Diligence Reports" />
      
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-gray-100 mb-16">
          <div className="grid lg:grid-cols-2">
            <div className="p-12 md:p-16 space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-blue/10 text-brand-blue rounded-full text-xs font-bold uppercase tracking-wider">
                Risk Management
              </div>
              <h2 className="text-4xl font-bold text-gray-900 leading-tight">Identify Risks Before They Become Problems</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Our due diligence reports provide the critical intelligence needed for M&A, joint ventures, and high-value partnerships. 
                We go beyond the paperwork to verify the reputation, financial health, and legal standing of your potential partners.
              </p>
              <button className="px-10 py-4 bg-brand-blue text-white font-bold rounded-xl shadow-lg shadow-brand-blue/20 hover:scale-[1.02] transition-all">
                Request Consultation
              </button>
            </div>
            <div className="bg-brand-blue/5 flex items-center justify-center p-12">
              <FaShieldAlt className="text-[12rem] text-brand-blue/10" />
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {[
            {
              icon: <FaSearchPlus className="text-3xl text-brand-blue" />,
              title: "Financial Due Diligence",
              desc: "Verification of financial statements, tax compliance, and debt obligations."
            },
            {
              icon: <FaUserShield className="text-3xl text-brand-blue" />,
              title: "Reputational Due Diligence",
              desc: "Background checks on key personnel, litigation history, and market reputation."
            }
          ].map((item, i) => (
            <div key={i} className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100 flex gap-6">
              <div className="flex-shrink-0">{item.icon}</div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export default DueDiligencePage;
