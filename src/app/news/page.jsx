"use client";

import Image from "next/image";
import { useState } from "react";
import { FaChevronLeft, FaChevronRight, FaEnvelope, FaArrowRight, FaSearch, FaCalendarAlt } from "react-icons/fa";

// ============================================================================
// COLOR CONSTANT
// ============================================================================
const PRIMARY_COLOR = "#1a5f7a";
const ACCENT_COLOR = "#e8a735";
const BG_LIGHT = "#f8f9fa";

// ============================================================================
// PAGES 1 & 2: Hero Images
// ============================================================================
const heroImages = [
  { id: 1, imageUrl: "/b1.png", alt: "CafeCredit - Credit Information Hub" },
  { id: 2, imageUrl: "/b2.png", alt: "CafeCredit - Business Intelligence" },
];

// ============================================================================
// SEPARATE IMAGES ARRAY - Using Next.js Image with fallback
// ============================================================================
const blogImages = [
  "https://vietnamcredit.com.vn/Media/Background-check.jpg",
  "https://vietnamcredit.com.vn/Media/Credit-Ratings.jpg",
  "https://vietnamcredit.com.vn/Media/Credit-Information.jpg",
  "https://vietnamcredit.com.vn/Media/Amending-the-Securities-Law-Further-adjustments-to-the-corporate-bond-market-01.jpg",
  "https://vietnamcredit.com.vn/Media/Credit-growth-on-track-to-achieve-15-target-for-2024-01.jpg",
  "https://vietnamcredit.com.vn/Media/The-dual-facets-of-Vietnan-airline-industry-A-bright-and-shadowy-picture-04.jpg",
  "https://vietnamcredit.com.vn/Media/VNC-20240903-Sabeco-losing-market-share-in-Vietnam-beer-industry-01.jpg",
  "https://vietnamcredit.com.vn/Media/World-Bank-forecasts-Vietnam-economy-to-grow-by-2024-01.jpg",
  "https://vietnamcredit.com.vn/Media/Vietnamese-retail-giants-return-to-expansion-race-01.jpg",
  "https://vietnamcredit.com.vn/Media/A-new-decree-on-land-prices-01.jpg",
  "https://vietnamcredit.com.vn/Media/Credit-growth-estimated-at-by-June-20-01.jpg",
];

// Fallback image if external images fail to load
const FALLBACK_IMAGE = "/placeholder-image.jpg";

// ============================================================================
// FEATURED POSTS DATA
// ============================================================================
const featuredPosts = [
  { id: 1, title: "Fierce competition in Vietnam's retail market", date: "Wednesday 20, 09 2023", imageIndex: 9 },
  { id: 2, title: "Vietnam's economic overview (2Q2023)", date: "Friday 30, 06 2023", imageIndex: 8 },
  { id: 3, title: "Top 8 listed pharmaceutical companies in Vietnam", date: "Saturday 24, 06 2023", imageIndex: 7 },
  { id: 4, title: "A new decree on land prices", date: "Thursday 04, 07 2024", imageIndex: 10 },
];

// ============================================================================
// BLOG ARTICLES DATA
// ============================================================================
const blogArticlesData = [
  { id: 1, title: "Background check services in Vietnam", date: "Wednesday 25, 02 2026", description: "As Vietnam continues its rapid economic and social transformation, the demand for reliable background check in Vietnam services will only grow. Whether for employment, investment, partnerships, or personal matters, background verification is no longer optional, it is a strategic necessity.", category: "Background Check", imageIndex: 0 },
  { id: 2, title: "How to Find and Understand Company Financial Information in Vietnam", date: "Saturday 07, 02 2026", description: "Access to reliable company financial information is essential for investors, businesses, and financial institutions operating in Vietnam's dynamic market...", category: "Financial Info", imageIndex: 1 },
  { id: 3, title: "Vietnam's Credit Ratings Industry at a Turning Point", date: "Monday 22, 12 2025", description: "Vietnam's credit ratings industry is entering a decisive phase as the country seeks to attract more foreign investment and integrate deeper into global financial markets...", category: "Credit Ratings", imageIndex: 2 },
  { id: 4, title: "OVERVIEW ON CREDIT INFORMATION INDUSTRY", date: "Friday 12, 12 2025", description: "As global credit markets tighten and digital finance accelerates, credit information industry in Vietnam is evolving rapidly to meet new challenges and opportunities...", category: "Credit Industry", imageIndex: 3 },
  { id: 5, title: "Amending the Securities Law: Further adjustments to the corporate bond market?", date: "Saturday 28, 09 2024", description: "After several turbulent events, Vietnam's corporate bond market is undergoing significant regulatory changes to enhance transparency and investor protection...", category: "Securities", imageIndex: 4 },
  { id: 6, title: "Credit growth on track to achieve 15% target for 2024", date: "Monday 23, 09 2024", description: "According to a representative of the State Bank of Vietnam (SBV), credit growth in the banking system has shown positive signs, moving steadily toward the annual target...", category: "Credit Growth", imageIndex: 5 },
  { id: 7, title: "The dual facets of Vietnam's airline industry: A bright and shadowy picture", date: "Friday 13, 09 2024", description: "In the first half of 2024, the aviation sector in Vietnam has experienced both recovery momentum and persistent challenges...", category: "Aviation", imageIndex: 6 },
  { id: 8, title: "Sabeco losing market share in Vietnam's beer industry", date: "Tuesday 03, 09 2024", description: "The Vietnamese beer market is predominantly controlled by four major players: Sabeco, Habeco, Carlsberg, and Heineken...", category: "Beverage Industry", imageIndex: 7 },
  { id: 9, title: "World Bank forecasts Vietnam's economy to grow by 6.1% in 2024", date: "Wednesday 19, 11 2025", description: "The World Bank (WB) has projected that Vietnam's economy will grow by 6.1% in 2024...", category: "Economy", imageIndex: 8 },
  { id: 10, title: "Vietnamese retail giants return to expansion race", date: "Monday 19, 08 2024", description: "After a period of restructuring, major Vietnamese retail corporations are re-entering the expansion race...", category: "Retail", imageIndex: 9 },
  { id: 11, title: "A new decree on land prices", date: "Thursday 04, 07 2024", description: "The Government has just issued Decree No. 71/2024/ND-CP dated June 27, 2024...", category: "Real Estate", imageIndex: 10 },
  { id: 12, title: "Credit growth estimated at 4.17% by June 20", date: "Thursday 27, 06 2024", description: "According to MB Securities, as of June 20, the entire banking system's credit growth had reached approximately 4.17%...", category: "Banking", imageIndex: 5 },
];

// Image Component with error handling
const ImageWithFallback = ({ src, alt, width, height, className }) => {
  const [imgSrc, setImgSrc] = useState(src);
  const [hasError, setHasError] = useState(false);

  // If URL is from external domain, use regular img tag instead of Next.js Image
  const isExternalUrl = src?.startsWith('http');

  if (isExternalUrl) {
    return (
      <img
        src={hasError ? FALLBACK_IMAGE : imgSrc}
        alt={alt}
        className={`w-full h-full object-cover ${className}`}
        onError={() => {
          setHasError(true);
          setImgSrc(FALLBACK_IMAGE);
        }}
        loading="lazy"
      />
    );
  }

  return (
    <Image
      src={hasError ? FALLBACK_IMAGE : imgSrc}
      alt={alt}
      width={width}
      height={height}
      className={`w-full h-full object-cover ${className}`}
      onError={() => {
        setHasError(true);
        setImgSrc(FALLBACK_IMAGE);
      }}
      unoptimized={isExternalUrl}
    />
  );
};

const ITEMS_PER_PAGE = 9;

export default function CafeCreditPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const filteredArticles = blogArticlesData.filter(article =>
    article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    article.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredArticles.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedArticles = filteredArticles.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 3000);
      setEmail("");
    }
  };

  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 7;
    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (currentPage > 3) pages.push("...");
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      for (let i = start; i <= end; i++) pages.push(i);
      if (currentPage < totalPages - 2) pages.push("...");
      pages.push(totalPages);
    }
    return pages;
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: BG_LIGHT }}>

      {/* ===== PAGES 1 & 2: Hero Images ===== */}
      {heroImages.map((image) => (
        <div key={image.id} className="w-full">
          <Image
            src={image.imageUrl}
            alt={image.alt}
            width={1920}
            height={500}
            className="w-full h-auto object-cover"
            priority={image.id === 1}
          />
        </div>
      ))}

      {/* ===== Main Content Section ===== */}
      <section className="py-12" style={{ backgroundColor: BG_LIGHT }}>
        <div className="px-8 max-w-7xl mx-auto">

          {/* Header Text */}
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>
              The Cafe€redit News
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              The CafeCredit blog of VietnamCredit is a multi-dimensional perspective on Credit information in Vietnam.
              You can find important economic news, expert's reviews & opinion in this blog. The most updated business
              and financial news on Vietnam Economy with facts & figures will be covered. Readers are given critical
              information may affect your money while doing business in Vietnam.
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-md mx-auto mb-12">
            <div className="relative">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search news..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#1a5f7a] shadow-sm"
              />
            </div>
          </div>

          {/* Featured Posts Section */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6 pb-2 border-b inline-block" style={{ color: PRIMARY_COLOR, borderBottomColor: ACCENT_COLOR }}>
              Featured posts
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredPosts.map((post) => (
                <div key={post.id} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all cursor-pointer group">
                  <div className="h-40 overflow-hidden">
                    <ImageWithFallback
                      src={blogImages[post.imageIndex]}
                      alt={post.title}
                      width={300}
                      height={160}
                      className="group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-gray-400 mb-2 flex items-center gap-1">
                      <FaCalendarAlt size={10} /> {post.date}
                    </p>
                    <h3 className="font-semibold text-sm line-clamp-2" style={{ color: PRIMARY_COLOR }}>
                      {post.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Stories Section */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-6 pb-2 border-b inline-block" style={{ color: PRIMARY_COLOR, borderBottomColor: ACCENT_COLOR }}>
              Recent Stories
            </h2>
          </div>

          {/* Blog Posts Grid - 3 columns per row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {paginatedArticles.map((article) => (
              <div
                key={article.id}
                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group"
              >
                <div className="h-56 overflow-hidden">
                  <ImageWithFallback
                    src={blogImages[article.imageIndex % blogImages.length]}
                    alt={article.title}
                    width={400}
                    height={250}
                    className="group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <p className="text-sm text-gray-400 mb-2 flex items-center gap-2">
                    <FaCalendarAlt size={12} /> {article.date}
                  </p>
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

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 mt-12 flex-wrap">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className={`w-10 h-10 flex items-center justify-center rounded-lg border transition ${currentPage === 1
                    ? "border-gray-200 text-gray-300 cursor-not-allowed"
                    : "border-gray-300 text-gray-600 hover:border-[#1a5f7a] hover:text-[#1a5f7a]"
                  }`}
              >
                <FaChevronLeft />
              </button>

              {getPageNumbers().map((page, index) => (
                <button
                  key={index}
                  onClick={() => typeof page === "number" && handlePageChange(page)}
                  className={`w-10 h-10 flex items-center justify-center rounded-lg font-medium transition ${currentPage === page
                      ? "text-white"
                      : page === "..."
                        ? "cursor-default text-gray-400"
                        : "text-gray-600 hover:bg-gray-100"
                    }`}
                  style={currentPage === page ? { backgroundColor: PRIMARY_COLOR } : {}}
                  disabled={page === "..."}
                >
                  {page}
                </button>
              ))}

              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={`w-10 h-10 flex items-center justify-center rounded-lg border transition ${currentPage === totalPages
                    ? "border-gray-200 text-gray-300 cursor-not-allowed"
                    : "border-gray-300 text-gray-600 hover:border-[#1a5f7a] hover:text-[#1a5f7a]"
                  }`}
              >
                <FaChevronRight />
              </button>
            </div>
          )}

          {/* Newsletter Section */}
          <div className="mt-16 text-center p-10 rounded-2xl" style={{ backgroundColor: PRIMARY_COLOR }}>
            <h2 className="text-2xl md:text-3xl font-bold mb-3 text-white">Let us be your information advisor</h2>
            <p className="text-white/80 mb-6">Join our newsletter and we will send you a link download our responsive website</p>

            <form onSubmit={handleSubscribe} className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full pl-12 pr-4 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#e8a735]"
                  required
                />
              </div>
              <button
                type="submit"
                className="px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
                style={{ backgroundColor: ACCENT_COLOR, color: PRIMARY_COLOR }}
              >
                {subscribed ? "Subscribed!" : "Subscribe"} {!subscribed && <FaArrowRight size={14} />}
              </button>
            </form>

            {subscribed && (
              <p className="mt-4 text-sm text-green-200">Thank you for subscribing! Check your email for the download link.</p>
            )}
          </div>

        </div>
      </section>

      {/* CSS for line clamp */}
      <style jsx>{`
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
}