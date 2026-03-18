import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import { API_BASE_URL } from "../utils/constant";
import { useAuth, USER_TYPES } from "../context/AuthContext";

const PublicLogin = () => {
    const navigate = useNavigate();
    const { login, user, userType, loading: authLoading } = useAuth();

    // Redirect to dashboard if already logged in as a public user
    useEffect(() => {
        if (!authLoading && user && userType === USER_TYPES.PUBLIC) {
            navigate("/citizen/dashboard", { replace: true });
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
        age: "",
        mobileNumber: "",
    });

    const [otp, setOtp] = useState("");

    const districts = ["Chennai", "Thiruvallur", "Kanchipuram"];

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // ─── Step 1: POST /api/citizen/login ────────────────────────────────
    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        // Basic validation
        if (!formData.fullName || !formData.district || !formData.mobileNumber) {
            setError("Please fill in all required fields.");
            return;
        }

        setLoading(true);
        try {
            const res = await fetch(`${API_BASE_URL}/api/citizen/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: formData.fullName,
                    district: formData.district,
                    age: formData.age,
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

    // ─── Step 2: POST /api/citizen/verify-otp ───────────────────────────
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
            const res = await fetch(`${API_BASE_URL}/api/citizen/verify-otp`, {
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

            // On success, store user in AuthContext and navigate
            await login(data.user, USER_TYPES.PUBLIC);
            setSuccess("Verified successfully! Redirecting...");
            setTimeout(() => navigate("/citizen/dashboard"), 1000);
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
                <div className="lg:w-[32%] bg-[#1a2d4b] text-white p-10 md:p-14 flex flex-col justify-start relative overflow-hidden border-r border-white/5">
                    {/* Background Subtle Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-b from-[#1a2d4b] via-[#152741] to-[#0f1f35]"></div>

                    <div className="relative z-10 space-y-12">
                        {/* Logo Section matching image */}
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

                        {/* Hero Typography */}
                        <div className="space-y-4">
                            <h1 className="text-[3.5rem] leading-[1] font-serif font-bold">
                                Your Vote is <br />
                                <span className="text-[#f26922]">Your Voice.</span>
                            </h1>
                            <p className="text-gray-300/80 text-sm md:text-base max-w-xs leading-relaxed font-light">
                                Join the SVEEP citizen initiative and take the voter pledge to strengthen democracy.
                            </p>
                        </div>

                        {/* Action List Section */}
                        <div className="space-y-6 pt-4">
                            {[
                                {
                                    text: "Take voter awareness pledge",
                                    icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>
                                },
                                {
                                    text: "Upload awareness selfies",
                                    icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                },
                                {
                                    text: "Share voter awareness messages",
                                    icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"></path></svg>
                                }
                            ].map((item, idx) => (
                                <div key={idx} className="flex items-center space-x-5 group cursor-pointer group">
                                    <div className="w-10 h-10 rounded-lg bg-[#f26922]/20 border border-[#f26922]/40 flex items-center justify-center text-[#f26922] transition-all duration-300 group-hover:bg-[#f26922] group-hover:text-white">
                                        {item.icon}
                                    </div>
                                    <span className="text-sm font-medium text-gray-200 group-hover:text-white transition-colors">{item.text}</span>
                                </div>
                            ))}
                        </div>

                        {/* Bottom Decoration Section */}
                        <div className="pt-20">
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

                        {/* Avatar Hub */}
                        <div className="flex flex-col items-center mb-10 text-center">
                            <div className="bg-[#1a56db] p-4 rounded-xl shadow-lg mb-5 text-white">
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                            </div>
                            <h3 className="text-2xl font-bold text-[#1e293b]">
                                {step === "login" ? "Citizen Login" : "Verify OTP"}
                            </h3>
                            <p className="text-gray-400 text-sm mt-1">
                                {step === "login"
                                    ? "Please enter your details to proceed"
                                    : `Enter the OTP sent to ${formData.mobileNumber}`}
                            </p>
                        </div>

                        {/* Error & Success Messages */}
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

                        {/* ─── STEP 1: Login Form ─── */}
                        {step === "login" && (
                            <form onSubmit={handleLogin} className="space-y-7">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                                    <div className="space-y-2">
                                        <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest flex items-center">
                                            Full Name <span className="text-red-500 ml-1">*</span>
                                        </label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-blue-500">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                                            </div>
                                            <input
                                                name="fullName"
                                                value={formData.fullName}
                                                onChange={handleChange}
                                                type="text" placeholder="Enter your full name" className="w-full bg-[#f8fafc] border border-gray-100 rounded-xl py-4 pl-12 pr-4 text-sm focus:border-blue-400 focus:bg-white focus:outline-none transition-all" />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest flex items-center">
                                            District <span className="text-red-500 ml-1">*</span>
                                        </label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-blue-500">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                            </div>
                                            <select
                                                name="district"
                                                value={formData.district}
                                                onChange={handleChange}
                                                className="w-full bg-[#f8fafc] border border-gray-100 rounded-xl py-4 pl-12 pr-4 text-sm focus:border-blue-400 focus:bg-white focus:outline-none transition-all appearance-none cursor-pointer">
                                                <option value="">— Select District —</option>
                                                {districts.map(d => <option key={d} value={d}>{d}</option>)}
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                                    <div className="space-y-2">
                                        <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest flex items-center">AGE</label>
                                        <input
                                            name="age"
                                            value={formData.age}
                                            onChange={handleChange}
                                            type="number" placeholder="Enter your Age" className="w-full bg-[#f8fafc] border border-gray-100 rounded-xl py-4 px-6 text-sm focus:border-blue-400 focus:bg-white focus:outline-none transition-all" />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest flex items-center">
                                            Mobile Number <span className="text-red-500 ml-1">*</span>
                                        </label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-blue-500">
                                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>
                                            </div>
                                            <input
                                                name="mobileNumber"
                                                value={formData.mobileNumber}
                                                onChange={handleChange}
                                                type="tel" placeholder="+91 10 digit mobile number" className="w-full bg-[#f8fafc] border border-gray-100 rounded-xl py-4 pl-12 pr-4 text-sm focus:border-blue-400 focus:bg-white focus:outline-none transition-all" />
                                        </div>
                                    </div>
                                </div>

                                {/* Bot Check */}
                                <div className="border border-gray-100 rounded-lg p-4 flex items-center space-x-3 w-max bg-white shadow-sm">
                                    <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer" />
                                    <span className="text-sm font-medium text-gray-500">I'm not a robot</span>
                                </div>

                                {/* Submit Button */}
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
                            </form>
                        )}

                        {/* ─── STEP 2: OTP Verification ─── */}
                        {step === "otp" && (
                            <form onSubmit={handleVerifyOtp} className="space-y-7">
                                <div className="space-y-2">
                                    <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest flex items-center">
                                        Enter OTP <span className="text-red-500 ml-1">*</span>
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-blue-500">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                                        </div>
                                        <input
                                            value={otp}
                                            onChange={(e) => setOtp(e.target.value)}
                                            type="text"
                                            maxLength={6}
                                            placeholder="Enter 6-digit OTP"
                                            className="w-full bg-[#f8fafc] border border-gray-100 rounded-xl py-4 pl-12 pr-4 text-sm text-center tracking-[0.5em] font-mono text-lg focus:border-blue-400 focus:bg-white focus:outline-none transition-all"
                                        />
                                    </div>
                                </div>

                                {/* Verify Button */}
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

                                {/* Resend / Go Back */}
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

export default PublicLogin;
