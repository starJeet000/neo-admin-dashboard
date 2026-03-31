'use client';

import { useState } from 'react';
import { UserCircle, ShieldCheck, BellRing, CheckCircle2, Camera } from 'lucide-react';
import { cn } from '@/lib/utils';

// --- Reusable Animated Toggle Component ---
const Toggle = ({ checked, onChange }: { checked: boolean; onChange: () => void }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    onClick={onChange}
    className={cn(
      "appearance-none relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-purple-600 focus:ring-offset-2",
      checked ? "bg-purple-600" : "bg-gray-200"
    )}
  >
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out",
        checked ? "translate-x-5" : "translate-x-0"
      )}
    />
  </button>
);

export default function SettingsPage() {
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  // Toggle States
  const [notifyInquiry, setNotifyInquiry] = useState(true);
  const [notifyUpdates, setNotifyUpdates] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }, 800);
  };

  return (
    <div className="max-w-4xl mx-auto pb-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Account Settings</h1>
        <p className="text-gray-500 mt-2">Manage your personal profile, security, and preferences.</p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        
        {/* Profile Card */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50 flex items-center gap-2">
            <UserCircle className="w-5 h-5 text-purple-600" />
            <h2 className="text-lg font-semibold text-gray-900">Personal Profile</h2>
          </div>
          
          <div className="p-6">
            {/* Interactive Avatar */}
            <div className="flex items-center gap-5 mb-8">
              <div className="relative w-20 h-20 rounded-full bg-gradient-to-tr from-purple-100 to-purple-50 border-2 border-white shadow-md flex items-center justify-center group cursor-pointer overflow-hidden">
                <span className="text-2xl font-bold text-purple-700">AU</span>
                <div className="absolute inset-0 bg-black/50 hidden group-hover:flex items-center justify-center transition-all">
                  <Camera className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <button type="button" className="text-sm font-medium text-purple-600 hover:text-purple-700 bg-purple-50 px-4 py-2 rounded-lg transition-colors">
                  Upload Photo
                </button>
                <p className="text-xs text-gray-400 mt-2">JPG, GIF or PNG. Max size of 2MB.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">First Name</label>
                <input type="text" defaultValue="Admin" className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Last Name</label>
                <input type="text" defaultValue="User" className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
                <input type="email" defaultValue="admin@neoent.com" className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all" />
              </div>
            </div>
          </div>
        </div>

        {/* Security Card */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-purple-600" />
            <h2 className="text-lg font-semibold text-gray-900">Security</h2>
          </div>
          <div className="p-6">
            <div className="max-w-md">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Change Password</label>
              <input type="password" placeholder="Enter new password..." className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all" />
              <p className="text-xs text-gray-500 mt-2">Leave blank if you do not wish to change your current password.</p>
            </div>
          </div>
        </div>

        {/* Preferences Card */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50 flex items-center gap-2">
            <BellRing className="w-5 h-5 text-purple-600" />
            <h2 className="text-lg font-semibold text-gray-900">Notifications</h2>
          </div>
          <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-gray-900">Booking Inquiries</h3>
                <p className="text-sm text-gray-500 mt-0.5">Receive an email when a new client requests an artist.</p>
              </div>
              <Toggle checked={notifyInquiry} onChange={() => setNotifyInquiry(!notifyInquiry)} />
            </div>
            
            <div className="h-px bg-gray-100 w-full" />
            
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-gray-900">System Updates</h3>
                <p className="text-sm text-gray-500 mt-0.5">Get notified about new dashboard features and maintenance.</p>
              </div>
              <Toggle checked={notifyUpdates} onChange={() => setNotifyUpdates(!notifyUpdates)} />
            </div>
          </div>
        </div>

        {/* Floating Action Bar */}
        <div className="sticky bottom-6 mt-8 flex items-center justify-between bg-white p-4 rounded-2xl border border-gray-200 shadow-lg shadow-gray-200/50">
          <div className="px-2">
            {showSuccess ? (
              <span className="flex items-center gap-2 text-sm font-semibold text-green-600 animate-in slide-in-from-left-2 fade-in duration-300">
                <CheckCircle2 className="w-5 h-5" />
                Preferences updated!
              </span>
            ) : (
              <span className="text-sm text-gray-500">Unsaved changes will be lost.</span>
            )}
          </div>
          
          <button 
            type="submit" 
            disabled={isSaving}
            className="px-12 py-2.5 bg-purple-600 text-white text-sm font-semibold rounded-xl shadow-sm shadow-purple-200 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:opacity-70 transition-all hover:-translate-y-0.5"
          >
            {isSaving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>

      </form>
    </div>
  );
}