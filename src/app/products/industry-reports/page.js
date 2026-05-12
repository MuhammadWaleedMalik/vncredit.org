import React from 'react';
import PageHeader from '@/components/PageHeader';
import { FaChartLine, FaArrowRight, FaBookOpen } from 'react-icons/fa';

export const metadata = {
  title: 'Vietnam Industry Reports | VietnamCredit',
  description: 'In-depth market research and industry analysis reports for Vietnam.',
};

const IndustryReportsPage = () => {
  const reports = [
    { title: "Vietnam Logistics Industry Report 2024", date: "Jan 2024", price: "$500" },
    { title: "Vietnam Banking Sector Analysis", date: "Dec 2023", price: "$750" },
    { title: "E-commerce Trends in Vietnam", date: "Feb 2024", price: "$400" },
    { title: "Real Estate Market Outlook", date: "Nov 2023", price: "$600" },
    { title: "Vietnam Energy & Power Sector", date: "Oct 2023", price: "$900" },
    { title: "Automotive Industry Growth", date: "Mar 2024", price: "$550" }
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      <PageHeader title="Vietnam Industry Reports" />
      
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Market Forecasts & Sectoral Deep-Dives</h2>
            <p className="text-gray-600">
              Stay ahead of the curve with our professional industry reports. Our analysts combine 
              quantitative data with qualitative insights to provide a holistic view of each sector.
            </p>
          </div>
          <div className="flex gap-4">
            <button className="px-6 py-3 bg-white border border-gray-200 rounded-xl font-bold text-gray-700 hover:bg-gray-50 transition-all">Latest</button>
            <button className="px-6 py-3 bg-brand-blue text-white rounded-xl font-bold hover:bg-[#0056b3] transition-all">Popular</button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reports.map((report, i) => (
            <div key={i} className="bg-white rounded-3xl p-8 shadow-xl shadow-gray-200/50 border border-gray-100 flex flex-col hover:shadow-2xl transition-all group">
              <div className="w-14 h-14 bg-brand-blue/5 rounded-xl flex items-center justify-center text-2xl text-brand-blue mb-6 group-hover:bg-brand-blue group-hover:text-white transition-all">
                <FaBookOpen />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2 leading-tight group-hover:text-brand-blue transition-colors">{report.title}</h3>
              <div className="flex items-center justify-between mt-auto pt-8">
                <div className="text-sm text-gray-400">
                  <span className="font-medium text-gray-600">{report.date}</span>
                </div>
                <div className="flex items-center gap-2 text-brand-blue font-bold">
                  <span>{report.price}</span>
                  <FaArrowRight size={14} />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 p-12 bg-white rounded-[3rem] border-4 border-brand-blue/5 text-center">
          <FaChartLine className="text-6xl text-brand-blue/20 mx-auto mb-6" />
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Can't find the specific report you need?</h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Our research team can perform custom market studies tailored to your specific requirements 
            and business goals.
          </p>
          <button className="px-12 py-5 bg-brand-blue text-white font-bold rounded-2xl shadow-xl shadow-brand-blue/20 hover:scale-105 transition-all">
            Request Custom Research
          </button>
        </div>
      </div>
    </main>
  );
};

export default IndustryReportsPage;
