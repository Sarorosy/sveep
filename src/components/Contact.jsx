import React, { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";

const Contact = () => {
    const [openFaq, setOpenFaq] = useState(null);

    const toggleFaq = (index) => {
        setOpenFaq(openFaq === index ? null : index);
    };

    const faqs = [
        {
            q: "How do I register as a student on the SVEEP Portal?",
            a: "You don't need to pre-register. Simply go to the Student Login page, enter your mobile number, verify via OTP, and fill in your details to start submitting activities."
        },
        {
            q: "My college is not listed in the dropdown. What should I do?",
            a: "If your college is not listed, please contact your college administration or the District SVEEP team to ensure your institution is registered on the portal."
        },
        {
            q: "How long does approval take for a submitted activity?",
            a: "Typically, the Nodal Officer at your college reviews activities within 2-3 working days, followed by district-level final approval."
        },
        {
            q: "Can I upload multiple photos for a single activity?",
            a: "Yes, you can upload multiple photos and even short video clips for each activity submission to provide comprehensive proof."
        },
        {
            q: "Will my photo be posted on social media without my consent?",
            a: "No, we only post activities to official social media channels if you have explicitly given consent during the submission process."
        },
        {
            q: "I forgot my college login password. How do I reset it?",
            a: "College admins can reset their passwords by contacting the District Collector's Office SVEEP technical support team."
        }
    ];

    return (
        <div className="font-sans min-h-screen bg-[#f8fbff] text-[#1e293b] flex flex-col">
            <Header />

            {/* --- Hero Section --- */}
            <div className="pt-24 pb-16 px-6 md:px-12 text-center max-w-5xl mx-auto w-full relative">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[300px] bg-gradient-to-r from-blue-50 to-orange-50 blur-[100px] -z-10 rounded-full opacity-60"></div>

                <span className="text-[#3b82f6] bg-[#e3edfe] text-[11px] uppercase tracking-widest font-bold py-1.5 px-4 rounded-full inline-block mb-6 border border-blue-100 shadow-sm transition hover:scale-105 hover:bg-white hover:text-[#ff7b1c]">
                    Get In Touch
                </span>
                <h1 className="text-4xl md:text-[3.5rem] font-bold text-[#1a3862] font-serif mb-6 leading-tight">
                    Contact <span className="text-[#ff7b1c]">Us</span>
                </h1>
                <p className="text-[#556984] text-lg max-w-2xl mx-auto leading-relaxed mb-10">
                    Have a question about SVEEP activities, portal access, or technical support? Reach out to the Kanchipuram District SVEEP Team.
                </p>

                <div className="flex justify-center items-center gap-2 mb-16">
                    <div className="w-10 h-1 bg-[#ff7b1c] rounded-full"></div>
                    <div className="w-3 h-1 bg-gray-300 rounded-full"></div>
                    <div className="w-10 h-1 bg-green-600 rounded-full"></div>
                </div>

                {/* Contact Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
                    {/* Address Card */}
                    <div className="group bg-white rounded-3xl p-8 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgba(30,58,138,0.08)] hover:-translate-y-2 transition-all duration-300 flex flex-col items-center">
                        <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6 group-hover:bg-[#1a3862] group-hover:text-white transition-all duration-300 transform group-hover:scale-110">
                            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                        </div>
                        <h3 className="text-xl font-bold text-[#142e52] mb-3 group-hover:text-[#ff7b1c] transition-colors">Office Address</h3>
                        <p className="text-gray-500 text-sm leading-relaxed">
                            Collector's Office, Kanchipuram District<br />
                            Tamil Nadu – 631 501<br />
                            India
                        </p>
                    </div>

                    {/* Phone Card */}
                    <div className="group bg-white rounded-3xl p-8 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgba(30,58,138,0.08)] hover:-translate-y-2 transition-all duration-300 flex flex-col items-center">
                        <div className="w-14 h-14 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center mb-6 group-hover:bg-[#ff7b1c] group-hover:text-white transition-all duration-300 transform group-hover:scale-110">
                            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                        </div>
                        <h3 className="text-xl font-bold text-[#142e52] mb-3 group-hover:text-[#ff7b1c] transition-colors">Phone / Helpline</h3>
                        <p className="text-gray-500 text-sm leading-relaxed mb-1">
                            SVEEP Helpdesk: <strong>044 – XXXX XXXX</strong>
                        </p>
                        <p className="text-xs text-gray-400 font-medium">Mon – Fri: 9:30 AM – 5:30 PM</p>
                        <p className="text-xs text-gray-400 font-medium">(Govt. Working Days)</p>
                    </div>

                    {/* Email Card */}
                    <div className="group bg-white rounded-3xl p-8 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgba(30,58,138,0.08)] hover:-translate-y-2 transition-all duration-300 flex flex-col items-center">
                        <div className="w-14 h-14 rounded-2xl bg-green-50 text-green-600 flex items-center justify-center mb-6 group-hover:bg-green-600 group-hover:text-white transition-all duration-300 transform group-hover:scale-110">
                            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                        </div>
                        <h3 className="text-xl font-bold text-[#142e52] mb-3 group-hover:text-[#ff7b1c] transition-colors">Email Support</h3>
                        <p className="text-gray-500 text-sm leading-relaxed mb-1 underline cursor-pointer hover:text-[#1a3862]">
                            info@sveeptvlr.in
                        </p>
                        <p className="text-gray-500 text-sm leading-relaxed underline cursor-pointer hover:text-[#1a3862]">
                            support@sveeptvlr.in
                        </p>
                        <p className="text-xs text-gray-400 font-medium mt-2 italic">Response within 2 working days</p>
                    </div>
                </div>
            </div>

            {/* --- District Office Info Section --- */}
            <div className="bg-white py-12 px-6 md:px-12 w-full border-t border-b border-gray-100 overflow-hidden">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-24 items-start">
                    {/* Left Office Card */}
                    <div className="flex-[1.2] w-full">
                        <h2 className="text-3xl md:text-[2.2rem] font-bold text-[#142e52] font-serif mb-8 flex items-center gap-3">
                            District SVEEP Office
                        </h2>

                        <div className="bg-[#12223a] text-white rounded-[2rem] p-8 md:p-10 shadow-2xl relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-500/10 to-transparent blur-3xl rounded-full -mr-20 -mt-20 pointer-events-none group-hover:scale-150 transition-transform duration-700"></div>

                            <div className="space-y-8 relative z-10">
                                <div className="flex items-start gap-4 pb-6 border-b border-white/5 group/line hover:border-[#ff7b1c]/30 transition-colors">
                                    <svg className="w-6 h-6 text-[#ff7b1c] group-hover/line:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                                    <p className="text-white/80 group-hover/line:text-white transition-colors">Collector's Office, Kanchipuram District, Tamil Nadu – 631 501</p>
                                </div>
                                <div className="flex items-start gap-4 pb-6 border-b border-white/5 group/line hover:border-[#ff7b1c]/30 transition-colors">
                                    <svg className="w-6 h-6 text-[#ff7b1c] group-hover/line:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                                    <div className="flex flex-col">
                                        <p className="text-white/80 group-hover/line:text-white transition-colors">044 – XXXX XXXX</p>
                                        <p className="text-white/40 text-xs mt-1 italic">Mon–Fri, 9:30 AM – 5:30 PM</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4 pb-6 border-b border-white/5 group/line hover:border-[#ff7b1c]/30 transition-colors">
                                    <svg className="w-6 h-6 text-[#ff7b1c] group-hover/line:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                                    <p className="text-white/80 group-hover/line:text-white transition-colors">info@sveeptvlr.in</p>
                                </div>
                                <div className="flex items-start gap-4 group/line">
                                    <svg className="w-6 h-6 text-[#ff7b1c] group-hover/line:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"></path></svg>
                                    <p className="text-white/80 group-hover/line:text-white transition-colors">www.sveeptvlr.in</p>
                                </div>
                            </div>

                            <div className="mt-12 pt-8 border-t border-white/10">
                                <p className="text-white/40 text-xs uppercase tracking-widest font-bold mb-4">Official Social Media</p>
                                <div className="flex gap-4">
                                    <button className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center hover:scale-110 transition-transform">
                                        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
                                    </button>
                                    <button className="w-10 h-10 rounded-full bg-black flex items-center justify-center hover:scale-110 transition-transform border border-white/10">
                                        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm1.161 17.52h1.833L7.045 4.126H5.078z" /></svg>
                                    </button>
                                    <button className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center hover:scale-110 transition-transform">
                                        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Quick Links Card */}
                    <div className="flex-1 w-full lg:sticky lg:top-24">
                        <div className="bg-white rounded-[2rem] p-8 border border-gray-100 shadow-[0_4px_30px_rgba(0,0,0,0.03)] flex flex-col group">
                            <h3 className="text-xl font-bold text-[#142e52] mb-1 group-hover:text-[#ff7b1c] transition-colors">Quick Portal Access</h3>
                            <div className="w-20 h-1 bg-[#ff7b1c] rounded-full mb-8"></div>

                            <ul className="space-y-3">
                                {[
                                    { title: "Student Login", icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"></path></svg>, active: true },
                                    { title: "College Login", icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg> },
                                    { title: "Public Gallery", icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg> },
                                    { title: "ECI Voter Portal", icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"></path></svg> },
                                    { title: "TN Elections Website", icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"></path></svg> }
                                ].map((link, i) => (
                                    <li key={i}>
                                        <button className={`w-full flex items-center gap-4 px-6 py-4 rounded-xl font-medium transition-all duration-300 ${link.active ? 'bg-blue-50/80 text-[#1a3862] shadow-sm' : 'text-gray-500 hover:bg-gray-50 hover:text-[#1a3862] hover:pl-8'}`}>
                                            <span className={`${link.active ? 'text-[#ff7b1c]' : 'text-blue-500'}`}>{link.icon}</span>
                                            {link.title}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* --- FAQ Section --- */}
            <div className="bg-[#f0f5fc] py-24 w-full">
                <div className="max-w-4xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <span className="text-[#3b82f6] bg-white text-[11px] uppercase tracking-widest font-bold py-1.5 px-4 rounded-full inline-block mb-4 border border-blue-100 shadow-sm transition hover:scale-105 hover:bg-[#ff7b1c] hover:text-white">
                            HELP
                        </span>
                        <h2 className="text-3xl md:text-[2.5rem] font-bold text-[#142e52] font-serif">
                            Frequently Asked Questions
                        </h2>
                    </div>

                    <div className="space-y-4">
                        {faqs.map((faq, idx) => (
                            <div key={idx} className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-[0_4px_15px_rgba(0,0,0,0.02)] transition-all duration-300 hover:shadow-[0_8px_25px_rgba(0,0,0,0.05)]">
                                <button
                                    onClick={() => toggleFaq(idx)}
                                    className="w-full flex items-center justify-between p-6 text-left group"
                                >
                                    <span className={`font-bold transition-colors duration-300 ${openFaq === idx ? 'text-[#ff7b1c]' : 'text-[#142e52] group-hover:text-[#ff7b1c]'}`}>
                                        {faq.q}
                                    </span>
                                    <svg className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${openFaq === idx ? 'rotate-180 text-[#ff7b1c]' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                                    </svg>
                                </button>
                                <div className={`transition-all duration-500 ease-in-out ${openFaq === idx ? 'max-h-[500px] opacity-100 border-t border-gray-100' : 'max-h-0 opacity-0'}`}>
                                    <div className="p-6 text-gray-500 text-[0.95rem] leading-relaxed bg-gray-50/50">
                                        {faq.a}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* --- Still Have Questions? Section --- */}
            <div className="py-24 w-full relative overflow-hidden bg-gradient-to-r from-blue-50 via-white to-orange-50 border-t border-gray-100">
                <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
                    {/* Ballot Box Icon Simulation */}
                    <div className="w-16 h-16 mx-auto bg-gradient-to-br from-gray-400 to-gray-500 rounded-xl shadow-[0_8px_15px_rgba(0,0,0,0.1)] flex items-center justify-center mb-6 transform hover:scale-110 hover:rotate-3 transition duration-500 relative">
                        <div className="absolute top-0 right-0 w-full h-2 rounded-t-xl bg-gray-600"></div>
                        <div className="w-8 h-4 bg-gray-300 rounded-sm -mt-2"></div>
                        <div className="absolute -top-3 text-green-500 bg-white rounded-full flex items-center justify-center w-6 h-6 shadow-sm border border-gray-100">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                        </div>
                    </div>

                    <h2 className="text-[2.5rem] md:text-[3rem] font-bold text-[#142e52] font-serif mb-4 leading-tight">
                        Still Have Questions?
                    </h2>
                    <p className="text-[#556984] text-lg mb-10 max-w-xl mx-auto">
                        Our team is happy to help. Write to us or visit the Collector's Office during working hours.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-5 justify-center">
                        <button className="bg-[#1b365d] hover:bg-[#ff7b1c] text-white px-8 py-3.5 rounded-full font-semibold flex items-center justify-center gap-3 shadow-lg transition-all duration-300 transform hover:scale-105">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                            Email Us Directly
                        </button>
                        <button className="bg-white border-2 border-[#1b365d] text-[#1b365d] hover:bg-[#1b365d] hover:text-white px-8 py-3.5 rounded-full font-semibold flex items-center justify-center gap-3 shadow-sm transition-all duration-300 transform hover:scale-105">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                            Learn About SVEEP
                        </button>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default Contact;
