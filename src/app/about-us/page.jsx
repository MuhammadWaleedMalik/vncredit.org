"use client";

import Image from "next/image";

// ============================================================================
// COLOR CONSTANT
// ============================================================================
const PRIMARY_COLOR = "#1C75BC";
const SECONDARY_COLOR = "#0d3b4f";
const ACCENT_COLOR = "#e8a735";
const BG_LIGHT = "#f8f9fa";
const TEXT_DARK = "#2c3e50";

// ============================================================================
// PAGE 1: Story Section
// ============================================================================
const storyData = {
  heading: "VietnamCredit's Story",
  paragraph1: "VietnamCredit is the trade name of Vietnam Credit Group. A group of financial experts was the first to collect and analyze data on business entities in Vietnam since 1996. The group grew; the data and business information services they offered became more refined and reliable. They worked tirelessly to meet the demands of a growing niche market. Some members of this group eventually became the founders of VietnamCredit.",
  paragraph2: "VietnamCredit is driven by three main objectives: Locate the right businesses. Control risk and promote business cooperation. Make the entire economy more transparent for all participants.",
  paragraph3: "Over the last 25 years, VietnamCredit has grown to be the leader in business information services in Vietnam. We are the largest, oldest, and to be best business information provider in Vietnam. We pursue the values of accuracy and objectivity to enable our customers to make faster and more accurate, informed business decisions. We are committed to maintaining our leadership role through integrity and constant improvement.",
  subheading: "How We Developed",
};

// ============================================================================
// PAGES 2,3,4,5,6: Full Width Images
// ============================================================================
const aboutImages = [
  { id: 1, imageUrl: "/2.png", alt: "VietnamCredit Office - Early Days" },
  { id: 2, imageUrl: "/3.png", alt: "VietnamCredit Team Collaboration" },
  { id: 3, imageUrl: "https://vietnamcredit.com.vn/Images/aboutus/achievement.svg", alt: "VietnamCredit Data Analysis Center" },
  { id: 4, imageUrl: "/4.png", alt: "VietnamCredit Industry Recognition" },
  { id: 5, imageUrl: "/5.png", alt: "VietnamCredit Modern Headquarters" }
  ,
  { id: 6, imageUrl: "/7.png", alt: "VietnamCredit Modern Headquarters" }
  

];

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function AboutPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: BG_LIGHT }}>

      {/* ===== PAGE 1: Story Section ===== */}
      <section className="py-20" style={{ backgroundColor: "white" }}>
        <div className="px-8 max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-3xl lg:text-4xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>
              {storyData.heading}
            </h1>
            <div className="w-20 h-1 mx-auto mt-4 rounded-full" style={{ backgroundColor: ACCENT_COLOR }}></div>
          </div>

          <div className="max-w-4xl mx-auto">
            <p className="text-gray-700 leading-relaxed mb-6 text-lg">
              {storyData.paragraph1}
            </p>
            <p className="text-gray-700 leading-relaxed mb-6 text-lg">
              {storyData.paragraph2}
            </p>
            <p className="text-gray-700 leading-relaxed mb-6 text-lg">
              {storyData.paragraph3}
            </p>

            {/* Subheading with decorative line */}
            <div className="text-center mt-12">
              <h2 className="text-2xl md:text-3xl font-bold inline-block pb-2 border-b-4" style={{ color: PRIMARY_COLOR, borderBottomColor: ACCENT_COLOR }}>
                {storyData.subheading}
              </h2>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PAGES 2-6: Full Width Images ===== */}
      {aboutImages.map((image) => (
        <div key={image.id} className="w-full">
          <Image
            src={image.imageUrl}
            alt={image.alt}
            width={1920}
            height={600}
            className="w-full h-auto object-cover"
            loading="lazy"
          />
        </div>
      ))}

      {/* Call to Action Section */}
      <section className="py-16" style={{ backgroundColor: PRIMARY_COLOR }}>
        <div className="px-8 max-w-7xl mx-auto text-center text-white">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Partner with VietnamCredit Today</h2>
          <p className="text-lg mb-6 opacity-90">
            Join thousands of businesses that trust VietnamCredit for reliable business intelligence and credit information
          </p>
          <button
            className="px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
            style={{ backgroundColor: ACCENT_COLOR, color: PRIMARY_COLOR }}
            onClick={() => window.location.href = "/contact"}
          >
            Contact Us →
          </button>
        </div>
      </section>

    </div>
  );
}