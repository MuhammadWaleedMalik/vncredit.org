import React from 'react';
import PageHeader from '@/components/PageHeader';
import { FaChartBar, FaGlobe, FaLightbulb } from 'react-icons/fa';

export const metadata = {
  title: 'Industry Introduction | VietnamCredit',
  description: 'Overview of industry sectors and market analysis in Vietnam.',
};

const IndustryIntroPage = () => {
  return (
    <main className="min-h-screen bg-gray-50">
      <PageHeader title="Industry Introduction" />
      
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Deep Insights into Vietnam's Key Sectors</h2>
          <p className="text-gray-600 text-lg">
            We provide specialized research and analysis across 20+ major industries, helping you understand 
            market dynamics, competitive landscapes, and growth potential.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {[
            { 
              icon: <FaChartBar className="text-4xl text-brand-blue" />, 
              title: "Market Sizing", 
              desc: "Accurate assessments of market volume, value, and historical trends." 
            },
            { 
              icon: <FaGlobe className="text-4xl text-brand-blue" />, 
              title: "Sector Overviews", 
              desc: "Comprehensive summaries of industry structure, regulations, and key players." 
            },
            { 
              icon: <FaLightbulb className="text-4xl text-brand-blue" />, 
              title: "Opportunity Analysis", 
              desc: "Identification of emerging trends and potential investment opportunities." 
            }
          ].map((item, i) => (
            <div key={i} className="text-center space-y-4">
              <div className="w-20 h-20 bg-white rounded-full shadow-lg flex items-center justify-center mx-auto border border-gray-100">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900">{item.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-white rounded-3xl p-12 shadow-xl border border-gray-100">
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-brand-blue">Key Industries We Cover</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  "Manufacturing", "Retail & Consumer", "Financial Services", 
                  "Real Estate", "Aviation", "Energy", "Agriculture", "Technology"
                ].map((ind, i) => (
                  <div key={i} className="flex items-center gap-2 text-gray-700">
                    <span className="w-2 h-2 bg-brand-blue rounded-full"></span>
                    {ind}
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gray-50 rounded-2xl p-8 flex items-center justify-center">
              <p className="text-gray-500 italic text-center">
                "Our industry reports have helped over 500 international firms successfully navigate the Vietnamese market."
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default IndustryIntroPage;
