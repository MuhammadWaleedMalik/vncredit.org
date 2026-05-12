export const metadata = {
  title: 'Admin Dashboard - VietnamCredit',
  description: 'Admin control panel for VietnamCredit',
};

// Admin pages have their own full-screen layout (no site Header/Footer)
export default function AdminLayout({ children }) {
  return <>{children}</>;
}
