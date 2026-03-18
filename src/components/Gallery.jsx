import React, { useState, useEffect } from "react";
import Header from "./Header";
import Footer from "./Footer";
import GalleryDepartmentActivities from "./GalleryDepartmentActivities";
import GalleryCollegeActivities from "./GalleryCollegeActivities";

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

const Gallery = () => {
    const [activeTab, setActiveTab] = useState("department");
    const [stats, setStats] = useState({
        total_students: 0,
        total_selfies: 0,
        total_activities: 0,
        total_colleges: 0
    });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await fetch("http://localhost:5000/api/common/stats");
                const data = await response.json();
                if (data.success) {
                    setStats(data.stats);
                }
            } catch (error) {
                console.error("Error fetching stats:", error);
            }
        };

        fetchStats();
    }, []);

    return (
        <div className="font-sans min-h-screen bg-[#f7fbff] text-[#1e293b] flex flex-col">
            <Header />

            {/* --- Gallery Hero Section --- */}
            <div className="relative w-full bg-[#1b2b4e] text-white py-16 md:py-24 flex flex-col justify-center items-center text-center overflow-hidden z-10">
                {/* Subtle Plus Pattern Background (Optional detail matching image) */}
                <div
                    className="absolute inset-0 opacity-[0.03] z-0 pointer-events-none"
                    style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }}
                ></div>

                <div className="relative z-10 max-w-4xl px-6 flex flex-col items-center">
                    <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-6 text-sm font-semibold tracking-widest text-[#f58420]">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M4 3a2 2 0 100 4h12a2 2 0 100-4H4z"></path><path fillRule="evenodd" d="M3 8h14v7a2 2 0 01-2 2H5a2 2 0 01-2-2V8zm5 3a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" clipRule="evenodd"></path></svg>
                        <span>SVEEP ACTIVITY GALLERY</span>
                    </div>

                    <h1 className="text-4xl md:text-6xl font-bold font-serif mb-6 leading-tight drop-shadow-md">
                        Voter Awareness <span className="text-[#f58420]">in Action</span>
                    </h1>

                    <p className="text-blue-100/80 text-lg max-w-2xl mb-12">
                        Explore activities conducted across Kanchipuram to strengthen voter awareness
                    </p>

                    {/* Stats Card */}
                    <div className="bg-[#1f3056]/80 backdrop-blur-sm border border-white/5 rounded-2xl p-6 md:px-12 md:py-8 flex gap-8 md:gap-16 shadow-2xl">
                        <div className="flex flex-col items-center">
                            <span className="text-3xl md:text-4xl font-bold"><NumberCounter end={stats.total_colleges} /></span>
                            <span className="text-[10px] md:text-xs text-blue-200/70 tracking-widest uppercase mt-1 font-semibold">Colleges</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <span className="text-3xl md:text-4xl font-bold"><NumberCounter end={stats.total_students} /></span>
                            <span className="text-[10px] md:text-xs text-blue-200/70 tracking-widest uppercase mt-1 font-semibold">Students</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <span className="text-3xl md:text-4xl font-bold"><NumberCounter end={stats.total_activities} /></span>
                            <span className="text-[10px] md:text-xs text-blue-200/70 tracking-widest uppercase mt-1 font-semibold">Activities</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <span className="text-3xl md:text-4xl font-bold"><NumberCounter end={stats.total_selfies} /></span>
                            <span className="text-[10px] md:text-xs text-blue-200/70 tracking-widest uppercase mt-1 font-semibold">Selfies</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* --- Tabs Section --- */}
            <div className="w-full bg-white border-b border-gray-200 shadow-sm relative z-20 overflow-x-auto whitespace-nowrap">
                <div className="max-w-7xl mx-auto px-6 flex justify-between text-sm font-semibold">
                    <button
                        onClick={() => setActiveTab('department')}
                        className={`py-4 px-4 sm:px-8 flex items-center space-x-2 border-b-[3px] transition ${activeTab === 'department' ? 'border-[#f58420] text-[#f58420]' : 'border-transparent text-gray-500 hover:text-gray-800'}`}
                    >
                        <svg className="w-5 h-5 mb-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                        <span>Department Activities</span>
                        {activeTab === 'department' && <span className="ml-2 bg-orange-100 text-orange-600 text-[10px] px-2 py-0.5 rounded-full border border-orange-200">{stats.total_activities}</span>}
                    </button>

                    <button
                        onClick={() => setActiveTab('college')}
                        className={`py-4 px-4 sm:px-8 flex items-center space-x-2 border-b-[3px] transition ${activeTab === 'college' ? 'border-[#f58420] text-[#f58420]' : 'border-transparent text-gray-500 hover:text-gray-800'}`}
                    >
                        <svg className="w-5 h-5 mb-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"></path></svg>
                        <span>College Activities</span>
                    </button>

                    {/* <button
                        onClick={() => setActiveTab('student')}
                        className={`py-4 px-4 sm:px-8 flex items-center space-x-2 border-b-[3px] transition ${activeTab === 'student' ? 'border-[#f58420] text-[#f58420]' : 'border-transparent text-gray-500 hover:text-gray-800'}`}
                    >
                        <svg className="w-5 h-5 mb-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                        <span>Student Activities</span>
                    </button> */}

                    <button
                        onClick={() => setActiveTab('selfie')}
                        className={`py-4 px-4 sm:px-8 flex items-center space-x-2 border-b-[3px] transition ${activeTab === 'selfie' ? 'border-[#f58420] text-[#f58420]' : 'border-transparent text-gray-500 hover:text-gray-800'}`}
                    >
                        <svg className="w-5 h-5 mb-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path></svg>
                        <span>Voter Selfies</span>
                    </button>
                </div>
            </div>

            {/* --- Content Area --- */}
            <div className="flex-1 w-full max-w-7xl mx-auto px-6 py-8">
                {/* Info Bar */}
                <div className="flex flex-col sm:flex-row justify-between items-center text-sm text-gray-500 mb-8 border-b border-gray-100 pb-4">
                    <span>
                        {activeTab === 'department' && <>Showing <strong className="text-gray-800">All</strong> Department Activities</>}
                        {activeTab === 'college' && <>Showing <strong className="text-gray-800">All</strong> College Activities</>}
                        {activeTab === 'student' && <>Showing <strong className="text-gray-800">All</strong> Student Activities</>}
                        {activeTab === 'selfie' && <>Showing <strong className="text-gray-800">All</strong> Voter Selfies</>}
                    </span>
                </div>

                {/* Main Content Rendering */}
                <div className="min-h-[400px]">
                    {activeTab === 'department' && <GalleryDepartmentActivities />}
                    {activeTab === 'college' && <GalleryCollegeActivities />}
                    {activeTab === 'student' && (
                        <div className="w-full text-center py-20 text-gray-400 border-2 border-dashed border-gray-200 rounded-2xl bg-white">
                            <svg className="w-12 h-12 mx-auto mb-4 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                            <span className="font-bold text-xs uppercase tracking-widest">Student Activities Coming Soon</span>
                        </div>
                    )}
                    {activeTab === 'selfie' && (
                        <div className="w-full text-center py-20 text-gray-400 border-2 border-dashed border-gray-200 rounded-2xl bg-white">
                            <svg className="w-12 h-12 mx-auto mb-4 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path></svg>
                            <span className="font-bold text-xs uppercase tracking-widest">Voter Selfies Coming Soon</span>
                        </div>
                    )}
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default Gallery;
