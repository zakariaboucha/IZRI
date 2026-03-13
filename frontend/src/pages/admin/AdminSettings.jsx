import { useState, useEffect } from "react";
import BackAxios from "../../api/axios";
import toast from "react-hot-toast";
import LoadingOverlay from "../../components/common/LoadingOverlay";

export default function AdminSettings() {
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState({
    site: {
      name: "IZRIACT",
      email: "contact@izriact.com",
      phone: "+212 600-000-000",
      address: "Casablanca, Morocco",
      description: "Professional e-commerce platform"
    },
    smtp: {
      host: "smtp.gmail.com",
      port: "587",
      username: "your-email@gmail.com",
      password: "",
      encryption: "tls"
    },
    payment: {
      stripe_key: "",
      stripe_secret: "",
      currency: "MAD",
      tax_rate: "20",
      shipping_cost: "30",
      free_shipping_threshold: "500"
    },
    social: {
      facebook: "",
      instagram: "",
      twitter: "",
      linkedin: ""
    },
    features: {
      maintenance_mode: false,
      allow_registration: true,
      email_verification: true,
      notifications: true,
      low_stock_alert: true,
      auto_backup: false
    },
    backup: {
      frequency: "daily",
      retention_days: "30",
      last_backup: null
    }
  });

  const [activeTab, setActiveTab] = useState("site");
  const [showPassword, setShowPassword] = useState(false);

  const tabs = [
    { id: "site", label: "General", icon: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg> },
    { id: "smtp", label: "Mail", icon: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg> },
    { id: "payment", label: "Payments", icon: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg> },
    { id: "social", label: "Socials", icon: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg> },
    { id: "features", label: "Features", icon: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg> },
    { id: "backup", label: "Security", icon: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg> }
  ];

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const response = await BackAxios.get("/api/admin/settings");
      if (response.data) {
        setSettings(response.data);
      }
    } catch (error) {
      console.error("Failed to fetch settings:", error);
      // Use default settings if API fails
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const response = await BackAxios.put("/api/admin/settings", settings);
      toast.success(response.data.message || "Settings saved successfully!");
    } catch (error) {
      console.error("Save error:", error);
      
      let errorMessage = "Failed to save settings";
      
      if (error.response?.data) {
        if (error.response.data.errors) {
          // Validation errors
          const validationErrors = Object.values(error.response.data.errors).flat();
          errorMessage = validationErrors.join(", ");
        } else if (error.response.data.message) {
          // Other error messages
          errorMessage = error.response.data.message;
        } else if (error.response.data.error) {
          errorMessage = error.response.data.error;
        }
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      toast.error(errorMessage);
    } finally {
      setSaving(false);
    }
  };

  const handleInputChange = (category, field, value) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [field]: value
      }
    }));
  };

  const handleBackupNow = async () => {
    setLoading(true);
    try {
      const response = await BackAxios.post("/api/admin/backup");
      toast.success(response.data.message || "Backup created successfully!");
      fetchSettings(); // Refresh to get last backup time
    } catch (error) {
      console.error("Backup error:", error);
      const errorMessage = error.response?.data?.message || error.response?.data?.error || "Failed to create backup";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const testEmailSettings = async () => {
    setLoading(true);
    try {
      const response = await BackAxios.post("/api/admin/test-email");
      toast.success(response.data.message || "Test email sent successfully!");
    } catch (error) {
      console.error("Test email error:", error);
      const errorMessage = error.response?.data?.message || error.response?.data?.error || "Failed to send test email";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative max-w-6xl mx-auto">
      
      {loading && settings.site.name !== "" && <LoadingOverlay message="Processing..." />}
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-2">
            System Settings
          </h1>
          <p className="text-gray-500 dark:text-gray-400 font-medium">
            Configure your site preferences, integrations, and global features.
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <button
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-500/25 gap-2 active:scale-95 disabled:opacity-50"
          >
            {saving ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" /></svg>
            )}
            {saving ? "Saving Changes..." : "Apply Changes"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Navigation Sidebar */}
        <div className="lg:col-span-3 space-y-1">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-white dark:bg-[#1C1F26] text-blue-600 dark:text-blue-400 shadow-sm ring-1 ring-gray-200 dark:ring-gray-800'
                  : 'text-gray-500 dark:text-gray-400 hover:bg-white/50 dark:hover:bg-[#1C1F26]/50 hover:text-gray-900 dark:hover:text-gray-200'
              }`}
            >
              <span className={`p-1.5 rounded-lg ${activeTab === tab.id ? 'bg-blue-50 dark:bg-blue-900/20' : 'bg-gray-100 dark:bg-gray-800'}`}>
                {tab.icon}
              </span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="lg:col-span-9">
          <div className="bg-white dark:bg-[#1C1F26] rounded-3xl border border-gray-100 dark:border-gray-800 overflow-hidden shadow-sm p-6 sm:p-8 min-h-[400px] flex flex-col justify-center">
            {loading && settings.site.name === "" ? (
              <div className="flex flex-col items-center justify-center py-20">
                <div className="w-10 h-10 border-4 border-blue-100 dark:border-blue-900/20 border-t-blue-600 rounded-full animate-spin mb-4"></div>
                <div className="text-gray-500 dark:text-gray-400 text-sm font-medium animate-pulse uppercase tracking-widest text-[10px]">Syncing system settings...</div>
              </div>
            ) : (
              <>

        {/* Site Settings */}
        {activeTab === "site" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4">🌐 Site Configuration</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Site Name</label>
                <input
                  type="text"
                  value={settings.site.name}
                  onChange={(e) => handleInputChange("site", "name", e.target.value)}
                  className="w-full border border-gray-300 dark:border-gray-600 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-gray-100"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email</label>
                <input
                  type="email"
                  value={settings.site.email}
                  onChange={(e) => handleInputChange("site", "email", e.target.value)}
                  className="w-full border border-gray-300 dark:border-gray-600 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-gray-100"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Phone</label>
                <input
                  type="tel"
                  value={settings.site.phone}
                  onChange={(e) => handleInputChange("site", "phone", e.target.value)}
                  className="w-full border border-gray-300 dark:border-gray-600 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-gray-100"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Address</label>
                <input
                  type="text"
                  value={settings.site.address}
                  onChange={(e) => handleInputChange("site", "address", e.target.value)}
                  className="w-full border border-gray-300 dark:border-gray-600 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-gray-100"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Description</label>
              <textarea
                value={settings.site.description}
                onChange={(e) => handleInputChange("site", "description", e.target.value)}
                rows={3}
                className="w-full border border-gray-300 dark:border-gray-600 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-gray-100"
              />
            </div>
          </div>
        )}

        {/* SMTP Settings */}
        {activeTab === "smtp" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">📧 Email Configuration</h2>
              <button
                onClick={testEmailSettings}
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
              >
                📧 Send Test Email
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">SMTP Host</label>
                <input
                  type="text"
                  value={settings.smtp.host}
                  onChange={(e) => handleInputChange("smtp", "host", e.target.value)}
                  className="w-full border border-gray-300 dark:border-gray-600 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-gray-100"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Port</label>
                <input
                  type="text"
                  value={settings.smtp.port}
                  onChange={(e) => handleInputChange("smtp", "port", e.target.value)}
                  className="w-full border border-gray-300 dark:border-gray-600 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-gray-100"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Username</label>
                <input
                  type="text"
                  value={settings.smtp.username}
                  onChange={(e) => handleInputChange("smtp", "username", e.target.value)}
                  className="w-full border border-gray-300 dark:border-gray-600 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-gray-100"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={settings.smtp.password}
                    onChange={(e) => handleInputChange("smtp", "password", e.target.value)}
                    className="w-full border border-gray-300 dark:border-gray-600 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 pr-12 dark:bg-gray-700 dark:text-gray-100"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                  >
                    {showPassword ? "👁️" : "👁️‍🗨️"}
                  </button>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Encryption</label>
                <select
                  value={settings.smtp.encryption}
                  onChange={(e) => handleInputChange("smtp", "encryption", e.target.value)}
                  className="w-full border border-gray-300 dark:border-gray-600 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-gray-100"
                >
                  <option value="tls">TLS</option>
                  <option value="ssl">SSL</option>
                  <option value="none">None</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Payment Settings */}
        {activeTab === "payment" && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="flex items-center gap-4 mb-2">
              <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl">
                <svg className="w-6 h-6 text-emerald-600 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Payment Gateway</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">Manage Stripe keys, currency, and tax rates.</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              {[
                { label: "Stripe Public Key", field: "stripe_key", cat: "payment", type: "text" },
                { label: "Stripe Secret Key", field: "stripe_secret", cat: "payment", type: "password" },
                { label: "Tax Rate (%)", field: "tax_rate", cat: "payment", type: "number" },
                { label: "Shipping Cost (MAD)", field: "shipping_cost", cat: "payment", type: "number" },
                { label: "Free Shipping Limit (MAD)", field: "free_shipping_threshold", cat: "payment", type: "number" }
              ].map(input => (
                <div key={input.field} className="space-y-2">
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 ml-1">{input.label}</label>
                  <input
                    type={input.type}
                    value={settings[input.cat][input.field]}
                    onChange={(e) => handleInputChange(input.cat, input.field, e.target.value)}
                    className="w-full bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 p-3.5 rounded-2xl text-gray-900 dark:text-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none"
                  />
                </div>
              ))}
              
              <div className="space-y-2">
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 ml-1">Default Currency</label>
                <div className="relative">
                  <select
                    value={settings.payment.currency}
                    onChange={(e) => handleInputChange("payment", "currency", e.target.value)}
                    className="w-full bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 p-3.5 rounded-2xl text-gray-900 dark:text-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none appearance-none"
                  >
                    <option value="MAD">MAD - Moroccan Dirham</option>
                    <option value="USD">USD - US Dollar</option>
                    <option value="EUR">EUR - Euro</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}


        {/* Social Media */}
        {activeTab === "social" && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="flex items-center gap-4 mb-2">
              <div className="p-3 bg-sky-50 dark:bg-sky-900/20 rounded-2xl">
                <svg className="w-6 h-6 text-sky-600 dark:text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Social Presence</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">Connect your brand's social media accounts.</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              {[
                { label: "Facebook URL", field: "facebook", cat: "social", icon: "f" },
                { label: "Instagram URL", field: "instagram", cat: "social", icon: "i" },
                { label: "Twitter / X URL", field: "twitter", cat: "social", icon: "t" },
                { label: "LinkedIn URL", field: "linkedin", cat: "social", icon: "l" }
              ].map(input => (
                <div key={input.field} className="space-y-2">
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 ml-1">{input.label}</label>
                  <div className="relative">
                    <input
                      type="url"
                      value={settings[input.cat][input.field]}
                      onChange={(e) => handleInputChange(input.cat, input.field, e.target.value)}
                      placeholder="https://..."
                      className="w-full bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 p-3.5 rounded-2xl text-gray-900 dark:text-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Features */}
        {activeTab === "features" && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="flex items-center gap-4 mb-2">
              <div className="p-3 bg-amber-50 dark:bg-amber-900/20 rounded-2xl">
                <svg className="w-6 h-6 text-amber-600 dark:text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Platform Features</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">Enable or disable core system functionalities.</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { id: "maintenance_mode", label: "Maintenance Mode", desc: "Temporarily disable public access" },
                { id: "allow_registration", label: "Self Registration", desc: "Allow users to create accounts" },
                { id: "email_verification", label: "Email Verification", desc: "Require users to verify email" },
                { id: "notifications", label: "System Notifications", desc: "Enable global alert system" },
                { id: "low_stock_alert", label: "Inventory Alerts", desc: "Notify on low product stock" },
                { id: "auto_backup", label: "Automated Backups", desc: "Daily system data snapshots" }
              ].map(feat => (
                <div key={feat.id} className="flex items-center justify-between p-5 bg-gray-50 dark:bg-gray-800/40 rounded-3xl border border-gray-100 dark:border-gray-700/50 transition-all hover:border-blue-200 dark:hover:border-blue-900/40 group">
                  <div className="pr-4">
                    <h3 className="font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{feat.label}</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 font-medium leading-relaxed">{feat.desc}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
                    <input
                      type="checkbox"
                      checked={settings.features[feat.id]}
                      onChange={(e) => handleInputChange("features", feat.id, e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-12 h-6.5 bg-gray-200 dark:bg-gray-700 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[3px] after:left-[3px] after:bg-white after:border-gray-300 dark:after:border-transparent after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600 shadow-inner"></div>
                  </label>
                </div>
              ))}
            </div>
          </div>
        )}


        {/* Backup Settings */}
        {activeTab === "backup" && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-rose-50 dark:bg-rose-900/20 rounded-2xl">
                  <svg className="w-6 h-6 text-rose-600 dark:text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">Security & Backup</h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Manage data snapshots and retention policies.</p>
                </div>
              </div>
              <button
                onClick={handleBackupNow}
                className="inline-flex items-center px-5 py-2.5 bg-rose-600 text-white text-sm font-bold rounded-xl hover:bg-rose-700 transition-all shadow-lg shadow-rose-500/20 gap-2"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                Initialize Snapshot
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              <div className="space-y-2">
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 ml-1">Backup Frequency</label>
                <div className="relative">
                  <select
                    value={settings.backup.frequency}
                    onChange={(e) => handleInputChange("backup", "frequency", e.target.value)}
                    className="w-full bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 p-3.5 rounded-2xl text-gray-900 dark:text-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none appearance-none"
                  >
                    <option value="hourly">Every Hour</option>
                    <option value="daily">Every Day</option>
                    <option value="weekly">Every Week</option>
                    <option value="monthly">Every Month</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 ml-1">Retention Period (Days)</label>
                <input
                  type="number"
                  value={settings.backup.retention_days}
                  onChange={(e) => handleInputChange("backup", "retention_days", e.target.value)}
                  min="1"
                  max="365"
                  className="w-full bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 p-3.5 rounded-2xl text-gray-900 dark:text-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none"
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {settings.backup.last_backup && (
                <div className="p-5 bg-blue-50/50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30 rounded-3xl">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-blue-600 dark:text-blue-400">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                    <h4 className="font-bold text-blue-900 dark:text-blue-300">Last Successful Snapshot</h4>
                  </div>
                  <p className="text-sm font-bold text-blue-700 dark:text-blue-400/80">
                    {new Date(settings.backup.last_backup).toLocaleString(undefined, {
                      dateStyle: 'long',
                      timeStyle: 'short'
                    })}
                  </p>
                </div>
              )}
              
              <div className="p-5 bg-amber-50/50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/30 rounded-3xl">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-amber-100 dark:bg-amber-900/30 rounded-lg text-amber-600 dark:text-amber-400">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                  </div>
                  <h4 className="font-bold text-amber-900 dark:text-amber-300">Retention Policy</h4>
                </div>
                <ul className="text-xs font-bold text-amber-700/80 dark:text-amber-400/70 space-y-1">
                  <li>• Snapshots older than {settings.backup.retention_days} days are purged</li>
                  <li>• Ensure off-site storage for critical redundancies</li>
                </ul>
              </div>
            </div>
          </div>
        )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
