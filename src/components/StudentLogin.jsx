import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import { Link } from "react-router-dom";
import { API_BASE_URL } from "../utils/constant";
import { useAuth, USER_TYPES } from "../context/AuthContext";

const StudentLogin = () => {
    const navigate = useNavigate();
    const { login, user, userType, loading: authLoading } = useAuth();

    // Redirect to dashboard if already logged in as a student
    useEffect(() => {
        if (!authLoading && user && userType === USER_TYPES.STUDENT) {
            navigate("/student/dashboard", { replace: true });
        }
    }, [user, userType, authLoading, navigate]);

    // "login" = show registration form, "otp" = show OTP verification
    const [step, setStep] = useState("login");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [formData, setFormData] = useState({
        fullName: "",
        district: "",
        collegeId: "",
        mobileNumber: "",
    });

    const [otp, setOtp] = useState("");

    const districts = ["Chennai", "Thiruvallur", "Kanchipuram"];
    
    // Mock colleges with IDs
    const colleges = [
        { id: "GC001", name: "Government Arts & Science College" },
        // { id: "SRM001", name: "SRM Institute of Science and Technology" },
        // { id: "SAV001", name: "Saveetha Engineering College" },
        // { id: "KAN001", name: "Kanchi University" },
        // { id: "ANJ001", name: "Anjalai Ammal Mahalingam Engineering College" }
    ];

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // ─── Step 1: POST /api/student/login ────────────────────────────────
    const handleLogin = async (e) => {
        e?.preventDefault();
        setError("");
        setSuccess("");

        // Basic validation
        if (!formData.fullName || !formData.district || !formData.collegeId || !formData.mobileNumber) {
            setError("Please fill in all required fields.");
            return;
        }

        setLoading(true);
        try {
            const res = await fetch(`${API_BASE_URL}/api/student/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: formData.fullName,
                    district: formData.district,
                    college_id: formData.collegeId,
                    phone: formData.mobileNumber,
                }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || "Login failed. Please try again.");
            }

            setSuccess(data.message || "OTP sent successfully!");
            setStep("otp");
        } catch (err) {
            setError(err.message || "Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    // ─── Step 2: POST /api/student/verify-otp ───────────────────────────
    const handleVerifyOtp = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (!otp) {
            setError("Please enter the OTP.");
            return;
        }

        setLoading(true);
        try {
            const res = await fetch(`${API_BASE_URL}/api/student/verify-otp`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    phone: formData.mobileNumber,
                    otp: otp,
                }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || "OTP verification failed.");
            }

            // Store user in AuthContext and navigate
            await login(data.user, USER_TYPES.STUDENT);
            setSuccess("Verified successfully! Redirecting...");
            setTimeout(() => navigate("/student/dashboard"), 1000); // Redirect to student dashboard
        } catch (err) {
            setError(err.message || "Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="font-sans min-h-screen bg-white flex flex-col">
            <Header />

            <div className="flex flex-col lg:flex-row w-full flex-grow min-h-[calc(100vh-140px)]">
                {/* Left Sidebar Section */}
                <div className="lg:w-[32%] bg-[#1a2d4b] text-white p-10 md:p-14 flex flex-col justify-start relative overflow-hidden border-r border-white/5 font-sans">
                    <div className="absolute inset-0 bg-gradient-to-b from-[#1a2d4b] via-[#152741] to-[#0f1f35]"></div>

                    <div className="relative z-10 space-y-12">
                        <div className="flex items-start space-x-3">
                            <div className="flex flex-col">
                                <div className="flex items-center space-x-2">
                                    <span className="font-black text-2xl tracking-tighter">SVEEP</span>
                                    <div className="text-[0.5rem] leading-[1.1] opacity-60 font-light border-l border-white/20 pl-2">
                                        <p>Systematic Voters' Education</p>
                                        <p>and Electoral Participation</p>
                                    </div>
                                </div>
                                <h2 className="text-xl font-bold tracking-wide mt-1">Kanchipuram District</h2>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h1 className="text-[3.5rem] leading-[1] font-serif font-bold">
                                Your Vote is <br />
                                <span className="text-[#f26922]">Your Voice.</span>
                            </h1>
                            <p className="text-gray-300/80 text-sm md:text-base max-w-xs leading-relaxed font-light">
                                Login to participate in SVEEP activities, upload your voter awareness efforts and earn certificates.
                            </p>
                        </div>

                        <div className="space-y-6 pt-4">
                            {[
                                {
                                    text: "Upload activity photos & videos",
                                    icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path></svg>
                                },
                                {
                                    text: "Participate in voter awareness quizzes",
                                    icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                },
                                {
                                    text: "Download participation certificates",
                                    icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                                },
                                {
                                    text: "Share activities on social media",
                                    icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"></path></svg>
                                }
                            ].map((item, idx) => (
                                <div key={idx} className="flex items-center space-x-5 group cursor-pointer">
                                    <div className="w-10 h-10 rounded-lg bg-[#f26922]/20 border border-[#f26922]/40 flex items-center justify-center text-[#f26922] transition-all duration-300 group-hover:bg-[#f26922] group-hover:text-white">
                                        {item.icon}
                                    </div>
                                    <span className="text-sm font-medium text-gray-200 group-hover:text-white transition-colors">{item.text}</span>
                                </div>
                            ))}
                        </div>

                        <div className="pt-10">
                            <div className="w-full h-[3px] flex opacity-80">
                                <div className="w-1/4 h-full bg-[#f26922]"></div>
                                <div className="w-1/4 h-full bg-[#ffb900]"></div>
                                <div className="w-1/4 h-full bg-[#34a853]"></div>
                                <div className="w-1/4 h-full bg-[#4285f4]"></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Form Section */}
                <div className="lg:w-[68%] bg-[#f4f7fa] p-8 md:p-16 flex flex-col items-center justify-center relative">
                    <div className="w-full max-w-xl bg-white rounded-2xl shadow-[0_10px_40px_-5px_rgba(0,0,0,0.05)] border border-gray-100/50 p-10 md:p-12">

                        {/* Icon/Avatar Section */}
                        <div className="flex flex-col items-center mb-10 text-center">
                            <div className="bg-[#1a56db] p-4 rounded-xl shadow-lg mb-5 text-white">
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                            </div>
                            <h3 className="text-2xl font-bold text-[#1e293b]">
                                {step === "login" ? "Student Login" : "Verify OTP"}
                            </h3>
                            <p className="text-gray-400 text-sm mt-1">
                                {step === "login" 
                                    ? "Please enter your student details to proceed" 
                                    : `Enter the OTP sent to ${formData.mobileNumber}`}
                            </p>
                        </div>

                        {/* Messages */}
                        {error && (
                            <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm flex items-center space-x-2">
                                <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                <span>{error}</span>
                            </div>
                        )}
                        {success && (
                            <div className="mb-6 p-4 rounded-xl bg-green-50 border border-green-200 text-green-600 text-sm flex items-center space-x-2">
                                <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                <span>{success}</span>
                            </div>
                        )}

                        {/* Step 1: Login Form */}
                        {step === "login" && (
                            <form onSubmit={handleLogin} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest flex items-center">
                                            Full Name <span className="text-red-500 ml-1">*</span>
                                        </label>
                                        <div className="relative group">
                                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-blue-500 group-focus-within:text-blue-600 transition-colors">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                                            </div>
                                            <input
                                                name="fullName"
                                                value={formData.fullName}
                                                onChange={handleChange}
                                                type="text" placeholder="Enter your full name" className="w-full bg-[#f8fafc] border border-gray-100 rounded-xl py-4 pl-12 pr-4 text-sm focus:border-blue-400 focus:bg-white focus:outline-none transition-all shadow-sm" />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest flex items-center">
                                            District <span className="text-red-500 ml-1">*</span>
                                        </label>
                                        <div className="relative group">
                                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-blue-500 group-focus-within:text-blue-600 transition-colors">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                            </div>
                                            <select
                                                name="district"
                                                value={formData.district}
                                                onChange={handleChange}
                                                className="w-full bg-[#f8fafc] border border-gray-100 rounded-xl py-4 pl-12 pr-4 text-sm focus:border-blue-400 focus:bg-white focus:outline-none transition-all appearance-none cursor-pointer shadow-sm">
                                                <option value="">— Select District —</option>
                                                {districts.map(d => <option key={d} value={d}>{d}</option>)}
                                            </select>
                                            <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-gray-400">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest flex items-center">
                                        College <span className="text-red-500 ml-1">*</span>
                                    </label>
                                    <div className="relative group">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-blue-500 group-focus-within:text-blue-600 transition-colors">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                                        </div>
                                        <select
                                            name="collegeId"
                                            value={formData.collegeId}
                                            onChange={handleChange}
                                            className="w-full bg-[#f8fafc] border border-gray-100 rounded-xl py-4 pl-12 pr-4 text-sm focus:border-blue-400 focus:bg-white focus:outline-none transition-all appearance-none cursor-pointer shadow-sm">
                                            <option value="">— Select College —</option>
                                            {colleges.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                                        </select>
                                        <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-gray-400">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest flex items-center">
                                        Mobile Number <span className="text-red-500 ml-1">*</span>
                                    </label>
                                    <div className="relative group">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-blue-500 group-focus-within:text-blue-600 transition-colors">
                                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>
                                        </div>
                                        <input
                                            name="mobileNumber"
                                            value={formData.mobileNumber}
                                            onChange={handleChange}
                                            type="tel" placeholder="+91 10 digit mobile number" className="w-full bg-[#f8fafc] border border-gray-100 rounded-xl py-4 pl-12 pr-4 text-sm focus:border-blue-400 focus:bg-white focus:outline-none transition-all shadow-sm" />
                                    </div>
                                </div>

                                <div className="border border-gray-100 rounded-xl p-4 flex items-center space-x-3 w-max bg-white shadow-sm hover:border-blue-200 transition-colors cursor-pointer group">
                                    <input type="checkbox" id="robot-check" className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer" />
                                    <label htmlFor="robot-check" className="text-sm font-medium text-gray-500 cursor-pointer select-none group-hover:text-blue-600 transition-colors">I'm not a robot</label>
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full bg-[#2563eb] hover:bg-[#1d4ed8] disabled:opacity-60 disabled:cursor-not-allowed text-white py-4 rounded-xl flex items-center justify-center space-x-3 shadow-lg shadow-blue-100 transition-all transform active:scale-[0.98] font-bold"
                                >
                                    {loading ? (
                                        <>
                                            <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path></svg>
                                            <span>Sending OTP...</span>
                                        </>
                                    ) : (
                                        <>
                                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z"></path></svg>
                                            <span>Send OTP</span>
                                        </>
                                    )}
                                </button>

                                <div className="text-center pt-4">
                                    <p className="text-sm text-gray-400 font-medium">
                                        Are you a College? <Link to="/college-login" className="text-blue-600 hover:text-blue-800 transition-colors font-bold ml-1">College Login →</Link>
                                    </p>
                                </div>
                            </form>
                        )}

                        {/* Step 2: OTP Verification */}
                        {step === "otp" && (
                            <form onSubmit={handleVerifyOtp} className="space-y-7">
                                <div className="space-y-2">
                                    <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest flex items-center">
                                        Enter OTP <span className="text-red-500 ml-1">*</span>
                                    </label>
                                    <div className="relative group">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-blue-500 group-focus-within:text-blue-600 transition-colors">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                                        </div>
                                        <input
                                            value={otp}
                                            onChange={(e) => setOtp(e.target.value)}
                                            type="text"
                                            maxLength={6}
                                            placeholder="Enter 6-digit OTP"
                                            className="w-full bg-[#f8fafc] border border-gray-100 rounded-xl py-4 pl-12 pr-4 text-sm text-center tracking-[0.5em] font-mono text-lg focus:border-blue-400 focus:bg-white focus:outline-none transition-all shadow-sm"
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full bg-[#16a34a] hover:bg-[#15803d] disabled:opacity-60 disabled:cursor-not-allowed text-white py-4 rounded-xl flex items-center justify-center space-x-3 shadow-lg shadow-green-100 transition-all transform active:scale-[0.98] font-bold"
                                >
                                    {loading ? (
                                        <>
                                            <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path></svg>
                                            <span>Verifying...</span>
                                        </>
                                    ) : (
                                        <>
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                            <span>Verify OTP</span>
                                        </>
                                    )}
                                </button>

                                <div className="flex items-center justify-between text-sm">
                                    <button
                                        type="button"
                                        onClick={() => { setStep("login"); setError(""); setSuccess(""); setOtp(""); }}
                                        className="text-gray-400 hover:text-gray-600 transition-colors flex items-center space-x-1"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                                        <span>Back to Login</span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleLogin}
                                        disabled={loading}
                                        className="text-blue-500 hover:text-blue-700 font-medium transition-colors disabled:opacity-50"
                                    >
                                        Resend OTP
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default StudentLogin;
