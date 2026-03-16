import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Eye,
    Stethoscope,
    Glasses,
    Monitor,
    Calendar as CalendarIcon,
    Clock,
    User,
    CheckCircle2,
    ChevronRight,
    ArrowLeft,
    ChevronLeft,
    CalendarCheck2,
    Award,
    Search,
    Microscope
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/userContext';
import appointmentService from '../../services/appointmentService';
import { toast } from 'react-toastify';
import { useDarkMode } from '../../context/DarkModeContext';

const TESTS = [
    {
        id: 'Normal Appointment',
        name: 'Normal Appointment',
        description: 'General eye checkup or routine follow-up consultation.',
        duration: '40 mins',
        icon: CalendarCheck2,
        color: 'from-gray-500/20 to-gray-600/5'
    },
    {
        id: 'Vision Test',
        name: 'Vision Test',
        description: 'Comprehensive assessment of visual acuity and field testing.',
        duration: '30 mins',
        icon: Eye,
        color: 'from-blue-500/20 to-blue-600/5'
    },
    {
        id: 'Prescription Test',
        name: 'Prescription Test',
        description: 'Accurate prescription determination for optimal vision.',
        duration: '45 mins',
        icon: Glasses,
        color: 'from-purple-500/20 to-purple-600/5'
    },
    {
        id: 'Eye Health Check',
        name: 'Eye Health Check',
        description: 'Thorough examination of eye health and conditions.',
        duration: '60 mins',
        icon: Microscope,
        color: 'from-emerald-500/20 to-emerald-600/5'
    },
    {
        id: 'Digital Eye Strain Test',
        name: 'Digital Eye Strain Test',
        description: 'Assessment for digital device-related eye strain.',
        duration: '30 mins',
        icon: Monitor,
        color: 'from-cyan-500/20 to-cyan-600/5'
    },
    {
        id: 'Contact Lens fitting',
        name: 'Contact Lens fitting',
        description: 'Professional contact lens consultation and fitting.',
        duration: '45 mins',
        icon: Search,
        color: 'from-violet-500/20 to-violet-600/5'
    },
    {
        id: 'Advanced Screening',
        name: 'Advanced Screening',
        description: 'Specialized screening for eye diseases.',
        duration: '60 mins',
        icon: Award,
        color: 'from-teal-500/20 to-teal-600/5'
    }
];

const TIME_SLOTS = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00'];

const Appointments = () => {
    const { isDarkMode } = useDarkMode();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [bookingData, setBookingData] = useState({
        testId: null,
        date: null,
        time: null,
        patientDetails: {
            fullName: '',
            email: '',
            phone: '',
            notes: ''
        }
    });

    const [isSuccess, setIsSuccess] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [bookedSlots, setBookedSlots] = useState([]);
    const [isLoadingSlots, setIsLoadingSlots] = useState(false);
    const [viewDate, setViewDate] = useState(new Date());

    // Pre-fill user data if available
    useEffect(() => {
        if (user) {
            setBookingData(prev => ({
                ...prev,
                patientDetails: {
                    ...prev.patientDetails,
                    fullName: user.name || '',
                    email: user.email || '',
                    phone: user.phone || ''
                }
            }));
        }
    }, [user]);

    // Dynamic date generation for the calendar
    const viewingMonth = viewDate.getMonth();
    const viewingYear = viewDate.getFullYear();
    const currentMonthName = viewDate.toLocaleString('default', { month: 'long' });

    // Generate days for the viewing month
    const firstDayOfMonth = new Date(viewingYear, viewingMonth, 1);
    const lastDayOfMonth = new Date(viewingYear, viewingMonth + 1, 0);

    // Calculate empty slots before the first day of the month
    const startDayOfWeek = firstDayOfMonth.getDay(); // 0 (Sun) to 6 (Sat)

    const monthDays = Array.from({ length: lastDayOfMonth.getDate() }, (_, i) => {
        return new Date(viewingYear, viewingMonth, i + 1);
    });

    const nextMonth = () => {
        setViewDate(new Date(viewingYear, viewingMonth + 1, 1));
    };

    const prevMonth = () => {
        const today = new Date();
        const prev = new Date(viewingYear, viewingMonth - 1, 1);
        // Don't go back further than current month
        if (prev.getMonth() >= today.getMonth() || prev.getFullYear() > today.getFullYear()) {
            setViewDate(prev);
        }
    };

    const handleNext = () => {
        setStep(prev => Math.min(prev + 1, 5));
    };

    const handleBack = () => {
        setStep(prev => Math.max(prev - 1, 1));
    };

    const updateBookingData = (key, value) => {
        setBookingData(prev => ({
            ...prev,
            [key]: value
        }));

        if (key === 'date') {
            fetchBookedSlots(value);
        }
    };

    const fetchBookedSlots = async (date) => {
        setIsLoadingSlots(true);
        try {
            const response = await appointmentService.getBookedSlots(date);
            setBookedSlots(response.data); // Backend returns array of 'HH:mm'
        } catch (error) {
            console.error("Error fetching booked slots:", error);
            toast.error("Failed to load available time slots.");
        } finally {
            setIsLoadingSlots(false);
        }
    };

    const generateGoogleCalendarLink = () => {
        if (!selectedTest || !bookingData.date || !bookingData.time) return '';

        const title = encodeURIComponent(`Optique Appointment: ${selectedTest.name}`);
        const details = encodeURIComponent(`Eye test appointment for ${bookingData.patientDetails.fullName}.\nTest: ${selectedTest.name}\nNotes: ${bookingData.patientDetails.notes || 'None'}`);
        const location = encodeURIComponent('Optique Store');

        // Parse date and time
        const startDateTime = new Date(`${bookingData.date}T${bookingData.time}`);
        const durationMatch = selectedTest.duration.match(/(\d+)/);
        const durationMinutes = durationMatch ? parseInt(durationMatch[1]) : 30;
        const endDateTime = new Date(startDateTime.getTime() + durationMinutes * 60000);

        const formatICSDate = (date) => date.toISOString().replace(/-|:|\.\d+/g, '').split('.')[0] + 'Z';
        const dates = `${formatICSDate(startDateTime)}/${formatICSDate(endDateTime)}`;

        return `https://www.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${location}&dates=${dates}`;
    };

    const downloadICSFile = () => {
        if (!selectedTest || !bookingData.date || !bookingData.time) return;

        const title = `Optique Appointment: ${selectedTest.name}`;
        const description = `Eye test appointment for ${bookingData.patientDetails.fullName}. Test: ${selectedTest.name}. Notes: ${bookingData.patientDetails.notes || 'None'}`;
        const location = 'Optique Store';

        const startDateTime = new Date(`${bookingData.date}T${bookingData.time}`);
        const durationMatch = selectedTest.duration.match(/(\d+)/);
        const durationMinutes = durationMatch ? parseInt(durationMatch[1]) : 30;
        const endDateTime = new Date(startDateTime.getTime() + durationMinutes * 60000);

        const formatICSDate = (date) => date.toISOString().replace(/-|:|\.\d+/g, '').split('.')[0] + 'Z';

        const icsContent = [
            'BEGIN:VCALENDAR',
            'VERSION:2.0',
            'PRODID:-//Optique//Appointment Booking//EN',
            'BEGIN:VEVENT',
            `UID:${Date.now()}@optique.com`,
            `DTSTAMP:${formatICSDate(new Date())}`,
            `DTSTART:${formatICSDate(startDateTime)}`,
            `DTEND:${formatICSDate(endDateTime)}`,
            `SUMMARY:${title}`,
            `DESCRIPTION:${description}`,
            `LOCATION:${location}`,
            'END:VEVENT',
            'END:VCALENDAR'
        ].join('\r\n');

        const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', 'appointment.ics');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handlePatientDetailsChange = (e) => {
        const { name, value } = e.target;
        setBookingData(prev => ({
            ...prev,
            patientDetails: {
                ...prev.patientDetails,
                [name]: value
            }
        }));
    };

    const confirmBooking = async () => {
        if (!user) {
            toast.warning("Please log in to book an appointment.");
            return;
        }

        setIsLoading(true);
        try {
            const payload = {
                date: bookingData.date instanceof Date ? bookingData.date.toISOString().split('T')[0] : bookingData.date,
                time: bookingData.time,
                type: bookingData.testId,
                notes: bookingData.patientDetails.notes
            };

            await appointmentService.bookAppointment(payload);

            setIsSuccess(true);
            toast.success("Appointment booked successfully!");
        } catch (error) {
            console.error("Booking error:", error);
            const message = error.response?.data?.message || "Failed to book appointment. Please try again.";
            toast.error(message);
        } finally {
            setIsLoading(false);
        }
    };

    const selectedTest = TESTS.find(t => t.id === bookingData.testId);

    const isStepValid = () => {
        if (step === 1) return !!bookingData.testId;
        if (step === 2) return !!bookingData.date;
        if (step === 3) return !!bookingData.time;
        if (step === 4) {
            const d = bookingData.patientDetails;
            return d.fullName.length > 2 && d.email.includes('@') && d.phone.length > 6;
        }
        return true;
    };

    // --- Components for each step ---

    const renderStep1 = () => (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
            {TESTS.map((test) => {
                const isSelected = bookingData.testId === test.id;
                const Icon = test.icon;
                return (
                    <div
                        key={test.id}
                        onClick={() => {
                            updateBookingData('testId', test.id);
                            // Auto advance after short delay
                            setTimeout(handleNext, 400);
                        }}
                        className={`relative p-6 rounded-2xl border transition-all duration-300 cursor-pointer overflow-hidden group
                            ${isSelected
                                ? 'border-primary-500 bg-primary-500/10 dark:bg-primary-500/20 shadow-[0_0_20px_rgba(59,130,246,0.25)] scale-[1.02] z-10'
                                : 'border-gray-200 dark:border-gray-200/20 bg-white dark:bg-white/5 hover:border-primary-500/50 hover:bg-gray-100 dark:hover:bg-white/10 shadow-sm dark:shadow-none'
                            }`}
                    >
                        {/* Background Gradient */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${test.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${isSelected ? 'opacity-100' : ''}`} />

                        <div className="relative z-10 flex items-start gap-4">
                            <div className={`p-3 rounded-xl transition-colors duration-300 ${isSelected ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30' : 'bg-gray-100 dark:bg-gray-100/10 text-gray-400 dark:text-gray-300 group-hover:bg-primary-500/20 group-hover:text-primary-600 dark:group-hover:text-primary-400'}`}>
                                <Icon size={24} />
                            </div>
                            <div className="flex-1">
                                <h3 className={`text-lg font-semibold mb-1 ${isSelected ? 'text-primary-600 dark:text-white' : 'text-gray-900 dark:text-white'}`}>{test.name}</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{test.description}</p>
                                <div className="flex items-center text-xs font-medium text-primary-400 bg-primary-500/10 w-fit px-2.5 py-1 rounded-full">
                                    <Clock size={12} className="mr-1.5" />
                                    {test.duration}
                                </div>
                            </div>
                            {isSelected && (
                                <div className="absolute top-6 right-6 text-primary-500">
                                    <CheckCircle2 size={24} />
                                </div>
                            )}
                        </div>
                    </div>
                );
            })}
        </motion.div>
    );

    const renderStep2 = () => (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 p-6 rounded-3xl shadow-xl dark:shadow-none"
        >
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{currentMonthName} {viewingYear}</h3>
                <div className="flex gap-2">
                    <button
                        onClick={prevMonth}
                        disabled={viewingMonth === new Date().getMonth() && viewingYear === new Date().getFullYear()}
                        className={`p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 text-gray-500 dark:text-gray-400 transition-colors ${viewingMonth === new Date().getMonth() && viewingYear === new Date().getFullYear() ? 'opacity-30 cursor-not-allowed' : ''}`}
                    >
                        <ChevronLeft size={20} />
                    </button>
                    <button
                        onClick={nextMonth}
                        className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 text-gray-500 dark:text-gray-400 transition-colors"
                    >
                        <ChevronRight size={20} />
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-7 gap-2 text-center mb-4">
                {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => (
                    <div key={d} className="text-xs font-medium text-gray-500 uppercase tracking-wider">{d}</div>
                ))}
            </div>

            <div className="grid grid-cols-7 gap-2">
                {/* Empty spaces for alignment */}
                {Array.from({ length: startDayOfWeek }).map((_, i) => (
                    <div key={`empty-${i}`} className="p-3" />
                ))}

                {monthDays.map((date) => {
                    const dateStr = date.toISOString().split('T')[0];
                    const isSelected = bookingData.date === dateStr;
                    const isToday = date.toDateString() === new Date().toDateString();
                    const isPast = date < new Date().setHours(0, 0, 0, 0);
                    const isWeekend = date.getDay() === 0 || date.getDay() === 6;

                    const isDisabled = isPast || isWeekend;

                    return (
                        <button
                            key={dateStr}
                            disabled={isDisabled}
                            onClick={() => {
                                updateBookingData('date', dateStr);
                                setTimeout(handleNext, 400);
                            }}
                            className={`
                                relative p-3 rounded-xl text-sm font-medium transition-all duration-300
                                flex flex-col items-center justify-center gap-1
                                ${isDisabled ? 'opacity-10 cursor-not-allowed' : 'hover:bg-white/10 hover:shadow-lg'}
                                ${isSelected
                                    ? 'bg-primary-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.4)] scale-105 z-10'
                                    : isToday
                                        ? 'text-primary-600 dark:text-primary-400 bg-primary-500/10 border border-primary-500/20'
                                        : 'text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-white/5'
                                }
                            `}
                        >
                            <span>{date.getDate()}</span>
                            {/* Available indicator dot */}
                            {!isDisabled && !isSelected && (
                                <div className="w-1 h-1 rounded-full bg-emerald-500 opacity-50" />
                            )}
                        </button>
                    );
                })}
            </div>
        </motion.div>
    );

    const renderStep3 = () => (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid grid-cols-2 md:grid-cols-3 gap-4"
        >
            {TIME_SLOTS.map((time) => {
                const isSelected = bookingData.time === time;
                // Check if the slot is already booked from the backend
                const isBooked = bookedSlots.includes(time);
                const isUnavailable = isBooked;

                return (
                    <button
                        key={time}
                        disabled={isUnavailable}
                        onClick={() => {
                            updateBookingData('time', time);
                            setTimeout(handleNext, 400);
                        }}
                        className={`
                            py-4 px-6 rounded-2xl border transition-all duration-300 flex flex-col items-center gap-2
                            ${isUnavailable
                                ? 'opacity-40 border-gray-200 dark:border-gray-500/20 bg-gray-50 dark:bg-gray-500/5 cursor-not-allowed hidden md:flex'
                                : isSelected
                                    ? 'border-primary-500 bg-primary-500/20 text-primary-600 dark:text-white shadow-[0_0_20px_rgba(59,130,246,0.2)] scale-105'
                                    : 'border-gray-100 dark:border-white/10 bg-white dark:bg-white/5 text-gray-700 dark:text-gray-300 hover:border-primary-500/50 hover:bg-gray-50 dark:hover:bg-white/10 shadow-sm dark:shadow-none'
                            }
                        `}
                    >
                        <Clock size={20} className={isSelected ? "text-primary-600 dark:text-primary-400" : "text-gray-400"} />
                        <span className="font-semibold text-lg">{time}</span>
                        {isUnavailable ? (
                            <span className="text-xs text-red-400/80">Booked</span>
                        ) : (
                            <span className="text-xs text-emerald-400/80 mt-1 flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                Available
                            </span>
                        )}
                    </button>
                );
            })}
            {isLoadingSlots && (
                <div className="col-span-full flex justify-center py-8">
                    <div className="w-8 h-8 border-4 border-primary-500/30 border-t-primary-500 rounded-full animate-spin" />
                </div>
            )}
        </motion.div>
    );

    const renderStep4 = () => (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white dark:bg-gray-800/40 border border-gray-100 dark:border-white/10 p-8 rounded-3xl shadow-xl dark:shadow-none space-y-6"
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400 ml-1">Full Name</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500">
                            <User size={18} />
                        </div>
                        <input
                            type="text"
                            name="fullName"
                            value={bookingData.patientDetails.fullName}
                            onChange={handlePatientDetailsChange}
                            className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl py-3 pl-11 pr-4 text-gray-900 dark:text-white focus:outline-none focus:border-primary-500 focus:bg-white dark:focus:bg-white/10 transition-colors"
                            placeholder="John Doe"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400 ml-1">Email Address</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500">
                            <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                        </div>
                        <input
                            type="email"
                            name="email"
                            value={bookingData.patientDetails.email}
                            onChange={handlePatientDetailsChange}
                            className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl py-3 pl-11 pr-4 text-gray-900 dark:text-white focus:outline-none focus:border-primary-500 focus:bg-white dark:focus:bg-white/10 transition-colors"
                            placeholder="john@example.com"
                        />
                    </div>
                </div>

                <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium text-gray-400 ml-1">Phone Number</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500">
                            <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                        </div>
                        <input
                            type="tel"
                            name="phone"
                            value={bookingData.patientDetails.phone}
                            onChange={handlePatientDetailsChange}
                            className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl py-3 pl-11 pr-4 text-gray-900 dark:text-white focus:outline-none focus:border-primary-500 focus:bg-white dark:focus:bg-white/10 transition-colors"
                            placeholder="+1 (555) 000-0000"
                        />
                    </div>
                </div>

                <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium text-gray-400 ml-1">Notes (Optional)</label>
                    <textarea
                        name="notes"
                        value={bookingData.patientDetails.notes}
                        onChange={handlePatientDetailsChange}
                        className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl py-3 px-4 text-gray-900 dark:text-white focus:outline-none focus:border-primary-500 focus:bg-white dark:focus:bg-white/10 transition-colors resize-none"
                        placeholder="Any specific concerns or previous conditions?"
                        rows={3}
                    />
                </div>
            </div>
        </motion.div>
    );

    const renderStep5 = () => (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white dark:bg-gray-800/40 border border-gray-100 dark:border-white/10 p-8 rounded-3xl shadow-xl dark:shadow-none"
        >
            <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-500/20 text-primary-600 dark:text-primary-400 mb-4">
                    <CalendarCheck2 size={32} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Review Registration</h3>
                <p className="text-gray-400 mt-2">Almost there! Please verify your appointment details.</p>
            </div>

            <div className="bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-2xl p-6 space-y-6">
                <div className="flex items-center gap-4 pb-6 border-b border-gray-200 dark:border-white/10">
                    <div className="w-12 h-12 rounded-xl bg-primary-500/20 text-primary-400 flex items-center justify-center">
                        {selectedTest && React.createElement(selectedTest.icon, { size: 24 })}
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Test Type</p>
                        <p className="font-semibold text-gray-900 dark:text-white text-lg">{selectedTest?.name}</p>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-6 sm:gap-12 pb-6 border-b border-gray-200 dark:border-white/10">
                    <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Date</p>
                        <p className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                            <CalendarIcon size={16} className="text-primary-600 dark:text-primary-400" />
                            {bookingData.date ? new Date(bookingData.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }) : ''}
                        </p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Time</p>
                        <p className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                            <Clock size={16} className="text-primary-600 dark:text-primary-400" />
                            {bookingData.time}
                        </p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Duration</p>
                        <p className="font-semibold text-gray-900 dark:text-white">
                            {selectedTest?.duration}
                        </p>
                    </div>
                </div>

                <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Patient</p>
                    <p className="font-semibold text-gray-900 dark:text-white">{bookingData.patientDetails.fullName}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{bookingData.patientDetails.email} • {bookingData.patientDetails.phone}</p>
                </div>
            </div>

        </motion.div>
    );

    const renderSuccess = () => (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-gray-800/40 border border-gray-100 dark:border-white/10 p-10 rounded-3xl text-center max-w-lg mx-auto shadow-2xl dark:shadow-none mt-12"
        >
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.2 }}
                className="w-24 h-24 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-6 relative"
            >
                {/* Glow effect */}
                <div className="absolute inset-0 rounded-full bg-emerald-500/20 blur-xl animate-pulse" />
                <CheckCircle2 size={48} className="relative z-10" />
            </motion.div>

            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Appointment Confirmed!</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
                Your appointment for a <span className="text-gray-900 dark:text-white font-medium">{selectedTest?.name}</span> has been successfully booked for{' '}
                <span className="text-gray-900 dark:text-white font-medium">{bookingData.date && new Date(bookingData.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} at {bookingData.time}</span>.
                We've sent a confirmation email to {bookingData.patientDetails.email}.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <div className="relative group">
                    <button className="w-full px-6 py-3 rounded-xl font-medium bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20 text-gray-900 dark:text-white transition-colors flex items-center justify-center gap-2">
                        <CalendarIcon size={18} />
                        Add to Calendar
                    </button>
                    {/* Dropdown Menu */}
                    <div className="absolute bottom-full left-0 w-full mb-2 bg-[#1a2235] border border-white/10 rounded-xl overflow-hidden shadow-2xl opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all pointer-events-none group-hover:pointer-events-auto z-20">
                        <a
                            href={generateGoogleCalendarLink()}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 px-4 py-3 hover:bg-white/5 text-gray-300 hover:text-white transition-colors border-b border-white/5"
                        >
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M19,3H18V1H16V3H8V1H6V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M19,19H5V8H19V19M9,13.5L13,17.5L20.1,10.4L18.7,9L13,14.7L10.4,12.1L9,13.5Z" />
                            </svg>
                            Google Calendar
                        </a>
                        <button
                            onClick={downloadICSFile}
                            className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 text-gray-300 hover:text-white transition-colors"
                        >
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                <line x1="16" y1="2" x2="16" y2="6"></line>
                                <line x1="8" y1="2" x2="8" y2="6"></line>
                                <line x1="3" y1="10" x2="21" y2="10"></line>
                            </svg>
                            Download iCal (.ics)
                        </button>
                    </div>
                </div>
                <Link to="/" className="px-6 py-3 rounded-xl font-medium bg-primary-500 hover:bg-primary-600 text-white shadow-lg shadow-primary-500/30 transition-all">
                    Return to Homepage
                </Link>
            </div>
        </motion.div>
    );

    if (isSuccess) {
        return (
            <div className="min-h-screen pt-28 pb-12 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-[#0a0f1a] relative overflow-hidden flex items-center justify-center">
                {/* Background Glows */}
                <div className="absolute top-[20%] left-[20%] w-96 h-96 bg-primary-500/10 dark:bg-primary-500/20 rounded-full blur-[120px] pointer-events-none" />
                <div className="absolute bottom-[20%] right-[20%] w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[150px] pointer-events-none" />
                {renderSuccess()}
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-28 pb-12 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-[#0a0f1a] relative overflow-hidden transition-colors duration-500">
            {/* Background Effects */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary-500/10 dark:bg-primary-500/20 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-cyan-500/10 rounded-full blur-[150px] pointer-events-none" />

            <div className="max-w-6xl mx-auto relative z-10">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/10 text-primary-400 text-sm font-medium mb-6 border border-primary-500/20"
                    >
                        <CalendarIcon size={14} />
                        Simple Booking System
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight"
                    >
                        Book Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-cyan-500 dark:from-primary-400 dark:to-cyan-400">Eye Test</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-lg text-gray-600 dark:text-gray-400"
                    >
                        Schedule your professional eye exam in just a few clicks using our secure platform.
                    </motion.p>
                </div>

                <div className="flex flex-col lg:flex-row gap-8 items-start">

                    {/* Main Content Area */}
                    <div className="flex-1 w-full order-2 lg:order-1">

                        {/* Progress Stepper */}
                        <div className="mb-8">
                            <div className="flex items-center justify-between relative">
                                <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-0.5 bg-white/10 -z-10" />
                                <div
                                    className="absolute left-0 top-1/2 -translate-y-1/2 h-0.5 bg-primary-500 -z-10 transition-all duration-500 ease-in-out"
                                    style={{ width: `${((step - 1) / 4) * 100}%` }}
                                />

                                {[1, 2, 3, 4, 5].map((num) => (
                                    <div
                                        key={num}
                                        className={`w-10 h-10 rounded-full flex items-center justify-center font-medium transition-all duration-300 shadow-lg ${step >= num
                                            ? 'bg-primary-500 text-white shadow-primary-500/30 ring-4 ring-gray-50 dark:ring-[#0a0f1a]'
                                            : 'bg-white dark:bg-[#1a2235] text-gray-400 dark:text-gray-500 border border-gray-200 dark:border-white/10 ring-4 ring-gray-50 dark:ring-[#0a0f1a]'
                                            }`}
                                    >
                                        {step > num ? <CheckCircle2 size={20} /> : num}
                                    </div>
                                ))}
                            </div>
                            <div className="flex justify-between mt-3 px-1">
                                {['Select Test', 'Date', 'Time', 'Details', 'Confirm'].map((label, i) => (
                                    <span key={label} className={`text-xs font-medium w-16 text-center ${step >= i + 1 ? 'text-primary-400' : 'text-gray-500'}`}>
                                        {label}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Step Content */}
                        <div className="min-h-[400px]">
                            <AnimatePresence mode="wait">
                                {step === 1 && <motion.div key="step1">{renderStep1()}</motion.div>}
                                {step === 2 && <motion.div key="step2">{renderStep2()}</motion.div>}
                                {step === 3 && <motion.div key="step3">{renderStep3()}</motion.div>}
                                {step === 4 && <motion.div key="step4">{renderStep4()}</motion.div>}
                                {step === 5 && <motion.div key="step5">{renderStep5()}</motion.div>}
                            </AnimatePresence>
                        </div>

                        {/* Navigation Buttons */}
                        <div className="relative z-20 flex items-center justify-between mt-8 pt-6 border-t border-gray-200 dark:border-white/10">
                            <button
                                onClick={handleBack}
                                className={`px-5 py-2.5 rounded-xl font-medium transition-colors flex items-center gap-2 ${step === 1
                                    ? 'opacity-0 pointer-events-none'
                                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/5'
                                    }`}
                            >
                                <ArrowLeft size={18} /> Back
                            </button>

                            {step < 5 ? (
                                <button
                                    onClick={handleNext}
                                    disabled={!isStepValid()}
                                    className={`px-8 py-3 rounded-xl font-medium transition-all flex items-center gap-2 ${isStepValid()
                                        ? 'bg-primary-500 hover:bg-primary-600 text-white shadow-lg shadow-primary-500/25 cursor-pointer'
                                        : 'bg-gray-200 dark:bg-gray-800 text-gray-400 dark:text-gray-500 cursor-not-allowed'
                                        }`}
                                >
                                    Next Step <ChevronRight size={18} />
                                </button>
                            ) : (
                                <button
                                    onClick={confirmBooking}
                                    disabled={isLoading}
                                    className="px-8 py-3 rounded-xl font-medium bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg shadow-emerald-500/25 transition-all flex items-center gap-2"
                                >
                                    {isLoading ? (
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    ) : (
                                        <>Confirm Appointment <CheckCircle2 size={18} /></>
                                    )}
                                </button>
                            )}
                        </div>

                    </div>

                    {/* Right Side Panel - Optional Summary */}
                    <div className="w-full lg:w-80 order-1 lg:order-2 hidden md:block">
                        <div className="sticky top-28 bg-white dark:bg-gray-800/40 border border-gray-100 dark:border-white/10 p-6 rounded-3xl shadow-xl dark:shadow-none">
                            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-4 border-b border-gray-100 dark:border-white/10">Booking Summary</h4>

                            <div className="space-y-4">
                                {/* Test Type Box */}
                                <div>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">Selected Service</p>
                                    {selectedTest ? (
                                        <div className="flex items-start gap-3 bg-gray-50 dark:bg-white/5 p-3 rounded-xl border border-gray-100 dark:border-white/5">
                                            <div className="p-2 rounded-lg bg-primary-500/10 dark:bg-primary-500/20 text-primary-600 dark:text-primary-400">
                                                {React.createElement(selectedTest.icon, { size: 18 })}
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-gray-900 dark:text-white">{selectedTest.name}</p>
                                                <p className="text-xs text-gray-400">{selectedTest.duration}</p>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="text-sm text-gray-500 italic px-3 py-4 border border-dashed border-gray-600/50 rounded-xl text-center">
                                            No test selected
                                        </div>
                                    )}
                                </div>

                                {/* Date & Time Box */}
                                <div className="grid grid-cols-2 gap-3">
                                    <div className={`p-3 rounded-xl border ${bookingData.date ? 'bg-primary-50/50 dark:bg-white/5 border-primary-100 dark:border-white/5' : 'border-dashed border-gray-300 dark:border-gray-600/50 md:border-dashed'} transition-colors`}>
                                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-1 flex items-center gap-1"><CalendarIcon size={12} /> Date</p>
                                        <p className="flex-1 text-sm font-medium text-gray-900 dark:text-white break-words">
                                            {bookingData.date ? new Date(bookingData.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : '-'}
                                        </p>
                                    </div>
                                    <div className={`p-3 rounded-xl border ${bookingData.time ? 'bg-primary-50/50 dark:bg-white/5 border-primary-100 dark:border-white/5' : 'border-dashed border-gray-300 dark:border-gray-600/50 md:border-dashed'} transition-colors`}>
                                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-1 flex items-center gap-1"><Clock size={12} /> Time</p>
                                        <p className="text-sm font-medium text-gray-900 dark:text-white">{bookingData.time || '-'}</p>
                                    </div>
                                </div>

                                {/* Patient Preview */}
                                {bookingData.patientDetails.fullName && (
                                    <div className="bg-primary-50/50 dark:bg-white/5 p-3 rounded-xl border border-primary-100 dark:border-white/5 mt-2">
                                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-1 flex items-center gap-1"><User size={12} /> Patient</p>
                                        <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{bookingData.patientDetails.fullName}</p>
                                    </div>
                                )}
                            </div>

                            {/* Decorative element */}
                            <div className="mt-8 pt-6 border-t border-white/10 flex items-center gap-3">
                                <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-lg">
                                    <CheckCircle2 size={16} />
                                </div>
                                <p className="text-xs text-gray-400">
                                    No payment required at booking. Free cancellation until 24h before.
                                </p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Appointments;
