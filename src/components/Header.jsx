'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import toast from 'react-hot-toast';
import { FiLogOut, FiUser, FiShield } from 'react-icons/fi';

const Logo = () => (
  <div className="flex items-center gap-2 text-white">
    <div className="relative w-10 h-10 flex items-center justify-center">
      <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-white stroke-[3]">
        <path d="M50 10 L90 50 L50 90 L10 50 Z" />
        <path d="M50 25 L80 50 L50 75 L20 50 Z" />
        <circle cx="50" cy="50" r="8" className="fill-white" />
      </svg>
    </div>
    <div className="flex flex-col leading-tight">
      <span className="text-2xl font-bold tracking-tight">
        Vietnam<span className="text-white/90">€</span>redit
      </span>
      <span className="text-[10px] uppercase tracking-widest text-white/80">Trustworthy Insights</span>
    </div>
  </div>
);

const Header = () => {
  const { user, logout, loading } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    toast.success('Logged out successfully. See you soon!');
    router.push('/');
  };

  return (
    <header className="bg-brand-blue text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 h-24 flex items-center justify-between">
        <div className="flex items-center gap-12">
          <Link href="/">
            <Logo />
          </Link>

          <nav className="hidden md:flex items-center gap-8 font-medium">
            <Link href="/" className="nav-link active">VietnamCredit</Link>
            <Link href="/about-us" className="nav-link">About Us</Link>
            <div className="group relative">
              <button className="nav-link flex items-center gap-1 py-8">
                Products
                <svg className="w-4 h-4 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="absolute top-full left-0 w-72 bg-white rounded-b-xl shadow-2xl border-t-4 border-brand-blue opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 overflow-hidden">
                <div className="flex flex-col py-2">
                  {[
                    { label: "Company Reports", href: "/products/company-reports" },
                    { label: "Industry Introduction", href: "/products/industry-introduction" },
                    { label: "Due Diligence Reports", href: "/products/due-diligence" },
                    { label: "Sales & Marketing Solution", href: "/products/sales-marketing" },
                    { label: "List Companies", href: "/products/list-companies" },
                    { label: "Vietnam Industry Codes", href: "/products/industry-codes" },
                    { label: "Vietnam Industry Reports", href: "/products/industry-reports" },
                  ].map((item, i) => (
                    <Link
                      key={i}
                      href={item.href}
                      className="px-6 py-4 text-gray-700 hover:bg-brand-blue/5 hover:text-brand-blue font-semibold transition-colors border-b border-gray-50 last:border-0"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <Link href="/news" className="nav-link">CafeCredit</Link>
            <Link href="/contact" className="nav-link">Contact Us</Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          {/* Auth Section */}
          {!loading && (
            <div className="hidden lg:flex items-center gap-3 border-r border-white/20 pr-6">
              {user ? (
                <>
                  {user.role === 'admin' ? (
                    <Link
                      href="/admin"
                      className="flex items-center gap-2 bg-white/15 hover:bg-white/25 transition-all px-4 py-2 rounded-xl text-sm font-bold border border-white/20"
                    >
                      <FiShield className="w-4 h-4 text-brand-orange" />
                      Dashboard
                    </Link>
                  ) : (
                    <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-xl border border-white/20">
                      <div className="w-7 h-7 bg-brand-orange rounded-full flex items-center justify-center">
                        <FiUser className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-sm font-bold">{user.name}</span>
                    </div>
                  )}
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 text-sm font-bold text-white/80 hover:text-white transition-colors px-3 py-2 rounded-xl hover:bg-white/10"
                  >
                    <FiLogOut className="w-4 h-4" />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link href="/login" className="text-sm font-bold hover:text-white/80 transition-colors">
                    Login
                  </Link>
                  <Link
                    href="/signup"
                    className="px-5 py-2.5 bg-white text-brand-blue rounded-xl text-sm font-bold hover:bg-white/90 transition-all shadow-lg shadow-black/10"
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          )}

          {/* Cart */}
          <Link href="/cart" className="relative group">
            <div className="bg-white/10 p-3 rounded-xl flex items-center justify-center hover:bg-white/20 transition-all border border-white/10">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <div className="absolute -top-1.5 -right-1.5 bg-brand-orange text-brand-blue text-[10px] font-black rounded-full w-5 h-5 flex items-center justify-center border-2 border-brand-blue shadow-lg">
                2
              </div>
            </div>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
