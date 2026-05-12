import Link from 'next/link';

const Logo = () => (
  <div className="flex flex-col gap-2 text-white">
    <div className="flex items-center gap-2">
      <div className="relative w-12 h-12 flex items-center justify-center">
        <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-white stroke-[3]">
          <path d="M50 10 L90 50 L50 90 L10 50 Z" />
          <path d="M50 25 L80 50 L50 75 L20 50 Z" />
          <circle cx="50" cy="50" r="8" className="fill-white" />
        </svg>
      </div>
      <div className="flex flex-col leading-tight">
        <span className="text-3xl font-bold tracking-tight">
          Vietnam<span className="text-white/90">€</span>redit
        </span>
        <span className="text-xs uppercase tracking-widest text-white/80">Trustworthy Insights</span>
      </div>
    </div>
  </div>
);

const SocialIcon = ({ type }) => {
  const icons = {
    facebook: "M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z",
    twitter: "M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z",
    linkedin: "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z M2 9h4v12H2z M4 2a2 2 0 11-4 0 2 2 0 014 0z",
    skype: "M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z",
    phone: "M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z",
    email: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z M22 6l-10 7L2 6"
  };

  return (
    <div className="w-10 h-10 border border-white/40 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer group">
      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d={icons[type]} />
      </svg>
    </div>
  );
};

const Footer = () => {
  return (
    <footer className="bg-brand-blue text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Column 1 */}
          <div className="space-y-6">
            <Logo />
            <div className="space-y-4 text-sm text-white/90 leading-relaxed">
              <p>Address 1: Flr 15, LICOGI 13 Building, No. 164 Khuat Duy Tien Street, Thanh Xuan District, Hanoi City, Vietnam</p>
              <p>Address 2: 12/13 Phan Ke Binh Str., Da Kao Ward, Dist. 1, Ho Chi Minh City, Vietnam</p>
              <p className="pt-4 border-t border-white/20">VIETNAMCREDIT.,JSC. Business Registration No. 0106170315 issued by Hanoi DPI on May 6th, 2013</p>
            </div>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="text-lg font-bold mb-6">COMPANY</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/news" className="hover:underline">CafeCredit</Link></li>
              <li><Link href="/about-us" className="hover:underline">About Us</Link></li>
              <li><Link href="/contact" className="hover:underline">Contact Us</Link></li>
              <li><Link href="/careers" className="hover:underline">Careers</Link></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h3 className="text-lg font-bold mb-6">LEGAL</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/term-condition" className="hover:underline">Terms & Conditions</Link></li>
              <li><Link href="/privacy-policy" className="hover:underline">Privacy Policy</Link></li>
              <li><Link href="/claims-assistance" className="hover:underline">Claims Assistance</Link></li>
              <li><Link href="/faqs" className="hover:underline">FAQs</Link></li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h3 className="text-lg font-bold mb-6">CONNECT</h3>
            <div className="grid grid-cols-3 gap-4 w-fit">
              <SocialIcon type="facebook" />
              <SocialIcon type="twitter" />
              <SocialIcon type="linkedin" />
              <SocialIcon type="skype" />
              <SocialIcon type="phone" />
              <SocialIcon type="email" />
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/20 flex flex-col md:flex-row items-center justify-center gap-8">
          <div className="flex items-center gap-8 opacity-90 grayscale hover:grayscale-0 transition-all">
            {/* Trust Badges Mockup */}
            <div className="bg-white/10 px-4 py-2 rounded flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-[8px] font-bold">GeoTrust</div>
              <span className="text-xs font-bold italic">GeoTrust</span>
            </div>
            <div className="bg-white/10 px-4 py-2 rounded flex items-center gap-2">
              <svg className="w-6 h-6 text-cyan-400" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L3 7v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-9-5zm-1 14l-4-4 1.41-1.41L11 13.17l5.59-5.59L18 9l-7 7z"/></svg>
              <div className="flex flex-col leading-none">
                <span className="text-[10px] font-bold">DMCA</span>
                <span className="text-[8px] uppercase">Protected</span>
              </div>
            </div>
            <div className="bg-white/10 px-4 py-2 rounded flex items-center gap-2">
               <div className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center">
                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeWidth="3"/></svg>
               </div>
               <div className="flex flex-col leading-none">
                 <span className="text-[8px] font-bold">ĐÃ THÔNG BÁO</span>
                 <span className="text-[8px]">BỘ CÔNG THƯƠNG</span>
               </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
