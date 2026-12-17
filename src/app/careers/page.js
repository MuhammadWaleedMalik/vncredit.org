import React from 'react';
import PageHeader from '@/components/PageHeader';

export const metadata = {
  title: 'Careers | VietnamCredit',
  description: 'Join the team at VietnamCredit and help us shape the future of business intelligence in Vietnam.',
};

const CareersPage = () => {
  return (
    <main className="min-h-screen bg-gray-50">
      <PageHeader title="Careers" />
      
      <div className="max-w-5xl mx-auto px-4 py-16">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl font-bold text-gray-900">Build Your Future with VietnamCredit</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We are always looking for passionate, innovative, and driven individuals to join our growing team. 
            Discover how you can make an impact.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {[
            { title: 'Work Culture', desc: 'A collaborative and inclusive environment where everyone\'s voice is heard.' },
            { title: 'Growth', desc: 'Continuous learning opportunities and career advancement paths.' },
            { title: 'Impact', desc: 'Work on projects that drive the Vietnamese economy forward.' }
          ].map((item, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-brand-blue mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-8 border-b border-gray-100 bg-gray-50/50">
            <h3 className="text-2xl font-bold text-gray-900">Open Positions</h3>
          </div>
          
          <div className="divide-y divide-gray-100">
            {[
              { title: 'Senior Data Analyst', location: 'Hanoi', type: 'Full-time' },
              { title: 'Business Development Manager', location: 'Ho Chi Minh City', type: 'Full-time' },
              { title: 'Financial Researcher', location: 'Hanoi', type: 'Full-time' },
              { title: 'UI/UX Designer', location: 'Remote/Hanoi', type: 'Full-time' }
            ].map((job, i) => (
              <div key={i} className="p-6 hover:bg-gray-50 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h4 className="text-lg font-bold text-gray-900">{job.title}</h4>
                  <div className="flex gap-4 mt-1 text-sm text-gray-500">
                    <span>{job.location}</span>
                    <span>•</span>
                    <span>{job.type}</span>
                  </div>
                </div>
                <button className="px-6 py-2 border-2 border-brand-blue text-brand-blue font-bold rounded-lg hover:bg-brand-blue hover:text-white transition-all">
                  Apply Now
                </button>
              </div>
            ))}
          </div>

          <div className="p-12 text-center bg-brand-blue/5">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Don't see a perfect match?</h3>
            <p className="text-gray-600 mb-6">Send us your CV anyway at <a href="mailto:contact@vncredit.invalid" className="text-brand-blue font-medium underline">contact@vncredit.invalid</a></p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default CareersPage;
