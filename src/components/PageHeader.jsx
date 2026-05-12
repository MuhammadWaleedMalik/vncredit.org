import React from 'react';

const PageHeader = ({ title }) => {
  return (
    <div className="bg-gradient-to-r from-brand-blue to-[#0056b3] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 text-center md:text-left">
        <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
          {title}
        </h1>
        <div className="mt-4 w-20 h-1.5 bg-white/30 rounded-full mx-auto md:mx-0"></div>
      </div>
    </div>
  );
};

export default PageHeader;
