import React from 'react';
import PageHeader from '@/components/PageHeader';

export const metadata = {
  title: 'About Us | VietnamCredit',
  description: 'Learn more about VietnamCredit, the leading provider of business information and credit reporting in Vietnam.',
};

const AboutUs = () => {
  return (
    <main className="min-h-screen bg-gray-50">
      <PageHeader title="About Us" />
      
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-12 space-y-8">
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              VietnamCredit was established with the vision of becoming the most trusted provider of business intelligence in Vietnam. 
              We aim to facilitate transparent business transactions and help companies mitigate risks through data-driven insights.
            </p>
          </section>

          <section className="grid md:grid-cols-2 gap-8 py-8 border-t border-b border-gray-100">
            <div>
              <h3 className="text-xl font-semibold text-brand-blue mb-3">Who We Are</h3>
              <p className="text-gray-600 leading-relaxed">
                We are a team of dedicated analysts, data scientists, and industry experts committed to delivering 
                high-quality business reports and credit ratings.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-brand-blue mb-3">What We Do</h3>
              <p className="text-gray-600 leading-relaxed">
                From credit reporting and risk management to market research and industry analysis, we provide 
                comprehensive solutions for businesses of all sizes.
              </p>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900">Our History</h2>
            <p className="text-gray-600 leading-relaxed">
              Founded in 2013, VietnamCredit has grown to become a cornerstone of the Vietnamese financial ecosystem. 
              Over the years, we have analyzed thousands of companies and provided critical insights to international investors, 
              local banks, and government agencies.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our commitment to accuracy and integrity has earned us a reputation as the go-to source for reliable 
              Vietnamese company data.
            </p>
          </section>

          <div className="bg-brand-blue/5 rounded-xl p-6 border border-brand-blue/10">
            <h3 className="text-lg font-semibold text-brand-blue mb-2">Core Values</h3>
            <ul className="grid grid-cols-2 gap-4 text-gray-700">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-brand-blue rounded-full"></span> Integrity
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-brand-blue rounded-full"></span> Transparency
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-brand-blue rounded-full"></span> Accuracy
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-brand-blue rounded-full"></span> Innovation
              </li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
};

export default AboutUs;
