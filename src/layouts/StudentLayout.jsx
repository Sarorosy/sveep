import React from "react";
import { Outlet, Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const StudentLayout = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = async () => {
        await logout();
        navigate("/student-login");
    };

    const navItems = [
        { name: "Dashboard", path: "/student/dashboard", icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" },
        { name: "Upload Activity", path: "/student/upload-activity", icon: "M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" },
        { name: "My Activities", path: "/student/activities", icon: "M4 6h16M4 10h16M4 14h16M4 18h16" },
        { name: "Quiz", path: "/student/quiz", icon: "M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" },
        { name: "Certificate Download", path: "/student/certificates", icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.621 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" },
        // { name: "My Profile", path: "/student/profile", icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" },
    ];

    return (
        <div className="min-h-screen bg-[#f1f5f9] flex flex-col font-sans">
            {/* Header */}
            <header className="h-16 bg-[#1a2d4b] text-white flex items-center justify-between px-6 sticky top-0 z-50 shadow-md">
                <div className="flex items-center space-x-4">
                    <div className="flex flex-col">
                        <div className="flex items-center space-x-2">
                            <span className="font-black text-xl tracking-tighter">SVEEP</span>
                            <div className="text-[0.4rem] leading-[1.1] opacity-60 font-light border-l border-white/20 pl-2">
                                <p>Systematic Voters' Education</p>
                                <p>and Electoral Participation</p>
                            </div>
                        </div>
                        <h2 className="text-xs font-bold tracking-wide">Kanchipuram District</h2>
                    </div>
                    <div className="h-8 w-px bg-white/10 mx-2"></div>
                    <h1 className="text-lg font-semibold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">Student Portal</h1>
                </div>

                <div className="flex items-center space-x-6">
                    <div className="hidden md:flex flex-col items-end text-sm">
                        <span className="font-medium text-white/90 flex items-center">
                            <svg className="w-4 h-4 mr-1 text-blue-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"></path></svg>
                            {user?.name || "Student Name"}
                        </span>
                        <span className="text-xs text-white/50">{user?.college_id || "School/College Name"}</span>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="flex items-center space-x-2 bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg text-sm font-medium transition-all border border-white/5 hover:border-white/20 group"
                    >
                        <svg className="w-4 h-4 text-red-400 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
                        <span>Logout</span>
                    </button>
                </div>
            </header>

            <div className="flex flex-1 overflow-hidden">
                {/* Sidebar */}
                <aside className="w-64 bg-white border-r border-gray-200 flex flex-col shadow-sm z-40 hidden lg:flex">
                    {/* Sidebar Profile Summary */}
                    <div className="p-6 bg-gradient-to-br from-[#2563eb] to-[#1e40af] text-white m-4 rounded-2xl shadow-lg relative overflow-hidden group">
                        <div className="absolute top-0 right-0 -mr-8 -mt-8 w-24 h-24 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-all duration-700"></div>
                        <div className="relative z-10 flex flex-col items-center text-center">
                            <div className="w-16 h-16 rounded-full bg-white/20 border-2 border-white/30 flex items-center justify-center text-2xl font-bold mb-3 shadow-inner">
                                {user?.name?.charAt(0) || "S"}
                            </div>
                            <h3 className="font-bold text-lg leading-tight capitalize">{user?.name || "Student Name"}</h3>
                            <p className="text-xs text-white/70 mt-1 uppercase tracking-wider">{user?.college_id || "1017 - RIGHT SCHOOL"}</p>
                            <div className="flex items-center text-[10px] text-white/60 mt-2 bg-black/10 px-2 py-0.5 rounded-full">
                                <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"></path></svg>
                                {user?.district || "Chennai"}
                            </div>
                        </div>
                    </div>

                    <nav className="flex-1 px-4 py-4 space-y-1">
                        {navItems.map((item) => {
                            const isActive = location.pathname === item.path;
                            return (
                                <Link
                                    key={item.name}
                                    to={item.path}
                                    className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group ${isActive
                                            ? "bg-blue-50 text-blue-700 shadow-sm"
                                            : "text-gray-600 hover:bg-gray-50 hover:text-blue-600"
                                        }`}
                                >
                                    <svg className={`w-5 h-5 transition-transform duration-200 group-hover:scale-110 ${isActive ? "text-blue-600" : "text-gray-400 group-hover:text-blue-500"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon}></path>
                                    </svg>
                                    <span className="text-sm font-semibold tracking-wide">{item.name}</span>
                                    {isActive && <div className="ml-auto w-1.5 h-1.5 bg-blue-600 rounded-full shadow-[0_0_8px_rgba(37,99,235,0.6)]"></div>}
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="p-4 border-t border-gray-100 space-y-2 pb-8">
                        <Link
                            to="/"
                            className="flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-500 hover:bg-orange-50 hover:text-orange-600 transition-all duration-200 group"
                        >
                            <svg className="w-5 h-5 text-gray-400 group-hover:text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
                            <span className="text-sm font-semibold">Public Portal</span>
                        </Link>
                        <button
                            onClick={handleLogout}
                            className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 transition-all duration-200 group"
                        >
                            <svg className="w-5 h-5 text-red-400 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
                            <span className="text-sm font-semibold">Logout</span>
                        </button>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 overflow-y-auto p-4 md:p-8 bg-[#f8fafc]">
                    {/* Breadcrumbs */}
                    <nav className="flex items-center text-xs font-semibold text-gray-400 mb-6 bg-white w-max px-4 py-2 rounded-lg shadow-sm border border-gray-50 uppercase tracking-widest">
                        <Link to="/student/dashboard" className="flex items-center hover:text-blue-500 transition-colors">
                            <svg className="w-3 h-3 mr-1.5" fill="currentColor" viewBox="0 0 20 20"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"></path></svg>
                            Home
                        </Link>
                        {location.pathname !== "/student/dashboard" && (
                            <>
                                <span className="mx-2 text-gray-300">/</span>
                                <span className="text-blue-600">{navItems.find(i => i.path === location.pathname)?.name || "Current Page"}</span>
                            </>
                        )}
                    </nav>

                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default StudentLayout;
