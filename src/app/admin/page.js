'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import toast from 'react-hot-toast';
import {
  FiUsers, FiSettings, FiTrash2, FiLogOut, FiShield,
  FiMail, FiPhone, FiMapPin, FiGlobe, FiRefreshCw,
  FiCalendar, FiBriefcase, FiAlertCircle, FiSave,
} from 'react-icons/fi';

export default function AdminDashboard() {
  const { user, logout, loading } = useAuth();
  const router = useRouter();

  const [activeTab, setActiveTab] = useState('users');
  const [users, setUsers] = useState([]);
  const [usersLoading, setUsersLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [config, setConfig] = useState({
    contact_email: '',
    contact_phone: '',
    contact_address: '',
    contact_website: '',
  });
  const [configLoading, setConfigLoading] = useState(true);
  const [savingConfig, setSavingConfig] = useState(false);

  // Redirect if not admin
  useEffect(() => {
    if (!loading && (!user || user.role !== 'admin')) {
      router.replace('/login');
    }
  }, [user, loading, router]);

  const fetchUsers = useCallback(async () => {
    setUsersLoading(true);
    try {
      const res = await fetch('/api/admin/users');
      const data = await res.json();
      if (res.ok) setUsers(data.users);
      else toast.error('Failed to load users');
    } catch {
      toast.error('Error loading users');
    } finally {
      setUsersLoading(false);
    }
  }, []);

  const fetchConfig = useCallback(async () => {
    setConfigLoading(true);
    try {
      const res = await fetch('/api/admin/config');
      const data = await res.json();
      if (res.ok) setConfig((prev) => ({ ...prev, ...data.config }));
    } catch {
      toast.error('Error loading config');
    } finally {
      setConfigLoading(false);
    }
  }, []);

  useEffect(() => {
    if (user?.role === 'admin') {
      fetchUsers();
      fetchConfig();
    }
  }, [user, fetchUsers, fetchConfig]);

  const handleDeleteUser = async (id, name) => {
    if (!confirm(`Delete user "${name}"? This cannot be undone.`)) return;
    setDeletingId(id);
    const toastId = toast.loading('Deleting user...');
    try {
      const res = await fetch('/api/admin/users', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });
      const data = await res.json();
      if (res.ok) {
        setUsers((prev) => prev.filter((u) => u._id !== id));
        toast.success(data.message, { id: toastId });
      } else {
        toast.error(data.error || 'Failed to delete', { id: toastId });
      }
    } catch {
      toast.error('Error deleting user', { id: toastId });
    } finally {
      setDeletingId(null);
    }
  };

  const handleSaveConfig = async (key, value) => {
    setSavingConfig(true);
    const toastId = toast.loading('Saving...');
    try {
      const res = await fetch('/api/admin/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key, value }),
      });
      const data = await res.json();
      if (res.ok) toast.success(data.message, { id: toastId });
      else toast.error(data.error || 'Save failed', { id: toastId });
    } catch {
      toast.error('Error saving config', { id: toastId });
    } finally {
      setSavingConfig(false);
    }
  };

  const handleSaveAllConfig = async () => {
    setSavingConfig(true);
    const toastId = toast.loading('Saving all settings...');
    try {
      await Promise.all(
        Object.entries(config).map(([key, value]) =>
          fetch('/api/admin/config', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ key, value }),
          })
        )
      );
      toast.success('All settings saved!', { id: toastId });
    } catch {
      toast.error('Error saving settings', { id: toastId });
    } finally {
      setSavingConfig(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    toast.success('Logged out successfully');
    router.push('/');
  };

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950">
        <div className="flex flex-col items-center gap-4">
          <svg className="animate-spin w-10 h-10 text-brand-blue" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
          </svg>
          <span className="text-white/60 text-sm">Loading dashboard...</span>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'users', label: 'Users', icon: FiUsers },
    { id: 'settings', label: 'Site Settings', icon: FiSettings },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col min-h-screen fixed top-0 left-0">
        {/* Logo */}
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-blue rounded-xl flex items-center justify-center">
              <FiShield className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-bold text-white text-sm">Admin Panel</p>
              <p className="text-xs text-slate-400">VietnamCredit</p>
            </div>
          </div>
        </div>

        {/* Admin info */}
        <div className="p-4 mx-4 mt-4 bg-slate-800 rounded-2xl border border-slate-700">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-brand-blue to-indigo-600 rounded-full flex items-center justify-center text-sm font-bold">
              A
            </div>
            <div>
              <p className="text-sm font-bold text-white">Admin</p>
              <p className="text-xs text-slate-400 truncate">{user.email}</p>
            </div>
          </div>
        </div>

        {/* Nav tabs */}
        <nav className="flex-1 p-4 space-y-2 mt-4">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all ${
                activeTab === tab.id
                  ? 'bg-brand-blue text-white shadow-lg shadow-brand-blue/25'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              {tab.label}
            </button>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-4">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-400 hover:text-red-400 hover:bg-red-400/10 transition-all"
          >
            <FiLogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 ml-64">
        {/* Header */}
        <div className="bg-slate-900 border-b border-slate-800 px-8 py-5">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-white">
                {activeTab === 'users' ? 'User Management' : 'Site Settings'}
              </h1>
              <p className="text-slate-400 text-sm mt-0.5">
                {activeTab === 'users'
                  ? `${users.length} registered user${users.length !== 1 ? 's' : ''}`
                  : 'Manage site contact information'}
              </p>
            </div>
            {activeTab === 'users' && (
              <button
                onClick={fetchUsers}
                className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-xl text-sm font-medium transition-all border border-slate-700"
              >
                <FiRefreshCw className="w-4 h-4" />
                Refresh
              </button>
            )}
          </div>
        </div>

        <div className="p-8">
          {/* ─── Users Tab ─── */}
          {activeTab === 'users' && (
            <div>
              {usersLoading ? (
                <div className="flex items-center justify-center py-20">
                  <svg className="animate-spin w-8 h-8 text-brand-blue" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                  </svg>
                </div>
              ) : users.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-24 text-slate-500">
                  <FiAlertCircle className="w-12 h-12 mb-4 opacity-50" />
                  <p className="text-lg font-medium">No users registered yet</p>
                  <p className="text-sm mt-1">Users who sign up will appear here</p>
                </div>
              ) : (
                <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-800">
                        <th className="text-left px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">User</th>
                        <th className="text-left px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Email</th>
                        <th className="text-left px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider hidden lg:table-cell">Age</th>
                        <th className="text-left px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider hidden xl:table-cell">Experience</th>
                        <th className="text-left px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider hidden lg:table-cell">Joined</th>
                        <th className="text-right px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((u, i) => (
                        <tr
                          key={u._id}
                          className={`border-b border-slate-800/50 hover:bg-slate-800/40 transition-colors ${i === users.length - 1 ? 'border-0' : ''}`}
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 bg-gradient-to-br from-brand-blue to-indigo-600 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                                {u.name?.charAt(0).toUpperCase() || '?'}
                              </div>
                              <div>
                                <p className="font-semibold text-white text-sm">{u.name}</p>
                                {u.fullName && <p className="text-xs text-slate-400">{u.fullName}</p>}
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-slate-300 text-sm">{u.email}</td>
                          <td className="px-6 py-4 hidden lg:table-cell">
                            {u.age ? (
                              <span className="flex items-center gap-1.5 text-sm text-slate-300">
                                <FiCalendar className="w-3.5 h-3.5 text-slate-500" />
                                {u.age}
                              </span>
                            ) : <span className="text-slate-600 text-sm">—</span>}
                          </td>
                          <td className="px-6 py-4 hidden xl:table-cell">
                            {u.experience ? (
                              <span className="flex items-center gap-1.5 text-sm text-slate-300">
                                <FiBriefcase className="w-3.5 h-3.5 text-slate-500" />
                                {u.experience}
                              </span>
                            ) : <span className="text-slate-600 text-sm">—</span>}
                          </td>
                          <td className="px-6 py-4 text-slate-400 text-sm hidden lg:table-cell">
                            {new Date(u.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                          </td>
                          <td className="px-6 py-4 text-right">
                            <button
                              onClick={() => handleDeleteUser(u._id, u.name)}
                              disabled={deletingId === u._id}
                              className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all disabled:opacity-50"
                              title="Delete user"
                            >
                              {deletingId === u._id ? (
                                <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                                </svg>
                              ) : (
                                <FiTrash2 className="w-4 h-4" />
                              )}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* ─── Settings Tab ─── */}
          {activeTab === 'settings' && (
            <div className="max-w-2xl space-y-6">
              <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-6">
                <h2 className="text-lg font-bold text-white border-b border-slate-800 pb-4">Contact Information</h2>

                {configLoading ? (
                  <div className="flex items-center justify-center py-10">
                    <svg className="animate-spin w-7 h-7 text-brand-blue" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                  </div>
                ) : (
                  <div className="space-y-5">
                    {[
                      { key: 'contact_email', label: 'Contact Email', icon: FiMail, placeholder: 'info@vietnamcredit.com.vn', type: 'email' },
                      { key: 'contact_phone', label: 'Contact Phone', icon: FiPhone, placeholder: '+84 24 3974 3948', type: 'text' },
                      { key: 'contact_address', label: 'Office Address', icon: FiMapPin, placeholder: '164 Khuat Duy Tien, Hanoi', type: 'text' },
                      { key: 'contact_website', label: 'Website URL', icon: FiGlobe, placeholder: 'https://vietnamcredit.com.vn', type: 'url' },
                    ].map(({ key, label, icon: Icon, placeholder, type }) => (
                      <div key={key} className="space-y-2">
                        <label className="text-sm font-bold text-slate-300">{label}</label>
                        <div className="relative">
                          <Icon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
                          <input
                            type={type}
                            value={config[key] || ''}
                            onChange={(e) => setConfig((prev) => ({ ...prev, [key]: e.target.value }))}
                            className="w-full pl-11 pr-5 py-3.5 bg-slate-800 border border-slate-700 rounded-xl text-white text-sm outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 transition-all placeholder:text-slate-600"
                            placeholder={placeholder}
                          />
                        </div>
                      </div>
                    ))}

                    <button
                      onClick={handleSaveAllConfig}
                      disabled={savingConfig}
                      className="w-full flex items-center justify-center gap-2 py-3.5 bg-brand-blue hover:bg-[#0056b3] text-white font-bold rounded-xl transition-all shadow-lg shadow-brand-blue/20 disabled:opacity-60 disabled:cursor-not-allowed mt-2"
                    >
                      {savingConfig ? (
                        <>
                          <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                          </svg>
                          Saving...
                        </>
                      ) : (
                        <>
                          <FiSave className="w-5 h-5" />
                          Save All Settings
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>

              {/* Admin Credentials Info */}
              <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-5">
                <div className="flex items-start gap-3">
                  <FiShield className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-amber-300">Admin Credentials</p>
                    <p className="text-xs text-amber-400/80 mt-1">
                      Admin email and password are stored in the <code className="bg-amber-400/20 px-1.5 py-0.5 rounded text-amber-300">.env.local</code> file.
                      Update <code className="bg-amber-400/20 px-1.5 py-0.5 rounded text-amber-300">ADMIN_EMAIL</code> and <code className="bg-amber-400/20 px-1.5 py-0.5 rounded text-amber-300">ADMIN_PASSWORD</code> to change them.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
