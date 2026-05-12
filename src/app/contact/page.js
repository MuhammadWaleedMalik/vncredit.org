"use client";

import { useState } from "react";

// ============================================================================
// COLOR CONSTANT
// ============================================================================
const PRIMARY_COLOR = "#1a5f7a";
const ACCENT_COLOR = "#e8a735";
const BG_LIGHT = "#f8f9fa";

// ============================================================================
// PAGE 1 & 2: Hero Images
// ============================================================================
const heroImages = [
  { id: 1, imageUrl: "/c1.png", alt: "VietnamCredit Contact - Get in Touch" },
  { id: 2, imageUrl: "/c2.png", alt: "VietnamCredit Office - Business Information" },
];

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log("Contact form submitted:", formData);
    setIsSubmitting(false);
    setIsSuccess(true);
    setFormData({ fullName: "", email: "", message: "" });
    setTimeout(() => setIsSuccess(false), 3000);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: BG_LIGHT }}>

      {/* ===== PAGE 1 & 2: Hero Images ===== */}
      {heroImages.map((image) => (
        <div key={image.id} className="w-full">
          <img
            src={image.imageUrl}
            alt={image.alt}
            className="w-full h-auto object-cover"
          />
        </div>
      ))}

      {/* ===== PAGE 3: Contact Section ===== */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>
            Contact Us
          </h1>
          <div className="w-20 h-1 mx-auto rounded-full" style={{ backgroundColor: ACCENT_COLOR }}></div>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Get in touch with our team for any inquiries about our business intelligence services
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* Left Side - Office Information */}
          <div className="space-y-8">
            {/* Hanoi Office */}
            <div className="p-6 rounded-2xl" style={{ backgroundColor: "white", boxShadow: "0 4px 20px rgba(0,0,0,0.05)" }}>
              <h3 className="text-xl font-bold mb-3" style={{ color: PRIMARY_COLOR }}>
                Hanoi Office
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Flr 15, LICOGI 13 Building, No. 164 Khuat Duy Tien Street,<br />
                Thanh Xuan District, Hanoi City, Vietnam
              </p>
            </div>

            {/* Ho Chi Minh Office */}
            <div className="p-6 rounded-2xl" style={{ backgroundColor: "white", boxShadow: "0 4px 20px rgba(0,0,0,0.05)" }}>
              <h3 className="text-xl font-bold mb-3" style={{ color: PRIMARY_COLOR }}>
                Ho Chi Minh Office
              </h3>
              <p className="text-gray-600 leading-relaxed">
                12/13 Phan Ke Binh Str., Da Kao Ward, Dist. 1,<br />
                Ho Chi Minh City, Vietnam
              </p>
            </div>

            {/* Contact Details */}
            <div className="p-6 rounded-2xl" style={{ backgroundColor: "white", boxShadow: "0 4px 20px rgba(0,0,0,0.05)" }}>
              <h3 className="text-xl font-bold mb-3" style={{ color: PRIMARY_COLOR }}>
                Email & Phone
              </h3>
              <p className="text-gray-600 mb-2">
                <span className="font-semibold">Email:</span> info@vietnamcredit.com.vn
              </p>
              <p className="text-gray-600">
                <span className="font-semibold">Phone:</span> +84 (24) 6262 0333
              </p>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-bold mb-6" style={{ color: PRIMARY_COLOR }}>
              Send Us a Message
            </h3>

            {isSuccess && (
              <div className="mb-4 p-3 rounded-lg bg-green-100 text-green-700 text-center">
                Thank you! Your message has been sent. We'll get back to you soon.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#1a5f7a] transition"
                  placeholder="Your Name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#1a5f7a] transition"
                  placeholder="email@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#1a5f7a] transition resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-lg font-semibold text-white transition-all duration-300 hover:scale-105 disabled:opacity-50"
                style={{ backgroundColor: PRIMARY_COLOR }}
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>

        {/* ===== MAP SECTION ===== */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold mb-6 text-center" style={{ color: PRIMARY_COLOR }}>
            Find Us on Map
          </h3>
          <div className="w-full h-[400px] rounded-2xl overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1x3723.6733037647297!2d105.800595!3d21.028047!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135ab3e7e5e8b8f%3A0x4e8e5e5e5e5e5e5e!2sHanoi%2C%20Vietnam!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="VietnamCredit Office Location"
            ></iframe>
          </div>
        </div>
      </div>

    </div>
  );
}