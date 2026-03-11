import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useDarkMode } from '../../context/DarkModeContext';
import GlassCard from '../../components/dashboard/GlassCard';
import {
    Moon, Sun, Globe, Shield, Smartphone,
    Bell, Mail, LayoutDashboard, ShoppingBag,
    CalendarDays, Tag, CheckCircle2, Loader2
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import notificationSettingService from '../../services/notificationSettingService';

/* ─── Animated Toggle ─────────────────────────────────────── */
const Switch = ({ isOn, onClick, disabled = false }) => (
    <motion.div
        onClick={disabled ? undefined : onClick}
        className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors select-none
            ${disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}
            ${isOn ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-600'}`}
    >
        <motion.div
            layout
            className="bg-white w-4 h-4 rounded-full shadow-md"
            animate={{ x: isOn ? 24 : 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        />
    </motion.div>
);

/* ─── Notification Row ────────────────────────────────────── */
const NotifRow = ({ icon: Icon, iconBg, iconColor, label, description, emailOn, onToggleEmail, saving }) => (
    <div className="flex flex-col sm:flex-row sm:items-center gap-4 py-4 border-b last:border-0 border-gray-100 dark:border-gray-800">
        {/* Icon + Label */}
        <div className="flex items-center gap-3 flex-1">
            <div className={`p-2 rounded-lg ${iconBg} ${iconColor}`}>
                <Icon size={18} />
            </div>
            <div>
                <p className="font-semibold text-gray-800 dark:text-gray-100">{label}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{description}</p>
            </div>
        </div>

        {/* Channel badges */}
        <div className="flex items-center gap-4 ml-auto shrink-0">
            {/* Dashboard – always on */}
            <div className="flex flex-col items-center gap-1">
                <div className="flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400 font-medium bg-emerald-50 dark:bg-emerald-900/30 px-2 py-0.5 rounded-full whitespace-nowrap">
                    <LayoutDashboard size={11} />
                    <span>Dashboard</span>
                </div>
                <span className="text-[10px] text-gray-400">Always on</span>
            </div>

            {/* Email – user toggle */}
            <div className="flex flex-col items-center gap-1">
                <div className="flex items-center gap-1 text-xs text-blue-600 dark:text-blue-400 font-medium">
                    <Mail size={11} />
                    <span>Email</span>
                </div>
                {saving ? (
                    <Loader2 size={16} className="animate-spin text-blue-500" />
                ) : (
                    <Switch isOn={emailOn} onClick={onToggleEmail} />
                )}
            </div>
        </div>
    </div>
);

/* ─── Main Settings Component ─────────────────────────────── */
export default function UserSettings() {
    const { isDarkMode, toggleDarkMode } = useDarkMode();

    /* General settings (local only) */
    const [settings, setSettings] = useState({
        language: 'en',
        twoFactorAuth: false,
    });

    /* Notification email preferences (synced with API) */
    const [notifSettings, setNotifSettings] = useState({
        orders_email: true,
        appointments_email: true,
        offers_email: true,
    });
    const [loadingNotif, setLoadingNotif] = useState(true);
    const [savingKey, setSavingKey] = useState(null); // which key is currently saving

    /* ── Fetch on mount ── */
    useEffect(() => {
        notificationSettingService.getSettings()
            .then(res => setNotifSettings(res.data))
            .catch(() => toast.error('Failed to load notification preferences'))
            .finally(() => setLoadingNotif(false));
    }, []);

    /* ── Toggle an individual email pref ── */
    const toggleEmailPref = useCallback(async (key) => {
        const newValue = !notifSettings[key];
        setSavingKey(key);
        // Optimistic update
        setNotifSettings(prev => ({ ...prev, [key]: newValue }));
        try {
            const res = await notificationSettingService.updateSettings({ [key]: newValue });
            setNotifSettings(res.data);
            toast.success('Preference saved');
        } catch {
            // Revert on error
            setNotifSettings(prev => ({ ...prev, [key]: !newValue }));
            toast.error('Failed to save preference');
        } finally {
            setSavingKey(null);
        }
    }, [notifSettings]);

    const handleLanguageChange = (e) => {
        setSettings(prev => ({ ...prev, language: e.target.value }));
        toast.success('Language updated');
    };

    const handleToggle = (key) => {
        setSettings(prev => ({ ...prev, [key]: !prev[key] }));
        toast.success('Preference updated');
    };

    const notifRows = [
        {
            key: 'orders_email',
            icon: ShoppingBag,
            iconBg: 'bg-blue-100 dark:bg-blue-900/30',
            iconColor: 'text-blue-600 dark:text-blue-400',
            label: 'Orders',
            description: 'Order placed & status update emails',
        },
        {
            key: 'appointments_email',
            icon: CalendarDays,
            iconBg: 'bg-violet-100 dark:bg-violet-900/30',
            iconColor: 'text-violet-600 dark:text-violet-400',
            label: 'Appointments',
            description: 'Booking confirmations & reminders',
        },
        {
            key: 'offers_email',
            icon: Tag,
            iconBg: 'bg-rose-100 dark:bg-rose-900/30',
            iconColor: 'text-rose-600 dark:text-rose-400',
            label: 'Offers & Promotions',
            description: 'Exclusive deals, coupons & new arrivals',
        },
    ];

    return (
        <div className="max-w-4xl mx-auto space-y-8">

            {/* Header */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 mb-2">
                    Settings &amp; Preferences
                </h1>
                <p className="text-gray-500 dark:text-gray-400">
                    Customize your dashboard experience.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* ── Appearance ── */}
                <GlassCard className="space-y-6">
                    <div className="flex items-center gap-3 border-b border-gray-100 dark:border-gray-800 pb-4">
                        <div className="p-2 bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400 rounded-lg">
                            {isDarkMode ? <Moon size={20} /> : <Sun size={20} />}
                        </div>
                        <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">Appearance</h3>
                    </div>

                    <div className="flex items-center justify-between">
                        <div>
                            <p className="font-medium text-gray-800 dark:text-gray-200">Dark Mode</p>
                            <p className="text-sm text-gray-500">Toggle dark theme for the dashboard.</p>
                        </div>
                        <Switch isOn={isDarkMode} onClick={toggleDarkMode} />
                    </div>

                    <div className="flex items-center gap-3 border-t border-gray-100 dark:border-gray-800 pt-6 pb-2">
                        <div className="p-2 bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 rounded-lg">
                            <Globe size={20} />
                        </div>
                        <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">Localization</h3>
                    </div>
                    <div className="flex flex-col space-y-3">
                        <label className="font-medium text-gray-800 dark:text-gray-200">Language</label>
                        <select
                            value={settings.language}
                            onChange={handleLanguageChange}
                            className="w-full bg-white/50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all dark:text-white"
                        >
                            <option value="en">English (US)</option>
                            <option value="ar">العربية (Arabic)</option>
                            <option value="fr">Français</option>
                        </select>
                    </div>
                </GlassCard>

                {/* ── Notification Preferences ── */}
                <GlassCard className="space-y-2">
                    {/* Card header */}
                    <div className="flex items-center gap-3 border-b border-gray-100 dark:border-gray-800 pb-4 mb-2">
                        <div className="p-2 bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400 rounded-lg">
                            <Bell size={20} />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">Notifications</h3>
                            <p className="text-xs text-gray-500 dark:text-gray-400">Dashboard is always enabled. Control your email alerts below.</p>
                        </div>
                    </div>

                    

                    {/* Rows */}
                    {loadingNotif ? (
                        <div className="flex justify-center items-center h-32">
                            <Loader2 size={28} className="animate-spin text-blue-500" />
                        </div>
                    ) : (
                        <div className="divide-y divide-gray-100 dark:divide-gray-800">
                            {notifRows.map(row => (
                                <NotifRow
                                    key={row.key}
                                    icon={row.icon}
                                    iconBg={row.iconBg}
                                    iconColor={row.iconColor}
                                    label={row.label}
                                    description={row.description}
                                    emailOn={notifSettings[row.key]}
                                    onToggleEmail={() => toggleEmailPref(row.key)}
                                    saving={savingKey === row.key}
                                />
                            ))}
                        </div>
                    )}
                </GlassCard>

                {/* ── Security ── */}
                <GlassCard className="md:col-span-2 space-y-6">
                    <div className="flex items-center gap-3 border-b border-gray-100 dark:border-gray-800 pb-4">
                        <div className="p-2 bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400 rounded-lg">
                            <Shield size={20} />
                        </div>
                        <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">Advanced Security</h3>
                    </div>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div className="flex gap-4 items-center">
                            <div className="p-3 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full text-gray-500">
                                <Smartphone size={24} />
                            </div>
                            <div>
                                <p className="font-bold text-gray-800 dark:text-gray-200">Two-Factor Authentication (2FA)</p>
                                <p className="text-sm text-gray-500 max-w-sm mt-1">
                                    Add an extra layer of security to your account by requiring a code from your phone.
                                </p>
                            </div>
                        </div>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleToggle('twoFactorAuth')}
                            className={`px-5 py-2.5 rounded-xl font-medium transition whitespace-nowrap ${settings.twoFactorAuth
                                ? 'bg-red-100 text-red-600 hover:bg-red-200 dark:bg-red-900/30 dark:hover:bg-red-900/50'
                                : 'bg-gray-900 text-white dark:bg-white dark:text-gray-900 hover:shadow-lg'
                                }`}
                        >
                            {settings.twoFactorAuth ? 'Disable 2FA' : 'Enable 2FA'}
                        </motion.button>
                    </div>
                </GlassCard>

            </div>
        </div>
    );
}