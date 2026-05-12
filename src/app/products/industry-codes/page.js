import React from 'react';
import PageHeader from '@/components/PageHeader';
import { FaHashtag, FaSearch, FaInfoCircle } from 'react-icons/fa';

export const metadata = {
  title: 'Vietnam Industry Codes | VietnamCredit',
  description: 'Understand the Vietnam Standard Industrial Classification (VSIC) codes.',
};

const IndustryCodesPage = () => {
  return (
    <main className="min-h-screen bg-gray-50">
      <PageHeader title="Vietnam Industry Codes" />
      
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="bg-white rounded-[2.5rem] shadow-xl border border-gray-100 p-12 md:p-16 mb-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6 text-brand-blue font-bold">
              <FaInfoCircle size={24} />
              <span>VSIC Classification System</span>
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-8 leading-tight">Navigating the Vietnam Standard Industrial Classification</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-10">
              The Vietnam Standard Industrial Classification (VSIC) is a system of codes used to classify business 
              establishments by their main economic activity. Understanding these codes is essential for 
              regulatory compliance and accurate market analysis.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="text" placeholder="Search for VSIC codes..." className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-blue/20 outline-none" />
              </div>
              <button className="px-8 py-4 bg-brand-blue text-white font-bold rounded-xl shadow-lg shadow-brand-blue/20">
                Search Code
              </button>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {[
            { 
              code: "Section A", 
              title: "Agriculture, Forestry and Fishing", 
              desc: "Includes the exploitation of vegetable and animal natural resources." 
            },
            { 
              code: "Section C", 
              title: "Manufacturing", 
              desc: "Includes the physical or chemical transformation of materials into new products." 
            },
            { 
              code: "Section J", 
              title: "Information and Communication", 
              desc: "Includes the production and distribution of information and cultural products." 
            }
          ].map((item, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 flex flex-col h-full">
              <div className="inline-block w-fit px-3 py-1 bg-brand-blue text-white text-xs font-bold rounded-md mb-4">
                {item.code}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed flex-grow">{item.desc}</p>
              <button className="mt-6 text-brand-blue font-bold text-sm flex items-center gap-2 hover:gap-3 transition-all">
                View Full Category →
              </button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export default IndustryCodesPage;
