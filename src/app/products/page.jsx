'use client';

import React from 'react';
import PageHeader from '@/components/PageHeader';
import Link from 'next/link';
import { 
  FaBuilding, 
  FaIndustry, 
  FaSearchPlus, 
  FaBullseye, 
  FaListUl, 
  FaHashtag, 
  FaChartBar 
} from 'react-icons/fa';

const ProductsPage = () => {
  const products = [
    {
      title: "Company Reports",
      desc: "Comprehensive credit analysis and risk assessment for Vietnamese enterprises.",
      icon: <FaBuilding />,
      href: "/products/company-reports"
    },
    {
      title: "Industry Introduction",
      desc: "In-depth market trends, competitive landscape, and growth forecasts.",
      icon: <FaIndustry />,
      href: "/products/industry-introduction"
    },
    {
      title: "Due Diligence Reports",
      desc: "Comprehensive investigation for M&A and partnership decisions.",
      icon: <FaSearchPlus />,
      href: "/products/due-diligence"
    },
    {
      title: "Sales & Marketing Solution",
      desc: "Data-driven tools to identify and reach your target market effectively.",
      icon: <FaBullseye />,
      href: "/products/sales-marketing"
    },
    {
      title: "List Companies",
      desc: "Access the most comprehensive directory of companies operating in Vietnam.",
      icon: <FaListUl />,
      href: "/products/list-companies"
    },
    {
      title: "Vietnam Industry Codes",
      desc: "Navigate the Vietnam Standard Industrial Classification (VSIC) system.",
      icon: <FaHashtag />,
      href: "/products/industry-codes"
    },
    {
      title: "Vietnam Industry Reports",
      desc: "Professional research and forecasts for Vietnam's key economic sectors.",
      icon: <FaChartBar />,
      href: "/products/industry-reports"
    }
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      <PageHeader title="Our Products & Services" />
      
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Comprehensive Business Intelligence</h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            From company credit reporting to industry-wide market research, VietnamCredit offers 
            the most accurate and up-to-date data for your business needs in Vietnam.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, i) => (
            <Link 
              key={i} 
              href={product.href}
              className="bg-white p-8 rounded-3xl shadow-lg shadow-gray-200/50 border border-gray-100 flex flex-col hover:-translate-y-2 hover:shadow-2xl hover:border-brand-blue/30 transition-all duration-300 group"
            >
              <div className="w-16 h-16 bg-brand-blue/5 rounded-2xl flex items-center justify-center text-3xl text-brand-blue mb-6 group-hover:bg-brand-blue group-hover:text-white transition-all">
                {product.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-brand-blue transition-colors">
                {product.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">
                {product.desc}
              </p>
              <span className="text-brand-blue font-bold text-sm flex items-center gap-2">
                Learn More 
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-20 p-12 bg-white rounded-[3rem] border border-gray-100 shadow-xl flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Expert Consultation</h3>
            <p className="text-gray-600 text-lg">
              Not sure which product is right for you? Our experts are here to help you choose 
               the best solutions for your business objectives.
            </p>
          </div>
          <Link 
            href="/contact" 
            className="px-10 py-5 bg-brand-blue text-white font-bold rounded-2xl shadow-xl shadow-brand-blue/20 hover:scale-[1.02] transition-all"
          >
            Contact an Expert
          </Link>
        </div>
      </div>
    </main>
  );
};

export default ProductsPage;