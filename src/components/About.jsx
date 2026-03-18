import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import { Link } from "react-router-dom";

const About = () => {
    return (
        <div className="font-sans min-h-screen bg-[#f8fbff] text-[#1e293b] flex flex-col">
            <Header />

            {/* --- Hero / Top Section --- */}
            <div className="pt-24 pb-16 px-6 md:px-12 text-center max-w-5xl mx-auto w-full relative">
                {/* Background glow or gradient effect for premium look */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[300px] bg-gradient-to-r from-blue-50 to-orange-50 blur-[100px] -z-10 rounded-full opacity-60"></div>

                <span className="text-[#3b82f6] bg-[#e3edfe] text-[11px] uppercase tracking-widest font-bold py-1.5 px-4 rounded-full inline-block mb-6 border border-blue-100 shadow-sm transition hover:scale-105 hover:bg-blue-100">
                    About The Initiative
                </span>
                <h1 className="text-4xl md:text-[3.5rem] font-bold text-[#1a3862] font-serif mb-6 leading-tight">
                    About <span className="text-[#ff7b1c]">SVEEP Portal</span>
                </h1>
                <p className="text-[#556984] text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
                    Systematic Voters' Education and Electoral Participation — digitising voter awareness activities across colleges and students in Kanchipuram District.
                </p>

                {/* Decorative underline */}
                <div className="flex justify-center items-center gap-2 mb-16">
                    <div className="w-10 h-1 bg-[#ff7b1c] rounded-full"></div>
                    <div className="w-3 h-1 bg-gray-300 rounded-full"></div>
                    <div className="w-10 h-1 bg-green-600 rounded-full"></div>
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 pt-8 border-t border-gray-200/60 w-full">
                    <div className="flex flex-col items-center group">
                        <span className="text-4xl md:text-[2.75rem] font-bold text-[#142e52] font-serif tracking-tight mb-2 group-hover:text-[#ff7b1c] transition-colors duration-300">
                            230<span className="text-[#ff7b1c] text-3xl">+</span>
                        </span>
                        <span className="text-[11px] font-bold text-gray-400 tracking-widest uppercase mt-1 group-hover:text-gray-600 transition-colors">Registered Colleges</span>
                    </div>
                    <div className="flex flex-col items-center group">
                        <span className="text-4xl md:text-[2.75rem] font-bold text-[#142e52] font-serif tracking-tight mb-2 group-hover:text-[#ff7b1c] transition-colors duration-300">
                            12<span className="text-[#ff7b1c] text-3xl">+</span>
                        </span>
                        <span className="text-[11px] font-bold text-gray-400 tracking-widest uppercase mt-1 group-hover:text-gray-600 transition-colors">Activity Types</span>
                    </div>
                    <div className="flex flex-col items-center group">
                        <span className="text-4xl md:text-[2.75rem] font-bold text-[#142e52] font-serif tracking-tight mb-2 group-hover:text-[#ff7b1c] transition-colors duration-300">
                            3<span className="text-[#ff7b1c] text-3xl">-</span>Tier
                        </span>
                        <span className="text-[11px] font-bold text-gray-400 tracking-widest uppercase mt-1 group-hover:text-gray-600 transition-colors">Verification System</span>
                    </div>
                    <div className="flex flex-col items-center group">
                        <span className="text-4xl md:text-[2.75rem] font-bold text-[#142e52] font-serif tracking-tight mb-2 group-hover:text-[#ff7b1c] transition-colors duration-300">
                            100<span className="text-[#ff7b1c] text-3xl">%</span>
                        </span>
                        <span className="text-[11px] font-bold text-gray-400 tracking-widest uppercase mt-1 group-hover:text-gray-600 transition-colors">Digital Submissions</span>
                    </div>
                </div>
            </div>

            {/* --- Mission & Objectives Section --- */}
            <div className="bg-white py-20 px-6 md:px-12 w-full border-t border-b border-gray-100 relative overflow-hidden">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">

                    {/* Left Typography */}
                    <div className="flex-1 space-y-6">
                        <span className="text-[#3b82f6] bg-blue-50 text-[11px] uppercase tracking-widest font-bold py-1.5 px-4 rounded-full inline-block border border-blue-100 shadow-sm transition hover:scale-105">
                            Our Mission
                        </span>
                        <h2 className="text-3xl md:text-[2.5rem] font-bold text-[#142e52] font-serif leading-tight">
                            What is the SVEEP Portal?
                        </h2>
                        <div className="space-y-5 text-[#556984] text-base leading-relaxed">
                            <p>
                                The SVEEP Portal is an initiative by the <strong className="text-[#142e52]">District Collector's Office, Kanchipuram</strong> to systematically track, manage, and amplify voter awareness activities conducted by colleges and students. By digitising participation records, the platform ensures transparency, reach, and recognition for every effort.
                            </p>
                            <p>
                                This portal bridges the gap between grassroots awareness activities and official documentation — giving every pledge, rally, and campaign the visibility it deserves.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 pt-6">
                            <button className="bg-[#1a3862] hover:bg-[#122849] hover:scale-105 hover:shadow-xl hover:shadow-blue-900/20 text-white px-8 py-3.5 rounded-full font-semibold flex items-center justify-center gap-2 shadow-lg transition-all duration-300 text-sm">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"></path></svg>
                                Student Login
                            </button>
                            <button className="bg-transparent border-[1.5px] border-[#1a3862] text-[#1a3862] hover:bg-[#1a3862] hover:text-white hover:scale-105 px-8 py-3.5 rounded-full font-semibold flex items-center justify-center gap-2 transition-all duration-300 text-sm">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                                View Gallery
                            </button>
                        </div>
                    </div>

                    {/* Right Card */}
                    <div className="flex-1 w-full group">
                        <div className="bg-[#12223a] text-white rounded-3xl p-8 md:p-10 shadow-2xl relative overflow-hidden transition-all duration-500 hover:shadow-[#1a3862]/40 hover:-translate-y-2">
                            {/* Decorative background circle */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#ff7b1c]/20 to-transparent blur-3xl rounded-full -mr-20 -mt-20 pointer-events-none transition-transform duration-700 group-hover:scale-150"></div>

                            <h3 className="text-2xl font-bold font-serif mb-8 flex items-center gap-3 relative z-10 transition-colors duration-300 group-hover:text-[#ff8e3e]">
                                <svg className="w-7 h-7 text-[#ff7b1c]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                                Key Objectives
                            </h3>

                            <ul className="space-y-6 relative z-10">
                                {[
                                    "Encourage first-time voters among college students to register and actively participate in elections.",
                                    "Provide a structured digital platform for colleges to log and submit SVEEP activities with photographic proof.",
                                    "Enable the SVEEP Team to verify, approve, and amplify activities across official social media channels.",
                                    "Generate district-wide reports on participation, engagement, and outreach for administrative review.",
                                    "Prevent duplicate participation through OTP-based verification and anti-fraud protocols.",
                                    "Recognise and reward institutions with the highest participation through leaderboards and certificates."
                                ].map((obj, i) => (
                                    <li key={i} className="flex gap-4 text-[#cbd5e1] hover:text-white transition-colors duration-200">
                                        <div className="mt-1">
                                            <svg className="w-5 h-5 text-[#ff7b1c] bg-[#ff7b1c]/10 rounded-full" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                            </svg>
                                        </div>
                                        <p className="text-[0.95rem] leading-snug">{obj}</p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* --- Categories Grid Section --- */}
            <div className="bg-[#f0f5fc] py-24 w-full relative z-0">
                <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
                    <span className="text-[#3b82f6] bg-[#e3edfe] text-[11px] uppercase tracking-widest font-bold py-1.5 px-4 rounded-full inline-block mb-4 border border-blue-100 shadow-sm transition hover:scale-105 hover:bg-white hover:text-[#ff7b1c] hover:border-[#ff7b1c]">
                        What We Track
                    </span>
                    <h2 className="text-3xl md:text-[2.5rem] font-bold text-[#142e52] font-serif mb-4">
                        SVEEP Activity Categories
                    </h2>
                    <p className="text-[#556984] max-w-2xl mx-auto mb-16 text-lg">
                        Students and colleges can participate in a wide range of approved voter awareness activities.
                    </p>

                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-5">
                        {[
                            { title: "Voter Pledge", icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122"></path></svg> },
                            { title: "SVEEP Poster", icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg> },
                            { title: "Drawing Competition", icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg> },
                            { title: "Wall Painting", icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"></path></svg>, active: true },
                            { title: "Essay Writing", icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg> },
                            { title: "Street Play / Drama", icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg> },
                            { title: "Short Video", icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> },
                            { title: "Campus Rally", icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"></path></svg> },
                            { title: "Social Media Post", icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"></path></svg> },
                            { title: "Quiz Competition", icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> },
                            { title: "Human Chain", icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg> },
                            { title: "Selfie Campaign", icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path></svg> },
                        ].map((activity, idx) => (
                            <div
                                key={idx}
                                className={`group flex flex-col items-center justify-center gap-3 py-6 px-4 rounded-2xl shadow-sm transition-all duration-300 ease-in-out cursor-pointer hover:-translate-y-2 hover:shadow-[0_10px_40px_-10px_rgba(30,58,138,0.2)]
                                    ${activity.active ? 'bg-[#1b365d] text-white shadow-lg' : 'bg-white text-[#142e52] hover:bg-[#1a3862] hover:text-white border border-transparent'}
                                `}
                            >
                                <div className={`transition-colors duration-300 ${activity.active ? 'text-blue-300' : 'text-[#2563eb] group-hover:text-[#ff7b1c]'}`}>
                                    {activity.icon}
                                </div>
                                <h3 className="text-[0.85rem] font-bold tracking-wide text-center leading-snug">{activity.title}</h3>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* --- Process & Roles Section --- */}
            <div className="bg-white py-24 w-full relative">
                <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

                    {/* Left: How the Portal Works */}
                    <div>
                        <span className="text-[#3b82f6] bg-blue-50 text-[11px] uppercase tracking-widest font-bold py-1.5 px-4 rounded-full inline-block mb-6 border border-blue-100 shadow-sm transition hover:scale-105">
                            Process
                        </span>
                        <h2 className="text-3xl md:text-[2.2rem] font-bold text-[#142e52] font-serif mb-10">
                            How the Portal Works
                        </h2>

                        <div className="space-y-4">
                            {[
                                { num: "1", title: "Student / College Registers", desc: "Students log in via mobile OTP. Colleges use their unique College ID and password assigned by the district office." },
                                { num: "2", title: "Activity is Submitted", desc: "Participants fill in activity details, upload photos/videos, and optionally consent to social media sharing." },
                                { num: "3", title: "Nodal Officer Reviews", desc: "The college's Nodal Officer verifies the student submission before it moves to district-level approval." },
                                { num: "4", title: "District Admin Approves", desc: "The SVEEP team at the Collector's Office gives final approval and posts verified content to social media." },
                                { num: "5", title: "Published in Gallery", desc: "Approved activities appear in the public gallery and contribute to the district's overall participation statistics." }
                            ].map((step, idx) => (
                                <div key={idx} className="group bg-white rounded-2xl p-6 border border-gray-100 shadow-[0_4px_15px_rgb(0,0,0,0.03)] flex gap-6 hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:border-blue-100 transition-all duration-300 hover:scale-[1.01] hover:-translate-x-1 cursor-default">
                                    <div className="flex-shrink-0">
                                        <div className="w-10 h-10 rounded-full bg-[#1b365d] group-hover:bg-[#ff7b1c] text-white flex items-center justify-center font-bold shadow-md transition-colors duration-300">
                                            {step.num}
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-[#142e52] mb-1 group-hover:text-[#ff7b1c] transition-colors">{step.title}</h3>
                                        <p className="text-sm text-gray-500 leading-relaxed group-hover:text-gray-600 transition-colors uppercase-first">{step.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right: Who Uses This Portal? */}
                    <div>
                        <span className="text-[#3b82f6] bg-blue-50 text-[11px] uppercase tracking-widest font-bold py-1.5 px-4 rounded-full inline-block mb-6 border border-blue-100 shadow-sm transition hover:scale-105">
                            Roles
                        </span>
                        <h2 className="text-3xl md:text-[2.2rem] font-bold text-[#142e52] font-serif mb-10">
                            Who Uses This Portal?
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Role Cards */}
                            <div className="bg-white rounded-2xl p-7 border border-gray-100 shadow-[0_4px_15px_rgb(0,0,0,0.03)] flex flex-col hover:shadow-xl hover:-translate-y-2 hover:border-[#16a34a]/30 transition-all duration-300 group">
                                <span className="bg-[#e6fcf0] text-[#16a34a] text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded inline-flex w-max items-center gap-1.5 mb-5 group-hover:bg-[#16a34a] group-hover:text-white transition-colors">
                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"></path></svg>
                                    Student
                                </span>
                                <h3 className="text-lg font-bold text-[#142e52] mb-3 group-hover:text-[#16a34a] transition-colors">College Students</h3>
                                <p className="text-sm text-gray-500 leading-relaxed text-justify">Log in with mobile OTP, submit individual SVEEP activities like voter pledges, drawings, selfie campaigns, and social media posts with photo proof.</p>
                            </div>

                            <div className="bg-white rounded-2xl p-7 border border-gray-100 shadow-[0_4px_15px_rgb(0,0,0,0.03)] flex flex-col hover:shadow-xl hover:-translate-y-2 hover:border-[#4f46e5]/30 transition-all duration-300 group">
                                <span className="bg-[#eef2ff] text-[#4f46e5] text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded inline-flex w-max items-center gap-1.5 mb-5 group-hover:bg-[#4f46e5] group-hover:text-white transition-colors">
                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                                    College
                                </span>
                                <h3 className="text-lg font-bold text-[#142e52] mb-3 group-hover:text-[#4f46e5] transition-colors">Nodal Officers</h3>
                                <p className="text-sm text-gray-500 leading-relaxed text-justify">Upload institution-level SVEEP events like seminars, voter registration camps, and rallies. Review and verify student submissions from their college.</p>
                            </div>

                            <div className="bg-white rounded-2xl p-7 border border-gray-100 shadow-[0_4px_15px_rgb(0,0,0,0.03)] flex flex-col hover:shadow-xl hover:-translate-y-2 hover:border-[#ea580c]/30 transition-all duration-300 group">
                                <span className="bg-[#fff7ed] text-[#ea580c] text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded inline-flex w-max items-center gap-1.5 mb-5 group-hover:bg-[#ea580c] group-hover:text-white transition-colors">
                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                                    Admin
                                </span>
                                <h3 className="text-lg font-bold text-[#142e52] mb-3 group-hover:text-[#ea580c] transition-colors">SVEEP / Collector Team</h3>
                                <p className="text-sm text-gray-500 leading-relaxed text-justify">Full oversight — approve or reject submissions, post to social media, edit activity details, and generate district-wide participation reports.</p>
                            </div>

                            <div className="bg-white rounded-2xl p-7 border border-gray-100 shadow-[0_4px_15px_rgb(0,0,0,0.03)] flex flex-col hover:shadow-xl hover:-translate-y-2 hover:border-[#0891b2]/30 transition-all duration-300 group">
                                <span className="bg-[#ecfeff] text-[#0891b2] text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded inline-flex w-max items-center gap-1.5 mb-5 group-hover:bg-[#0891b2] group-hover:text-white transition-colors">
                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                                    Public
                                </span>
                                <h3 className="text-lg font-bold text-[#142e52] mb-3 group-hover:text-[#0891b2] transition-colors">General Public</h3>
                                <p className="text-sm text-gray-500 leading-relaxed text-justify">Browse the public gallery of approved SVEEP activities, view college participation stats, and stay inspired to be part of the democratic process.</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* --- CTA Section --- */}
            <div className="py-24 w-full relative overflow-hidden bg-gradient-to-r from-blue-50 via-white to-orange-50 border-t border-gray-100">
                <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
                    <div className="w-16 h-16 mx-auto bg-gradient-to-br from-gray-400 to-gray-500 rounded-xl shadow-[0_8px_15px_rgba(0,0,0,0.1)] flex items-center justify-center mb-6 transform hover:scale-110 hover:rotate-3 transition duration-500 relative">
                        <div className="absolute top-0 right-0 w-full h-2 rounded-t-xl bg-gray-600"></div>
                        <div className="w-8 h-4 bg-gray-300 rounded-sm -mt-2"></div>
                        <div className="absolute -top-3 text-green-500 bg-white rounded-full flex items-center justify-center w-6 h-6 shadow-sm border border-gray-100">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                        </div>
                    </div>

                    <h2 className="text-[2.5rem] md:text-[3rem] font-bold text-[#142e52] font-serif mb-4 leading-tight">
                        Ready to Make a Difference?
                    </h2>
                    <p className="text-[#556984] text-lg mb-10 max-w-xl mx-auto">
                        Join thousands of students and colleges across Kanchipuram District in spreading voter awareness. Every activity counts.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-5 justify-center">
                        <Link to="/student-login" className="bg-[#1b365d] hover:bg-[#ff7b1c] text-white px-8 py-3.5 rounded-full font-semibold flex items-center justify-center gap-3 shadow-lg transition-all duration-300 transform hover:scale-105">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"></path></svg>
                            Student — Participate Now
                        </Link>
                        <button className="bg-white border-2 border-[#1b365d] text-[#1b365d] hover:bg-[#1b365d] hover:text-white px-8 py-3.5 rounded-full font-semibold flex items-center justify-center gap-3 shadow-sm transition-all duration-300 transform hover:scale-105">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                            College — Upload Activity
                        </button>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default About;
