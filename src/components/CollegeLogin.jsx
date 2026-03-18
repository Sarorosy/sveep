import React, { useState, useEffect } from "react";
import Header from "./Header";
import Footer from "./Footer";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { API_BASE_URL } from "../utils/constant";

const CollegeLogin = () => {
    const { login, isAuthenticated, userType, USER_TYPES } = useAuth();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        collegeId: "",
        password: ""
    });
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (isAuthenticated && userType === USER_TYPES.COLLEGE) {
            navigate("/college/dashboard");
        }
    }, [isAuthenticated, userType, navigate, USER_TYPES]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        try {
            const response = await fetch(`${API_BASE_URL}/api/college/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    college_id: formData.collegeId,
                    password: formData.password,
                }),
            });

            const data = await response.json();

            if (data.success) {
                await login(data.college, USER_TYPES.COLLEGE);
                navigate("/college/dashboard");
            } else {
                setError(data.message || "Invalid College ID or Password");
            }
        } catch (err) {
            setError("Something went wrong. Please try again.");
            console.error("Login Error:", err);
        } finally {
            setIsLoading(false);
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
                            <h1 className="text-[3rem] leading-[1.1] font-serif font-bold">
                                Empower Your <br />
                                <span className="text-[#f26922]">Campus Voters.</span>
                            </h1>
                            <p className="text-gray-300/80 text-sm md:text-base max-w-xs leading-relaxed font-light">
                                Login to manage your college's SVEEP activities, track participation and submit reports to the District Election Office.
                            </p>
                        </div>

                        {/* Action List Section */}
                        <div className="space-y-6 pt-4">
                            {[
                                {
                                    text: "Upload college SVEEP activities",
                                    icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
                                },
                                {
                                    text: "Track student participation",
                                    icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
                                },
                                {
                                    text: "View activity reports & analytics",
                                    icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
                                },
                                {
                                    text: "Approve student submissions",
                                    icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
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

                        {/* Avatar Hub with College Icon */}
                        <div className="flex flex-col items-center mb-10 text-center">
                            <div className="bg-[#f26922] p-4 rounded-xl shadow-lg mb-5 text-white">
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                            </div>
                            <h3 className="text-2xl font-bold text-[#1e293b]">College Login</h3>
                            <p className="text-gray-400 text-sm mt-1">Nodal Officer / College Administrator</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {error && (
                                <div className="bg-red-50 border border-red-100 text-red-600 px-4 py-3 rounded-xl text-xs font-bold flex items-center animate-shake">
                                    <svg className="w-4 h-4 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd"></path></svg>
                                    {error}
                                </div>
                            )}

                            <div className="space-y-2">
                                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest flex items-center">
                                    College ID <span className="text-red-500 ml-1">*</span>
                                </label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-blue-500 transition-colors group-focus-within:text-blue-600">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                                    </div>
                                    <input
                                        name="collegeId"
                                        value={formData.collegeId}
                                        onChange={handleChange}
                                        required
                                        type="text" placeholder="Enter College ID" className="w-full bg-[#f8fafc] border border-gray-100 rounded-xl py-4 pl-12 pr-4 text-sm focus:border-blue-400 focus:bg-white focus:outline-none transition-all shadow-sm" />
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
                                        required
                                        type="password" placeholder="Enter your password" className="w-full bg-[#f8fafc] border border-gray-100 rounded-xl py-4 pl-12 pr-12 text-sm focus:border-blue-400 focus:bg-white focus:outline-none transition-all shadow-sm" />
                                </div>
                            </div>

                            {/* Bot Check */}
                            <div className="border border-gray-100 rounded-xl p-4 flex items-center space-x-3 w-max bg-white shadow-sm hover:border-blue-200 transition-colors cursor-pointer group">
                                <input type="checkbox" id="robot-check" required className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer" />
                                <label htmlFor="robot-check" className="text-sm font-medium text-gray-400 cursor-pointer select-none group-hover:text-blue-600 transition-colors">I'm not a robot</label>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={isLoading}
                                className={`w-full ${isLoading ? "bg-blue-400 cursor-not-allowed" : "bg-[#2563eb] hover:bg-[#1d4ed8]"} text-white py-4 rounded-xl flex items-center justify-center space-x-3 shadow-lg shadow-blue-100 transition-all transform active:scale-[0.98] font-bold`}
                            >
                                {isLoading ? (
                                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                ) : (
                                    <>
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"></path></svg>
                                        <span>Login to College Portal</span>
                                    </>
                                )}
                            </button>

                            <div className="flex flex-col items-center space-y-3 pt-2">
                                <a href="#" className="text-xs text-blue-600 hover:text-blue-800 font-bold flex items-center transition-colors">
                                    <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                                    Forgot Password?
                                </a>
                                <p className="text-sm text-gray-400 font-medium">
                                    Are you a Student? <Link to="/student-login" className="text-blue-600 hover:text-blue-800 transition-colors font-bold ml-1">Student Login →</Link>
                                </p>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default CollegeLogin;
