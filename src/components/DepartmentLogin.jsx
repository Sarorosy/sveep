import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import { API_BASE_URL } from "../utils/constant";
import { useAuth, USER_TYPES } from "../context/AuthContext";

const DepartmentLogin = () => {
    const navigate = useNavigate();
    const { login, user, userType, loading: authLoading } = useAuth();

    const [formData, setFormData] = useState({
        username: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Redirect if already logged in as a department user
    useEffect(() => {
        if (!authLoading && user && userType === USER_TYPES.DEPARTMENT) {
            navigate("/department/dashboard", { replace: true });
        }
    }, [user, userType, authLoading, navigate]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (!formData.username || !formData.password) {
            setError("Please enter both username and password.");
            return;
        }

        setLoading(true);
        try {
            const res = await fetch(`${API_BASE_URL}/api/department/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    username: formData.username,
                    password: formData.password,
                }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || "Invalid credentials. Please try again.");
            }

            // On success, store the user in AuthContext
            await login(data.department || data, USER_TYPES.DEPARTMENT);
            setSuccess("Login successful! Redirecting...");

            // Navigate to dashboard after short delay
            setTimeout(() => {
                navigate("/department/dashboard");
            }, 1000);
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
                        {/* Logo Section */}
                        <div className="flex items-start space-x-3">
                            <div className="flex flex-col">
                                <div className="flex items-center space-x-2">
                                    <span className="font-black text-2xl tracking-tighter">SVEEP</span>
                                    <div className="text-[0.5rem] leading-[1.1] font-light border-l border-white/20 pl-2">
                                        <p className="opacity-60 text-white">Systematic Voters' Education</p>
                                        <p className="opacity-60 text-white">and Electoral Participation</p>
                                    </div>
                                </div>
                                <h2 className="text-xl font-bold tracking-wide mt-1">Kanchipuram District</h2>
                            </div>
                        </div>

                        {/* Hero Typography */}
                        <div className="space-y-4">
                            <h1 className="text-[3rem] leading-[1.1] font-serif font-bold">
                                Admin Control <br />
                                <span className="text-[#f26922]">Centre.</span>
                            </h1>
                            <p className="text-gray-300/80 text-sm md:text-base max-w-xs leading-relaxed font-light">
                                Secure access for District Election Officers, BDOs and Departmental Heads to manage SVEEP activities across Tamil Nadu.
                            </p>
                        </div>

                        {/* Action List Section */}
                        <div className="space-y-6 pt-4">
                            {[
                                {
                                    text: "Approve student & college activities",
                                    icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                },
                                {
                                    text: "View district-wise reports",
                                    icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
                                },
                                {
                                    text: "Post activities to social media",
                                    icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"></path></svg>
                                },
                                {
                                    text: "Role-based access control",
                                    icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12H7m2 4H7m2 4H7m10-4h-2m2 4h-2m2 4h-2m-2-12l-4-4m0 0L8 8m4-4v12"></path></svg>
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

                        {/* Bottom Decoration Section */}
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
                    <div className="w-full max-w-md bg-white rounded-2xl shadow-[0_10px_40px_-5px_rgba(0,0,0,0.05)] border border-gray-100/50 p-10 md:p-12">

                        {/* Avatar Hub with Admin Icon */}
                        <div className="flex flex-col items-center mb-10 text-center">
                            <div className="bg-[#1e40af] p-4 rounded-3xl shadow-lg mb-5 text-white">
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                            </div>
                            <h3 className="text-2xl font-bold text-[#1e293b]">Department Login</h3>
                            <p className="text-gray-400 text-sm mt-1">Collector Office / SVEEP Team Access</p>
                        </div>

                        {/* Error & Success Messages */}
                        {error && (
                            <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm flex items-center space-x-2 animate-shake">
                                <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                <span>{error}</span>
                            </div>
                        )}
                        {success && (
                            <div className="mb-6 p-4 rounded-xl bg-green-50 border border-green-200 text-green-600 text-sm flex items-center space-x-2 animate-fadeIn">
                                <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                <span>{success}</span>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest flex items-center">
                                    Username <span className="text-red-500 ml-1">*</span>
                                </label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-blue-500 transition-colors group-focus-within:text-blue-600">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                                    </div>
                                    <input
                                        name="username"
                                        value={formData.username}
                                        onChange={handleChange}
                                        type="text"
                                        placeholder="Enter Username"
                                        className="w-full bg-[#f8fafc] border border-gray-100 rounded-xl py-4 pl-12 pr-4 text-sm focus:border-blue-400 focus:bg-white focus:outline-none transition-all shadow-sm"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest flex items-center">
                                    Password <span className="text-red-500 ml-1">*</span>
                                </label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-blue-500 transition-colors group-focus-within:text-blue-600">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                                    </div>
                                    <input
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        type="password"
                                        placeholder="Enter your password"
                                        className="w-full bg-[#f8fafc] border border-gray-100 rounded-xl py-4 pl-12 pr-12 text-sm focus:border-blue-400 focus:bg-white focus:outline-none transition-all shadow-sm"
                                    />
                                    <button type="button" className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                                    </button>
                                </div>
                            </div>

                            {/* Bot Check */}
                            <div className="border border-gray-100 rounded-xl p-4 flex items-center space-x-3 w-max bg-white shadow-sm hover:border-blue-200 transition-colors cursor-pointer group">
                                <input type="checkbox" id="robot-check" className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer" />
                                <label htmlFor="robot-check" className="text-sm font-medium text-gray-400 cursor-pointer select-none group-hover:text-blue-600 transition-colors">I'm not a robot</label>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-[#2563eb] hover:bg-[#1d4ed8] disabled:opacity-60 text-white py-4 rounded-xl flex items-center justify-center space-x-3 shadow-lg shadow-blue-100 transition-all transform active:scale-[0.98] font-bold"
                            >
                                {loading ? (
                                    <>
                                        <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path></svg>
                                        <span>Logging in...</span>
                                    </>
                                ) : (
                                    <>
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                                        <span>Login to Admin Panel</span>
                                    </>
                                )}
                            </button>

                            <div className="flex flex-col items-center space-y-4 pt-2">
                                <a href="#" className="text-xs text-blue-600 hover:text-blue-800 font-bold flex items-center transition-colors">
                                    <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                                    Forgot Password?
                                </a>
                                <div className="flex items-center space-x-4">
                                    <Link to="/student-login" className="text-sm text-gray-400 hover:text-blue-600 font-bold flex items-center transition-colors">
                                        <svg className="w-3.5 h-3.5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"></path></svg>
                                        Student Login
                                    </Link>
                                    <span className="text-gray-300">|</span>
                                    <Link to="/college-login" className="text-sm text-gray-400 hover:text-blue-600 font-bold flex items-center transition-colors">
                                        <svg className="w-3.5 h-3.5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                                        College Login
                                    </Link>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default DepartmentLogin;
