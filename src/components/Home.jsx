import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import vote1 from "../assets/vote1.jpeg";
import vote2 from "../assets/vote2.jpeg";
import Header from "./Header";
import Footer from "./Footer";

const NumberCounter = ({ end, duration = 2000 }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            setCount(Math.floor(progress * end));
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }, [end, duration]);

    return <>{count}</>;
};

const Home = () => {
    const images = [vote1, vote2];
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
        }, 2000);
        return () => clearInterval(interval);
    }, [images.length]);

    return (
        <div className="font-sans min-h-screen bg-[#f7fbff] text-[#1e293b] flex flex-col">
            <Header />

            {/* --- Hero Section --- */}
            <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-20 flex flex-col-reverse lg:flex-row items-center justify-between gap-12 w-full pt-20">

                {/* Left Typography/Content */}
                <div className="flex-1 space-y-8 z-10">
                    <div className="inline-flex items-center bg-[#152e50] text-white text-xs lg:text-sm px-4 py-1.5 rounded-full font-medium shadow-sm">
                        <span className="w-2 h-2 bg-white rounded-full mr-2 opacity-80"></span>
                        Election Commission of India — SVEEP 2026
                    </div>

                    <h1 className="text-[2.75rem] md:text-[4rem] leading-[1.1] font-serif font-bold text-[#1a3862]">
                        Empowering Youth <br />
                        <span className="text-[#f77516]">Strengthening <br />Democracy</span>
                    </h1>

                    <p className="text-[#556984] text-base md:text-lg max-w-lg leading-relaxed">
                        Participate in Kanchipuram district's SVEEP activities. Upload awareness programs, join quizzes, and earn recognition certificates from the Election Commission.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                        <Link to="/student-login" className="bg-[#1a3862] hover:bg-[#122849] text-white px-8 py-3.5 rounded-full font-semibold flex items-center justify-center gap-2 shadow-lg transition text-sm">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                            Student Participation
                        </Link>
                        <Link to="/college-login" className="bg-transparent border-[1.5px] border-[#1a3862] text-[#1a3862] hover:bg-black/5 px-8 py-3.5 rounded-full font-semibold flex items-center justify-center gap-2 transition text-sm">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                            College Portal
                        </Link>
                    </div>

                    <div className="flex gap-10 md:gap-16 pt-8 max-w-lg">
                        <div className="flex flex-col">
                            <span className="text-3xl md:text-4xl font-bold text-[#142e52] font-serif tracking-tight"><NumberCounter end={146} /></span>
                            <span className="text-xs font-bold text-gray-500 tracking-wider uppercase mt-1">Colleges Joined</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-3xl md:text-4xl font-bold text-[#142e52] font-serif tracking-tight"><NumberCounter end={136} /></span>
                            <span className="text-xs font-bold text-gray-500 tracking-wider uppercase mt-1">Students Participating</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-3xl md:text-4xl font-bold text-[#142e52] font-serif tracking-tight"><NumberCounter end={317} /></span>
                            <span className="text-xs font-bold text-gray-500 tracking-wider uppercase mt-1">Activities Uploaded</span>
                        </div>
                    </div>
                </div>

                {/* Right Hero Images Slider */}
                <div className="flex-1 w-full flex justify-center lg:justify-end relative">
                    <div className="w-[630px] h-[670px] overflow-hidden rounded-2xl drop-shadow-2xl relative">
                        <div
                            className="flex w-full h-full transition-transform duration-700 ease-in-out"
                            style={{ transform: `translateX(-${currentImageIndex * 100}%)` }}
                        >
                            {images.map((img, index) => (
                                <img
                                    key={index}
                                    src={img}
                                    alt={`SVEEP Action ${index + 1}`}
                                    className="min-w-full h-full object-cover"
                                />
                            ))}
                        </div>
                    </div>
                </div>

            </div>

            {/* --- Steps Section --- */}
            <div className="bg-white py-24 w-full">
                <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
                    <span className="text-[#3b82f6] bg-blue-50 text-[11px] uppercase tracking-widest font-bold py-1.5 px-3 rounded-full inline-block mb-4 border border-blue-100">
                        How it works
                    </span>
                    <h2 className="text-3xl md:text-[2.5rem] font-bold text-[#142e52] font-serif mb-16 shadow-none">
                        Participate in 4 Simple Steps
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
                        {/* Connecting Line (desktop only) */}
                        <div className="hidden md:block absolute top-[5.2rem] left-[15%] right-[15%] h-px bg-gray-200 z-0"></div>

                        {/* Step 1 */}
                        <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative z-10 flex flex-col items-center">
                            <div className="absolute -top-4 bg-[#1b365d] text-white w-8 h-8 flex items-center justify-center rounded-full text-sm font-bold shadow-md">01</div>
                            <div className="w-16 h-16 rounded-full bg-[#e3f0ff] flex items-center justify-center mt-4 mb-6 text-[#2563eb]">
                                <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 20 20"><path d="M8 9a3 3 0 100-6 3 3 0 000 6zM8 11a6 6 0 016 6H2a6 6 0 016-6zM16 7a1 1 0 10-2 0v1h-1a1 1 0 100 2h1v1a1 1 0 102 0v-1h1a1 1 0 100-2h-1V7z"></path></svg>
                            </div>
                            <h3 className="text-lg font-bold text-[#142e52] mb-3">Register & Login</h3>
                            <p className="text-sm text-gray-500 leading-relaxed max-w-[200px]">Login using your mobile number or email with OTP verification.</p>
                        </div>

                        {/* Step 2 */}
                        <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative z-10 flex flex-col items-center">
                            <div className="absolute -top-4 bg-[#1b365d] text-white w-8 h-8 flex items-center justify-center rounded-full text-sm font-bold shadow-md">02</div>
                            <div className="w-16 h-16 rounded-full bg-[#fdf2e9] flex items-center justify-center mt-4 mb-6 text-[#ea580c]">
                                <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M4 5a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V7a2 2 0 00-2-2h-1.586a1 1 0 01-.707-.293l-1.121-1.121A2 2 0 0011.172 3H8.828a2 2 0 00-1.414.586L6.293 4.707A1 1 0 015.586 5H4zm6 9a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd"></path></svg>
                            </div>
                            <h3 className="text-lg font-bold text-[#142e52] mb-3">Upload Activity</h3>
                            <p className="text-sm text-gray-500 leading-relaxed max-w-[200px]">Upload photos or videos of your SVEEP awareness activity.</p>
                        </div>

                        {/* Step 3 */}
                        <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative z-10 flex flex-col items-center">
                            <div className="absolute -top-4 bg-[#1b365d] text-white w-8 h-8 flex items-center justify-center rounded-full text-sm font-bold shadow-md">03</div>
                            <div className="w-16 h-16 rounded-full bg-[#e6fcf0] flex items-center justify-center mt-4 mb-6 text-[#16a34a]">
                                <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
                            </div>
                            <h3 className="text-lg font-bold text-[#142e52] mb-3">Get Verified</h3>
                            <p className="text-sm text-gray-500 leading-relaxed max-w-[200px]">Your college nodal officer reviews and approves your submission.</p>
                        </div>

                        {/* Step 4 */}
                        <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative z-10 flex flex-col items-center">
                            <div className="absolute -top-4 bg-[#1b365d] text-white w-8 h-8 flex items-center justify-center rounded-full text-sm font-bold shadow-md">04</div>
                            <div className="w-16 h-16 rounded-full bg-[#f4eaff] flex items-center justify-center mt-4 mb-6 text-[#9333ea]">
                                <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"></path></svg>
                            </div>
                            <h3 className="text-lg font-bold text-[#142e52] mb-3">Earn Certificate</h3>
                            <p className="text-sm text-gray-500 leading-relaxed max-w-[200px]">Participate in quizzes and download your participation certificate.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* --- SVEEP Activities Section --- */}
            <div className="bg-[#f2f6fb] py-24 w-full">
                <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
                    <span className="text-[#3b82f6] bg-[#e3edfe] text-[11px] uppercase tracking-widest font-bold py-1.5 px-3 rounded-full inline-block mb-4 border border-blue-100">
                        Participate In
                    </span>
                    <h2 className="text-3xl md:text-[2.5rem] font-bold text-[#142e52] font-serif mb-16 shadow-none">
                        SVEEP Activities
                    </h2>

                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                        {/* Activity Cards */}
                        {[
                            { title: "Voter Pledge", icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122"></path></svg> },
                            { title: "SVEEP Poster", icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg> },
                            { title: "Drawing Competition", icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg> },
                            { title: "Wall Painting", icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"></path></svg> },
                            { title: "Essay Writing", icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg> },
                            { title: "Street Play", icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg> },
                            { title: "Short Video", icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> },
                            { title: "Campus Rally", icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"></path></svg> },
                            { title: "Social Media Post", icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"></path></svg> },
                            { title: "Quiz Competition", icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> },
                            { title: "Human Chain", icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg> },
                            { title: "Selfie Campaign", icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path></svg> },
                        ].map((activity, idx) => (
                            <div key={idx} className="group bg-white hover:bg-[#1a3862] text-[#142e52] hover:text-white transition-all duration-300 ease-in-out border border-gray-100 hover:border-[#1a3862] rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgb(26,56,98,0.2)] p-6 flex flex-col items-center justify-center gap-4 cursor-pointer">
                                <div className="text-[#2563eb] group-hover:text-[#ff7b1c] transition-colors duration-300">
                                    {activity.icon}
                                </div>
                                <h3 className="text-[0.9rem] font-bold tracking-wide">{activity.title}</h3>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* --- Activities at a glance Section --- */}

            <div className="bg-[#1a3862] py-20 w-full relative -mb-1">
                <div className="max-w-7xl mx-auto px-6 md:px-12 text-center text-white">
                    <span className="text-white/80 bg-white/10 text-[11px] uppercase tracking-widest font-bold py-1.5 px-4 rounded-full inline-block mb-4">
                        Overview
                    </span>
                    <h2 className="text-3xl md:text-[2.5rem] font-bold font-serif mb-16">
                        Activities at a Glance
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        <div className="bg-[#244b82] rounded-xl p-8 border border-white/5 flex flex-col shadow-inner">
                            <span className="text-white/80 text-sm font-medium mb-2 tracking-wide">Department Activities</span>
                            <div className="text-4xl font-bold">280 <span className="text-base font-normal text-white/60">activities</span></div>
                        </div>
                        <div className="bg-[#244b82] rounded-xl p-8 border border-white/5 flex flex-col shadow-inner">
                            <span className="text-white/80 text-sm font-medium mb-2 tracking-wide">College Activities</span>
                            <div className="text-4xl font-bold">37 <span className="text-base font-normal text-white/60">activities</span></div>
                        </div>
                        <div className="bg-[#244b82] rounded-xl p-8 border border-white/5 flex flex-col shadow-inner">
                            <span className="text-white/80 text-sm font-medium mb-2 tracking-wide">Student Activities</span>
                            <div className="text-4xl font-bold">0 <span className="text-base font-normal text-white/60">activities</span></div>
                        </div>
                        <div className="bg-[#244b82] rounded-xl p-8 border border-white/5 flex flex-col shadow-inner">
                            <span className="text-white/80 text-sm font-medium mb-2 tracking-wide">Voter Pledges</span>
                            <div className="text-4xl font-bold">0 <span className="text-base font-normal text-white/60">pledges</span></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* --- Footer Top (Call to action) --- */}
            <div className="bg-[#fcf7ef] py-16 w-full mt-24">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <h2 className="text-[2.5rem] font-bold text-[#142e52] font-serif mb-3">
                        Ready to Make a Difference?
                    </h2>
                    <p className="text-[#556984] text-lg mb-8">
                        Join the movement. Upload your voter awareness activity today.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="bg-[#1a3862] hover:bg-[#122849] text-white px-10 py-3.5 rounded-full font-semibold flex items-center justify-center gap-2 shadow-lg transition">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                            Student — Join Now
                        </button>
                        <button className="bg-transparent border border-[#1a3862] text-[#1a3862] hover:bg-black/5 px-10 py-3.5 rounded-full font-semibold flex items-center justify-center gap-2 transition">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                            College — Login
                        </button>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default Home;
