"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FaCheckCircle, FaPlay, FaEnvelope, FaArrowRight } from "react-icons/fa";

// ============================================================================
// COLOR CONSTANT
// ============================================================================
const PRIMARY_COLOR = "#1C75BC";
const SECONDARY_COLOR = "#0d3b4f";
const ACCENT_COLOR = "#e8a735";
const BG_LIGHT = "#f8f9fa";
const TEXT_DARK = "#2c3e50";

// ============================================================================
// PAGE 1: Hero Image
// ============================================================================
const heroImage = {
  imageUrl: "/1.png",
  alt: "VietnamCredit - Business Information Gateway",
};

// ============================================================================
// PAGE 2: Business Information Section
// ============================================================================
const businessInfoData = {
  heading: "Your Business Information Gateway",
  subheading: "VietnamCredit is the premier business information provider in Vietnam We offer the most accurate and comprehensive credit analysis reports in various industries. We provide business intelligence products that required to manage risk in order to make the most informed business decisions. VietnamCredit has the largest and most precise data set in the industry. Superior data combined with seasoned experts enable us to produce an exceptional product and to be the leader in the field.",
  paragraph: "A leader in the business information & rating servic.",
  paragraph2: "We provide a variety of Financial Supporting Services including Company Reports, Industry Reports, M&A Supporting Services, Collection Services, and B2B Data Support. VietnamCredit's database contains information about 1,740,000 operating SME enterprises in Vietnam. We have been working with over 800,000 company reports of various types by gathering, scanning, processing, analyzing, and interpreting data to support decision makers in business.",
  bulletPoints: [
    "Target the right customers",
    "Quickly evaluate suppliers/vendors",
    "Update industry information and market data",
    "Collect overdue receivables",
    "Eliminate business risks",
    "Support any specific requirements",
  ],
};

// ============================================================================
// PAGE 3: VietnamCredit Offers (Services Cards)
// ============================================================================
const servicesData = {
  heading: "Vietnam Credit Offers",
  subheading: "We provide business information on companies and industries in Vietnam.",
  cards: [
    {
      id: 1,
      title: "Company Reports",
      description: "To equip with you the most up-to-date information about your partners, customers and distributors. Each report will help you negotiate...",
      ctaText: "Learn more",
      imageUrl: "https://vietnamcredit.com.vn/Images/company-report.svg",
    },
    {
      id: 2,
      title: "Industry Introduction",
      description: "provides data and analysis of the current situation as well as of makes future forecasts of every economic sector in Vietnam. With the aid of ...",
      ctaText: "Learn more",
      imageUrl: "https://vietnamcredit.com.vn/Images/industry-report.svg",
    },
    {
      id: 3,
      title: "Due Diligence Reports",
      description: "is detailed investigation of a business or an individual before a transaction takes place, or a cooperation is offered. The report provides the most accurate ...",
      ctaText: "Learn more",
      imageUrl: "https://vietnamcredit.com.vn/Images/due-diligence-report-icon.svg",
    },
    {
      id: 4,
      title: "Debt Collection Services",
      description: "With 22 years of experience in dealing with financial responsibilities, our collection services help both creditor & debtor settle their payment disputes in amicable ways. This service is full supported by our comprehensive financial data system...",
      ctaText: "Learn more",
      imageUrl: "https://vietnamcredit.com.vn/Images/debt-collection-report.svg",
    },
    {
      id: 5,
      title: "Sales & Marketing Solution",
      description: "Based on the huge data base of more than 1.2 million businesses operating in Vietnam, VietnamCredit decides to offer Sales and Marketing Data product which assists you in...",
      ctaText: "Learn more",
      imageUrl: "https://vietnamcredit.com.vn/Images/sale-marketing-report.svg",
    },
  ],
};

// ============================================================================
// PAGE 4: Why VietnamCredit Section
// ============================================================================
const whyVietnamCreditData = {
  heading: "Why VietnamCredit",
  paragraph: "Over the past 20 years, VietnamCredit has made attempts to provide customers with the best and most accurate company reports based on customer needs.",
  bulletPoints: [
    "Provide information on 1.240.000 Vietnamese enterprises in one click",
    "Prepare diverse report types to meet various demands",
    "Update industry and market data",
    "Collect overdue receivables",
    "Support decision making",
    "Prepare reports for specific requirements",
  ],
  imageUrl: "https://vietnamcredit.com.vn/Images/why-vietnamcredit.svg",
  alt: "VietnamCredit expertise",
};

// ============================================================================
// PAGE 5: Video Section
// ============================================================================
const videoSectionData = {
  heading: "VIDEO Introduction of VietnamCredit products and purchase's method",
  subheading: "Why VietnamCredit",
  videoTitle: "Video Buying Guide Products VietnamCredit",
  videoUrl: "https://www.youtube.com/embed/7_RCp5whBS0?autoplay=1", // Replace with actual video URL
  rightImages: [
    { id: 1, title: "Why VietnamCredit", imageUrl: "https://vietnamcredit.com.vn/Images/Introduction.png" },
    { id: 2, title: "Video Buying Guide", imageUrl: "https://vietnamcredit.com.vn/Images/Buying.png" },
  ],
};

// ============================================================================
// PAGE 6: News/Blog Section
// ============================================================================
const newsData = {
  heading: "CafeCredit",
  articles: [
    {
      id: 1,
      title: "Background check services in Vietnam",
      date: "Wednesday 25, 02 2026",
      description: "As Vietnam continues its rapid economic and social transformation, the...",
      imageUrl: "https://vietnamcredit.com.vn/Media/Background-check.jpg",
    },
    {
      id: 2,
      title: "How to Find and Understand Company Financial Information in Vietnam",
      date: "Saturday 07, 02 2026",
      description: "Access to reliable company financial information is essential for investors,...",
      imageUrl: "https://vietnamcredit.com.vn/Media/Credit-Ratings.jpg",
    },
    {
      id: 3,
      title: "Vietnam's Credit Ratings Industry at a Turning Point",
      date: "Monday 22, 12 2025",
      description: "Vietnam's credit ratings industry is entering a decisive phase as the country...",
      imageUrl: "https://vietnamcredit.com.vn/Media/Credit-Ratings.jpg",
    },
  ],
};

// ============================================================================
// PAGE 7: Newsletter Subscription
// ============================================================================
const newsletterData = {
  heading: "Let us be your information advisor",
  subheading: "Join our newsletter and we will send you a link download our responsive website",
  placeholder: "Enter your email address",
  buttonText: "Subscribe",
};

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function HomePage() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 3000);
      setEmail("");
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: BG_LIGHT }}>

      {/* ===== PAGE 1: Hero Image ===== */}
      <div className="w-full">
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.alt}
          width={1920}
          height={600}
          className="w-full h-auto object-cover"
          priority
        />
      </div>

      {/* ===== PAGE 2: Business Information Section ===== */}
      <section className="py-20" style={{ backgroundColor: "white" }}>
        <div className="px-8 max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-4xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>
              {businessInfoData.heading}
            </h1>
            <p className="text-[18px] text-blue-800 w-full ">
              {businessInfoData.subheading}
            </p>
            <div className="w-20 h-1 mx-auto mt-4 rounded-full" style={{ backgroundColor: ACCENT_COLOR }}></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Side - Text */}
            <div className="p-2 shadow">
              <p className="text-blue-700 text-3xl leading-relaxed mb-6">{businessInfoData.paragraph}</p>
              <p className="text-gray-700 leading-relaxed">{businessInfoData.paragraph2}</p>
            </div>
            {/* Right Side - Bullet Points */}
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-2xl font-semibold mb-6" style={{ color: PRIMARY_COLOR }}>
                Key Benefits
              </h3>
              <ul className="space-y-4">
                {businessInfoData.bulletPoints.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <FaCheckCircle className="mt-1 flex-shrink-0" style={{ color: ACCENT_COLOR }} />
                    <span className="text-blue-500">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PAGE 3: VietnamCredit Offers (Services Cards) ===== */}
      <section className="py-20" style={{ backgroundColor: BG_LIGHT }}>
        <div className="px-8 max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>
              {servicesData.heading}
            </h2>
            <p className="text-lg text-gray-600">{servicesData.subheading}</p>
            <div className="w-20 h-1 mx-auto mt-4 rounded-full" style={{ backgroundColor: ACCENT_COLOR }}></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.cards.map((card) => (
              <div
                key={card.id}
                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group cursor-pointer"
              >
                <div className="h-48 overflow-hidden">
                  <Image
                    src={card.imageUrl}
                    alt={card.title}
                    width={400}
                    height={200}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2" style={{ color: PRIMARY_COLOR }}>
                    {card.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">{card.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PAGE 4: Why VietnamCredit Section ===== */}
      <section className="py-20" style={{ backgroundColor: "white" }}>
        <div className="px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Image */}
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <Image
                src={whyVietnamCreditData.imageUrl}
                alt={whyVietnamCreditData.alt}
                width={600}
                height={450}
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Right Side - Text */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>
                {whyVietnamCreditData.heading}
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">{whyVietnamCreditData.paragraph}</p>
              <ul className="space-y-3">
                {whyVietnamCreditData.bulletPoints.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <FaCheckCircle className="mt-1 flex-shrink-0" style={{ color: ACCENT_COLOR }} />
                    <span className="text-gray-700">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PAGE 5: Video Section ===== */}
      <section className="py-20" style={{ backgroundColor: BG_LIGHT }}>
        <div className="px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Side - Video */}
            <div>
              <h3 className="text-xl font-semibold mb-4" style={{ color: PRIMARY_COLOR }}>
                {videoSectionData.heading}
              </h3>
              <div className="relative rounded-xl overflow-hidden shadow-xl">
                <div className="relative pb-[56.25%] h-0">
                  <iframe
                    src={videoSectionData.videoUrl}
                    title={videoSectionData.videoTitle}
                    className="absolute top-0 left-0 w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            </div>
            {/* Right Side - Two Images */}
            <div>
              <h3 className="text-xl font-semibold mb-4" style={{ color: PRIMARY_COLOR }}>
                {videoSectionData.subheading}
              </h3>
              <div className="space-y-6">
                {videoSectionData.rightImages.map((item) => (
                  <div key={item.id} className="rounded-xl overflow-hidden shadow-md">
                    <Image
                      src={item.imageUrl}
                      alt={item.title}
                      width={500}
                      height={200}
                      className="w-full h-auto object-cover"
                    />
                    <div className="p-4 bg-white">
                      <p className="font-semibold text-center" style={{ color: PRIMARY_COLOR }}>
                        {item.title}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PAGE 6: News/Blog Section ===== */}
      <section className="py-20" style={{ backgroundColor: "white" }}>
        <div className="px-8 max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>
              {newsData.heading}
            </h2>
            <div className="w-20 h-1 mx-auto mt-4 rounded-full" style={{ backgroundColor: ACCENT_COLOR }}></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsData.articles.map((article) => (
              <div
                key={article.id}
                className="bg-gray-50 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group"
              >
                <div className="h-48 overflow-hidden">
                  <Image
                    src={article.imageUrl}
                    alt={article.title}
                    width={400}
                    height={200}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <p className="text-sm text-gray-400 mb-2">{article.date}</p>
                  <h3 className="text-lg font-bold mb-3 line-clamp-2" style={{ color: PRIMARY_COLOR }}>
                    {article.title}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-3">{article.description}</p>
                  <button className="mt-4 font-semibold text-sm inline-flex items-center gap-1 group-hover:gap-2 transition-all" style={{ color: ACCENT_COLOR }}>
                    Read More →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PAGE 7: Newsletter Subscription ===== */}
      <section className="py-20" style={{ backgroundColor: PRIMARY_COLOR }}>
        <div className="px-8 max-w-7xl mx-auto">
          <div className="text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{newsletterData.heading}</h2>
            <p className="text-lg mb-8 opacity-90">{newsletterData.subheading}</p>

            <form onSubmit={handleSubscribe} className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={newsletterData.placeholder}
                  className="w-full pl-12 pr-4 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#e8a735]"
                  required
                />
              </div>
              <button
                type="submit"
                className="px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
                style={{ backgroundColor: ACCENT_COLOR, color: PRIMARY_COLOR }}
              >
                {subscribed ? "Subscribed!" : newsletterData.buttonText}
                {!subscribed && <FaArrowRight size={14} />}
              </button>
            </form>

            {subscribed && (
              <p className="mt-4 text-sm text-green-200">Thank you for subscribing! Check your email for the download link.</p>
            )}
          </div>
        </div>
      </section>

    </div>
  );
}