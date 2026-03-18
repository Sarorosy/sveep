import React from "react";

const Footer = () => {
    return (
        <footer className="bg-[#15345c] text-white pt-16 pb-6 w-full border-t border-white/5">
            <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">

                {/* Brand */}
                <div className="col-span-1 md:col-span-4 flex flex-col">
                    <div className="flex items-center space-x-4 mb-6">
                        <div className="bg-[#244b82] px-3 py-1.5 rounded flex items-center shadow-inner">
                            <span className="font-bold text-xl tracking-wider">SVEEP</span>
                        </div>
                        <div className="flex flex-col">
                            <h1 className="text-lg font-bold tracking-wide">SVEEP Portal</h1>
                        </div>
                    </div>
                    <p className="text-sm text-blue-200/80 leading-relaxed max-w-sm">
                        Systematic Voters' Education and Electoral Participation initiative by Kanchipuram District, Tamil Nadu, India.
                    </p>
                </div>

                {/* Quick Links */}
                <div className="col-span-1 md:col-span-2">
                    <h3 className="font-bold mb-6 text-sm tracking-widest relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-1/2 after:h-[2px] after:bg-orange-500">QUICK LINKS</h3>
                    <ul className="space-y-4 text-sm text-blue-200/90 font-light">
                        <li><a href="#" className="hover:text-white transition">Home</a></li>
                        <li><a href="#" className="hover:text-white transition">Gallery</a></li>
                        <li><a href="#" className="hover:text-white transition">About SVEEP</a></li>
                        <li><a href="#" className="hover:text-white transition">Contact Us</a></li>
                        <li><a href="#" className="hover:text-white transition">Take Voter Pledge</a></li>
                    </ul>
                </div>

                {/* Portals */}
                <div className="col-span-1 md:col-span-3">
                    <h3 className="font-bold mb-6 text-sm tracking-widest relative inline-block">PORTALS</h3>
                    <ul className="space-y-4 text-sm text-blue-200/90 font-light cursor-pointer">
                        <li className="flex items-center space-x-2 hover:text-white transition">
                            <svg className="w-4 h-4 opacity-70" fill="currentColor" viewBox="0 0 20 20"><path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"></path></svg>
                            <span>Student Portal</span>
                        </li>
                        <li className="flex items-center space-x-2 hover:text-white transition">
                            <svg className="w-4 h-4 opacity-70" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10.496 2.132a1 1 0 00-.992 0l-7 4A1 1 0 004 8v7a1 1 0 102 0V8l4-2.286L14 8v7a1 1 0 102 0V8a1 1 0 00-1.496-.868l-4-2.286zM4 10v5h1v-5H4zm2 0v5h1v-5H6zm2 0v5h1v-5H8zm2 0v5h1v-5h-1zm2 0v5h1v-5h-1zm2 0v5h1v-5h-1z" clipRule="evenodd"></path></svg>
                            <span>College Portal</span>
                        </li>
                        <li className="flex items-center space-x-2 hover:text-white transition">
                            <svg className="w-4 h-4 opacity-70" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M12 1.586l-4 4v12.828l4-4V1.586zM3.707 3.293A1 1 0 002 4v10a1 1 0 00.293.707L6 18.414V5.586L3.707 3.293zM17.707 5.293L14 1.586v12.828l2.293 2.293A1 1 0 0018 16V6a1 1 0 00-.293-.707z" clipRule="evenodd"></path></svg>
                            <span>Department Portal</span>
                        </li>
                        <li className="flex items-center space-x-2 hover:text-white transition">
                            <svg className="w-4 h-4 opacity-70" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM4.332 8.027a6.012 6.012 0 011.912-2.706C6.512 5.73 6.974 6 7.5 6A1.5 1.5 0 019 7.5V8a2 2 0 004 0 2 2 0 011.523-1.943A5.977 5.977 0 0116 10c0 .34-.028.675-.083 1H15a2 2 0 00-2 2v2.197A5.973 5.973 0 0110 16v-2a2 2 0 00-2-2 2 2 0 01-2-2 2 2 0 00-1.668-1.973H4.332z" clipRule="evenodd"></path></svg>
                            <span>ECI Voter Portal</span>
                        </li>
                        <li className="flex items-center space-x-2 hover:text-white transition">
                            <svg className="w-4 h-4 opacity-70" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd"></path></svg>
                            <span>TN Elections</span>
                        </li>
                    </ul>
                </div>

                {/* Contact */}
                <div className="col-span-1 md:col-span-3">
                    <h3 className="font-bold mb-6 text-sm tracking-widest relative inline-block">CONTACT</h3>
                    <ul className="space-y-4 text-sm text-blue-200/90 font-light">
                        <li className="flex items-start space-x-3">
                            <svg className="w-4 h-4 mt-0.5 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                            <span>info@sveepkanchi.in</span>
                        </li>
                        <li className="flex items-start space-x-3">
                            <svg className="w-4 h-4 mt-0.5 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                            <span>+91 9000000000</span>
                        </li>
                        <li className="flex items-start space-x-3">
                            <svg className="w-4 h-4 mt-1 opacity-70 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                            <span className="leading-relaxed">Collector Office, Kanchipuram District, Tamil Nadu — 631 501</span>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Footer Bottom Bar */}
            <div className="max-w-7xl mx-auto px-6 md:px-12 pt-6 border-t border-blue-900/50 flex flex-col sm:flex-row items-center justify-between text-xs text-blue-300/60 font-medium tracking-wide">
                <p>© 2026 SVEEP Portal — Kanchipuram District. All rights reserved.</p>
                {/* Small ECI visual */}
                <svg className="w-4 h-4 mt-4 sm:mt-0 text-white opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
            </div>
        </footer>
    );
};

export default Footer;
