import React from "react";
import { Link, useLocation } from "react-router-dom";

const Header = () => {
    const location = useLocation();
    const isActive = (path) => location.pathname === path;

    return (
        <>
            {/* --- Top Thin Bar --- */}
            <div className="bg-[#101f3e] text-white text-xs sm:text-sm py-3 px-6 flex flex-col sm:flex-row justify-between items-center z-20">
                <div className="flex items-center space-x-2">
                    {/* ECI Icon Placeholder */}
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    <span className="font-medium tracking-wide">SVEEP Initiative — Kanchipuram District</span>
                </div>
                <div className="flex items-center space-x-4 mt-2 sm:mt-0 font-light text-gray-300">
                    <Link to="/public-login" className="hover:text-white flex items-center space-x-1">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                        <span>Public Login</span>
                    </Link>
                    <span className="text-gray-600">|</span>
                    <Link to="/student-login" className="hover:text-white flex items-center space-x-1">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"></path></svg>
                        <span>Student</span>
                    </Link>
                    <span className="text-gray-600">|</span>
                    <Link to="/college-login" className="hover:text-white flex items-center space-x-1">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                        <span>College</span>
                    </Link>
                    <span className="text-gray-600">|</span>
                    <Link to="/department-login" className="hover:text-white flex items-center space-x-1">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                        <span>Department</span>
                    </Link>
                </div>
            </div>

            {/* --- Main Navbar --- */}
            <nav className="bg-[#183a66] text-white py-4 px-6 md:px-12 flex flex-col md:flex-row justify-between items-center shadow-md relative z-20 border-b-[4px] border-[#f26922]/90">
                {/* Logo Section */}
                <div className="flex items-center space-x-4">
                    <div className="bg-[#244b82] px-3 py-1.5 rounded flex items-center shadow-inner">
                        <span className="font-bold text-xl tracking-wider">SVEEP</span>
                        <div className="text-[0.55rem] leading-tight ml-2 border-l border-white/30 pl-2 opacity-90">
                            <p>Systematic Voters' Education</p>
                            <p>and Electoral Participation</p>
                        </div>
                    </div>
                    <div className="flex flex-col">
                        <h1 className="text-lg md:text-xl font-bold tracking-wide">SVEEP Portal</h1>
                        <p className="text-xs text-blue-200">Kanchipuram District — Voter Awareness</p>
                    </div>
                </div>

                {/* Desktop Menu */}
                <div className="hidden lg:flex items-center space-x-6 mt-4 md:mt-0 font-medium text-sm">
                    <Link to="/" className={`flex items-center space-x-1 transition ${isActive('/') ? 'text-orange-400' : 'hover:text-orange-400'}`}>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
                        <span>Home</span>
                    </Link>
                    <Link to="/gallery" className={`flex items-center space-x-1 transition ${isActive('/gallery') ? 'text-orange-400' : 'hover:text-orange-400'}`}>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                        <span>Gallery</span>
                    </Link>
                    <Link to="/about" className={`flex items-center space-x-1 transition ${isActive('/about') ? 'text-orange-400' : 'hover:text-orange-400'}`}>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        <span>About</span>
                    </Link>
                    <Link to="/contact" className={`flex items-center space-x-1 transition ${isActive('/contact') ? 'text-orange-400' : 'hover:text-orange-400'}`}>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                        <span>Contact</span>
                    </Link>
                    <button className="bg-[#ff7b1c] hover:bg-[#e8670d] text-white px-5 py-2.5 rounded-full font-bold flex items-center space-x-2 transition shadow-lg border border-[#ff8e3e]">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"></path></svg>
                        <span>Participate Now</span>
                    </button>
                </div>
            </nav>
        </>
    );
};

export default Header;
