import { useState, useEffect } from "react";
import BackAxios from "../../api/axios";
import toast, { Toaster } from "react-hot-toast";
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
    { id: "site", label: "🌐 Site Settings", icon: "🌐" },
    { id: "smtp", label: "📧 Email Settings", icon: "📧" },
    { id: "payment", label: "💳 Payment Settings", icon: "💳" },
    { id: "social", label: "🔗 Social Media", icon: "🔗" },
    { id: "features", label: "⚙️ Features", icon: "⚙️" },
    { id: "backup", label: "💾 Backup", icon: "💾" }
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
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-6">
      <Toaster />
      
      {loading && <LoadingOverlay message="Processing..." />}
      
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-6 border border-gray-200 dark:border-gray-700">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-1">System Settings</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">Manage and customize your application settings</p>
          </div>
          <button
            onClick={handleSave}
            disabled={saving}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {saving ? "Saving..." : "💾 Save All Settings"}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-2 mb-6 border border-gray-200 dark:border-gray-700">
        <div className="flex flex-wrap gap-2">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white shadow-lg transform scale-105'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Settings Content */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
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
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">💳 Payment Configuration</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Stripe Public Key</label>
                <input
                  type="text"
                  value={settings.payment.stripe_key}
                  onChange={(e) => handleInputChange("payment", "stripe_key", e.target.value)}
                  className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Stripe Secret Key</label>
                <input
                  type="password"
                  value={settings.payment.stripe_secret}
                  onChange={(e) => handleInputChange("payment", "stripe_secret", e.target.value)}
                  className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Currency</label>
                <select
                  value={settings.payment.currency}
                  onChange={(e) => handleInputChange("payment", "currency", e.target.value)}
                  className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="MAD">MAD - Moroccan Dirham</option>
                  <option value="USD">USD - US Dollar</option>
                  <option value="EUR">EUR - Euro</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tax Rate (%)</label>
                <input
                  type="number"
                  value={settings.payment.tax_rate}
                  onChange={(e) => handleInputChange("payment", "tax_rate", e.target.value)}
                  className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Shipping Cost</label>
                <input
                  type="number"
                  value={settings.payment.shipping_cost}
                  onChange={(e) => handleInputChange("payment", "shipping_cost", e.target.value)}
                  className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Free Shipping Threshold</label>
                <input
                  type="number"
                  value={settings.payment.free_shipping_threshold}
                  onChange={(e) => handleInputChange("payment", "free_shipping_threshold", e.target.value)}
                  className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
          </div>
        )}

        {/* Social Media */}
        {activeTab === "social" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">🔗 Social Media Links</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Facebook</label>
                <input
                  type="url"
                  value={settings.social.facebook}
                  onChange={(e) => handleInputChange("social", "facebook", e.target.value)}
                  placeholder="https://facebook.com/yourpage"
                  className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Instagram</label>
                <input
                  type="url"
                  value={settings.social.instagram}
                  onChange={(e) => handleInputChange("social", "instagram", e.target.value)}
                  placeholder="https://instagram.com/yourpage"
                  className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Twitter</label>
                <input
                  type="url"
                  value={settings.social.twitter}
                  onChange={(e) => handleInputChange("social", "twitter", e.target.value)}
                  placeholder="https://twitter.com/yourpage"
                  className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">LinkedIn</label>
                <input
                  type="url"
                  value={settings.social.linkedin}
                  onChange={(e) => handleInputChange("social", "linkedin", e.target.value)}
                  placeholder="https://linkedin.com/company/yourpage"
                  className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
          </div>
        )}

        {/* Features */}
        {activeTab === "features" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">⚙️ Feature Toggles</h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h3 className="font-medium text-gray-800">Maintenance Mode</h3>
                  <p className="text-sm text-gray-600">Put site in maintenance mode</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.features.maintenance_mode}
                    onChange={(e) => handleInputChange("features", "maintenance_mode", e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h3 className="font-medium text-gray-800">Allow Registration</h3>
                  <p className="text-sm text-gray-600">Enable new user registration</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.features.allow_registration}
                    onChange={(e) => handleInputChange("features", "allow_registration", e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h3 className="font-medium text-gray-800">Email Verification</h3>
                  <p className="text-sm text-gray-600">Require email verification for new accounts</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.features.email_verification}
                    onChange={(e) => handleInputChange("features", "email_verification", e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h3 className="font-medium text-gray-800">Notifications</h3>
                  <p className="text-sm text-gray-600">Enable email notifications</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.features.notifications}
                    onChange={(e) => handleInputChange("features", "notifications", e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h3 className="font-medium text-gray-800">Low Stock Alert</h3>
                  <p className="text-sm text-gray-600">Send notifications when stock is low</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.features.low_stock_alert}
                    onChange={(e) => handleInputChange("features", "low_stock_alert", e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h3 className="font-medium text-gray-800">Auto Backup</h3>
                  <p className="text-sm text-gray-600">Create automatic backups</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.features.auto_backup}
                    onChange={(e) => handleInputChange("features", "auto_backup", e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>
          </div>
        )}

        {/* Backup Settings */}
        {activeTab === "backup" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-800">💾 Backup Settings</h2>
              <button
                onClick={handleBackupNow}
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
              >
                💾 Create Backup Now
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Backup Frequency</label>
                <select
                  value={settings.backup.frequency}
                  onChange={(e) => handleInputChange("backup", "frequency", e.target.value)}
                  className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="hourly">Hourly</option>
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Retention Days</label>
                <input
                  type="number"
                  value={settings.backup.retention_days}
                  onChange={(e) => handleInputChange("backup", "retention_days", e.target.value)}
                  min="1"
                  max="365"
                  className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
            
            {settings.backup.last_backup && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-medium text-blue-900 mb-2">Backup Information</h4>
                <p className="text-sm text-blue-700">
                  Last backup: {new Date(settings.backup.last_backup).toLocaleString()}
                </p>
              </div>
            )}
            
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <h4 className="font-medium text-yellow-900 mb-2">Important Notes</h4>
              <ul className="text-sm text-yellow-700 space-y-1">
                <li>• Old backups will be automatically deleted after retention period</li>
                <li>• It's recommended to download important backups and store them externally</li>
                <li>• All backups can be accessed from the Reports section</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
