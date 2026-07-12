import React, { useState } from 'react';
import { 
  Settings as SettingsIcon, User, Building2, Bell, Shield, 
  Globe, Sun, Save, ShieldAlert, KeyRound, EyeOff 
} from 'lucide-react';

import PageHeader from '../components/PageHeader';
import Card, { CardContent } from '../components/Card';
import Input from '../components/Input';
import Select from '../components/Select';
import Button from '../components/Button';
import Toast from '../components/Toast';

export const Settings = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  // Profile states
  const [profileName, setProfileName] = useState('Alex Mercer');
  const [profileEmail, setProfileEmail] = useState('alex.mercer@transitops.com');
  const [profileRole, setProfileRole] = useState('Fleet Director');

  // Company states
  const [companyName, setCompanyName] = useState('TransitOps Logistics Group');
  const [fleetSize, setFleetSize] = useState('25-50 vehicles');
  const [companyAddress, setCompanyAddress] = useState('452 Hudson St, New York, NY 10014');

  // Preferences
  const [language, setLanguage] = useState('en-US');
  const [theme, setTheme] = useState('light');
  const [notifyEmail, setNotifyEmail] = useState(true);
  const [notifyLowFuel, setNotifyLowFuel] = useState(true);
  const [notifyMaintenance, setNotifyMaintenance] = useState(true);

  const handleSave = (e) => {
    e.preventDefault();
    setToast({
      show: true,
      message: 'System settings saved successfully! Modifications are active.',
      type: 'success'
    });
  };

  const tabs = [
    { id: 'profile', label: 'My Profile', icon: User },
    { id: 'company', label: 'Company Info', icon: Building2 },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security & Access', icon: Shield },
  ];

  return (
    <div className="space-y-6">
      {/* Toast Notifier */}
      <Toast
        show={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ ...toast, show: false })}
      />

      <PageHeader
        title="Account Settings"
        description="Configure your personal profile details, notification schedules, and system preferences"
        breadcrumbs={[{ label: 'Settings' }]}
      />

      {/* Tabbed interface container */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Tabs sidebar */}
        <div className="lg:w-1/4 flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible border-b lg:border-b-0 border-slate-100 pb-2 lg:pb-0 gap-1.5 custom-scrollbar">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                flex items-center gap-2.5 px-4 py-3 text-sm font-semibold rounded-xl transition-all whitespace-nowrap
                ${activeTab === tab.id 
                  ? 'bg-brand-blue text-white shadow-md shadow-blue-500/10' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                }
              `}
            >
              <tab.icon size={16} />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab content panel */}
        <div className="flex-1">
          <Card>
            <CardContent className="p-6">
              <form onSubmit={handleSave}>
                
                {/* 1. PROFILE SETTINGS */}
                {activeTab === 'profile' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-base font-bold text-slate-800 mb-1">Director Profile</h3>
                      <p className="text-xs text-slate-400">Your profile picture and account login address</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        label="Full Display Name"
                        id="profileName"
                        value={profileName}
                        onChange={(e) => setProfileName(e.target.value)}
                        required
                      />
                      <Input
                        label="Logins Role / Job Title"
                        id="profileRole"
                        value={profileRole}
                        onChange={(e) => setProfileRole(e.target.value)}
                        required
                      />
                      <Input
                        label="Linked Email Address"
                        id="profileEmail"
                        type="email"
                        value={profileEmail}
                        onChange={(e) => setProfileEmail(e.target.value)}
                        required
                        className="md:col-span-2"
                      />
                    </div>
                  </div>
                )}

                {/* 2. COMPANY INFORMATION */}
                {activeTab === 'company' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-base font-bold text-slate-800 mb-1">Company Specifications</h3>
                      <p className="text-xs text-slate-400">Enterprise billing and logistics center addresses</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        label="Logistics Company Name"
                        id="companyName"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        required
                      />
                      <Select
                        label="Active Fleet Range"
                        id="fleetSize"
                        options={['1-10 vehicles', '11-25 vehicles', '25-50 vehicles', '50+ vehicles']}
                        value={fleetSize}
                        onChange={(e) => setFleetSize(e.target.value)}
                      />
                      <Input
                        label="HQ Corporate Address"
                        id="companyAddress"
                        value={companyAddress}
                        onChange={(e) => setCompanyAddress(e.target.value)}
                        required
                        className="md:col-span-2"
                      />
                    </div>
                  </div>
                )}

                {/* 3. NOTIFICATION SETTINGS & LANGUAGE */}
                {activeTab === 'notifications' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-base font-bold text-slate-800 mb-1">Alerts & System Preferences</h3>
                      <p className="text-xs text-slate-400">Configure language, theme and email reports schedules</p>
                    </div>

                    {/* Preferences options */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 border-b border-slate-100 pb-5">
                      <Select
                        label="Global Display Language"
                        id="language"
                        options={[
                          { value: 'en-US', label: 'English (United States)' },
                          { value: 'es-ES', label: 'Español (España)' },
                          { value: 'fr-FR', label: 'Français (France)' },
                          { value: 'de-DE', label: 'Deutsch (Deutschland)' }
                        ]}
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                        icon={Globe}
                      />
                      <Select
                        label="Dashboard Interface Theme"
                        id="theme"
                        options={[
                          { value: 'light', label: 'Light Mode (Recommended)' },
                          { value: 'dark', label: 'Dark Mode (Visual Architecture)' }
                        ]}
                        value={theme}
                        onChange={(e) => setTheme(e.target.value)}
                        icon={Sun}
                      />
                    </div>

                    {/* Checklist switches */}
                    <div className="space-y-3.5 pt-1">
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Email Broadcasts</h4>
                      <label className="flex items-start gap-3 text-xs select-none cursor-pointer">
                        <input
                          type="checkbox"
                          checked={notifyEmail}
                          onChange={(e) => setNotifyEmail(e.target.checked)}
                          className="h-4.5 w-4.5 rounded border-slate-300 text-brand-blue focus:ring-blue-500 mt-0.5"
                        />
                        <div>
                          <span className="font-bold text-slate-750 block">Weekly Performance Summary Reports</span>
                          <span className="text-slate-400">Email full dispatch logs, mileage efficiency, and cost distributions every Sunday.</span>
                        </div>
                      </label>

                      <label className="flex items-start gap-3 text-xs select-none cursor-pointer">
                        <input
                          type="checkbox"
                          checked={notifyLowFuel}
                          onChange={(e) => setNotifyLowFuel(e.target.checked)}
                          className="h-4.5 w-4.5 rounded border-slate-300 text-brand-blue focus:ring-blue-500 mt-0.5"
                        />
                        <div>
                          <span className="font-bold text-slate-750 block">Low Fuel & Charge Alerts</span>
                          <span className="text-slate-400">Instantly notify control center if a vehicle falls below 15% gasoline or battery levels.</span>
                        </div>
                      </label>

                      <label className="flex items-start gap-3 text-xs select-none cursor-pointer">
                        <input
                          type="checkbox"
                          checked={notifyMaintenance}
                          onChange={(e) => setNotifyMaintenance(e.target.checked)}
                          className="h-4.5 w-4.5 rounded border-slate-300 text-brand-blue focus:ring-blue-500 mt-0.5"
                        />
                        <div>
                          <span className="font-bold text-slate-750 block">Urgent Diagnostics & Workshop Reminders</span>
                          <span className="text-slate-400">Notify control center if any scheduled service task goes overdue by 48 hours.</span>
                        </div>
                      </label>
                    </div>
                  </div>
                )}

                {/* 4. SECURITY & CREDENTIALS */}
                {activeTab === 'security' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-base font-bold text-slate-800 mb-1">Access & Credentials</h3>
                      <p className="text-xs text-slate-400">Modify login passwords or configure two-factor keys</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        label="Current Login Password"
                        id="currentPassword"
                        type="password"
                        placeholder="••••••••"
                      />
                      <div className="hidden md:block" />
                      <Input
                        label="New Password Requirement"
                        id="newPassword"
                        type="password"
                        placeholder="••••••••"
                      />
                      <Input
                        label="Confirm New Password"
                        id="confirmPassword"
                        type="password"
                        placeholder="••••••••"
                      />
                    </div>

                    <div className="border-t border-slate-100 pt-5 flex items-start gap-3">
                      <div className="p-2 bg-amber-50 rounded-xl text-amber-500 flex-shrink-0">
                        <KeyRound size={20} />
                      </div>
                      <div className="text-xs space-y-1">
                        <span className="font-bold text-slate-800 block">Single Sign-On (SSO) Managed Account</span>
                        <p className="text-slate-400 leading-normal">
                          This account is authenticated through your enterprise directory (Okta/ActiveDirectory). Modify password options here only if local directory logins are allowed.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Bottom Save Action */}
                <div className="flex justify-end gap-3 border-t border-slate-100 pt-5 mt-8">
                  <Button variant="outline" type="button" onClick={() => setActiveTab('profile')}>
                    Cancel Changes
                  </Button>
                  <Button variant="primary" type="submit" icon={Save}>
                    Save Settings
                  </Button>
                </div>

              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Settings;
