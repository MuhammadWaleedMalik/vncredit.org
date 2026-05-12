import React from 'react';
import PageHeader from '@/components/PageHeader';
import { FaDatabase, FaListUl, FaDownload } from 'react-icons/fa';

export const metadata = {
  title: 'List Companies | VietnamCredit',
  description: 'Access the most comprehensive directory of companies operating in Vietnam.',
};

const ListCompaniesPage = () => {
  return (
    <main className="min-h-screen bg-gray-50">
      <PageHeader title="List Companies" />
      
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-gray-900 leading-tight">Vietnamese Company Directory</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Explore our exhaustive database of registered businesses in Vietnam. Filtered by industry, 
              location, and size, our lists are the gold standard for business directories in the region.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
                <p className="text-3xl font-bold text-brand-blue">1M+</p>
                <p className="text-gray-500 text-sm font-medium">Companies Listed</p>
              </div>
              <div className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
                <p className="text-3xl font-bold text-brand-blue">20+</p>
                <p className="text-gray-500 text-sm font-medium">Industry Sectors</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl border border-gray-100 flex flex-col justify-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Custom List Request</h3>
            <div className="space-y-4">
              <input type="text" placeholder="Your Industry" className="w-full px-6 py-4 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-brand-blue/20" />
              <input type="text" placeholder="Target Region" className="w-full px-6 py-4 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-brand-blue/20" />
              <button className="w-full py-5 bg-brand-blue text-white font-bold rounded-xl shadow-lg shadow-brand-blue/20 hover:bg-[#0056b3] transition-all">
                Check Availability
              </button>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: "Top 500 Enterprises", count: "500 Companies", icon: <FaListUl /> },
            { title: "Exporters Directory", count: "12,000+ Companies", icon: <FaDownload /> },
            { title: "FDI Enterprises", count: "30,000+ Companies", icon: <FaDatabase /> }
          ].map((list, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 flex items-center gap-6 group hover:border-brand-blue transition-all cursor-pointer">
              <div className="w-16 h-16 bg-brand-blue/5 rounded-2xl flex items-center justify-center text-2xl text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-all">
                {list.icon}
              </div>
              <div>
                <h4 className="font-bold text-gray-900">{list.title}</h4>
                <p className="text-gray-500 text-sm">{list.count}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export default ListCompaniesPage;
