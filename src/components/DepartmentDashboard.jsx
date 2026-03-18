import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../utils/constant";
import { useAuth } from "../context/AuthContext";

const DepartmentDashboard = () => {
    const { user } = useAuth();
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        if (!user?.id) return;

        const fetchActivities = async () => {
            try {
                setLoading(true);
                // Adjust API endpoint as needed for department
                const res = await fetch(`${API_BASE_URL}/api/department/activity/${user.id}`);
                const data = await res.json();
                if (!res.ok) throw new Error(data.message || "Failed to fetch activities");
                setActivities(data.activities || []);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchActivities();
    }, [user?.id]);

    const total = activities.length;
    const pending = activities.filter(a => a.status === "pending").length;
    const approved = activities.filter(a => a.status === "accepted").length;

    const stats = [
        { label: "Total Activities", value: total, icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z", color: "emerald" },
        { label: "Pending", value: pending, icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z", color: "orange" },
        { label: "Approved", value: approved, icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z", color: "emerald" },
        { label: "Impact Score", value: "85%", icon: "M13 10V3L4 14h7v7l9-11h-7z", color: "purple" }
    ];

    const quickActions = [
        { name: "Upload Activity", path: "/department/upload-activity", icon: "M12 4v16m8-8H4", color: "emerald", desc: "Share department-level SVEEP initiatives" },
        { name: "My Activities", path: "/department/activities", icon: "M4 6h16M4 10h16M4 14h16M4 18h16", color: "emerald", desc: "Manage and track all department activities" },
        { name: "Reports", path: "/department/reports", icon: "M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z", color: "purple", desc: "Download performance and impact reports" },
        { name: "Profile", path: "/department/profile", icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z", color: "blue", desc: "Manage department account settings" }
    ];

    const recentActivities = activities.slice(0, 4).map((item) => {
        let photos = item.upload_photos;
        if (typeof photos === "string") {
            try { photos = JSON.parse(photos); } catch { photos = []; }
        }
        return {
            id: item.id,
            title: item.nature,
            date: new Date(item.created_at).toLocaleDateString("en-IN", { day: 'numeric', month: 'short' }),
            status: item.status,
            photo: photos?.[0]
        };
    });

    return (
        <div className="max-w-7xl mx-auto space-y-10 pb-20">
            {/* Hero Welcome Section */}
            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative overflow-hidden rounded-[2.5rem] bg-[#1a2d4b] p-6 text-white shadow-2xl"
            >
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-emerald-500/10 to-transparent pointer-events-none"></div>
                <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-emerald-600/20 rounded-full blur-3xl"></div>
                
                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
                    <div className="space-y-4">
                        <div className="inline-flex items-center space-x-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-[10px] font-black uppercase tracking-[0.2em] border border-white/10">
                            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
                            <span>Department Dashboard</span>
                        </div>
                        <h1 className="text-4xl font-black tracking-tight leading-tight">
                            Welcome,<br/>
                            <span className="text-emerald-400">{user?.name || "Department Admin"}</span>
                        </h1>
                        <p className="text-emerald-100/70 max-w-md font-medium text-sm md:text-base">
                            Oversee and manage electoral participation activities for your department. Ensure maximum outreach and impact.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        {stats.slice(0, 2).map((stat, i) => (
                            <div key={i} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 min-w-[140px] text-center">
                                <span className="block text-3xl font-black mb-1">{stat.value}</span>
                                <span className="text-[10px] font-bold text-emerald-200/50 uppercase tracking-widest">{stat.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Left: Quick Actions & Stats */}
                <div className="lg:col-span-8 space-y-8">
                    
                    {/* Stats Row */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {stats.map((stat, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 * idx }}
                                className="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm hover:shadow-xl transition-all group"
                            >
                                <div className={`w-10 h-10 rounded-xl mb-4 flex items-center justify-center transition-transform group-hover:scale-110 ${
                                    stat.color === 'emerald' ? 'bg-emerald-50 text-emerald-600' :
                                    stat.color === 'orange' ? 'bg-orange-50 text-orange-600' :
                                    stat.color === 'blue' ? 'bg-blue-50 text-blue-600' : 'bg-purple-50 text-purple-600'
                                }`}>
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={stat.icon} /></svg>
                                </div>
                                <span className="block text-2xl font-black text-gray-800 tracking-tight">{stat.value}</span>
                                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{stat.label}</span>
                            </motion.div>
                        ))}
                    </div>

                    {/* Actions Grid */}
                    <div className="space-y-4">
                        <div className="flex items-center justify-between px-2">
                            <h2 className="text-lg font-black text-gray-800 tracking-tight uppercase">Quick Actions</h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {quickActions.map((action, idx) => (
                                <Link 
                                    key={idx} 
                                    to={action.path}
                                    className="group relative bg-white rounded-[2rem] p-6 border border-gray-100 shadow-sm hover:shadow-2xl hover:border-emerald-100 transition-all duration-300 flex items-start space-x-5"
                                >
                                    <div className={`w-14 h-14 rounded-2xl flex-shrink-0 flex items-center justify-center shadow-lg transition-all  ${
                                        action.color === 'emerald' ? 'bg-emerald-600 text-white shadow-emerald-100' :
                                        action.color === 'orange' ? 'bg-orange-500 text-white shadow-orange-100' :
                                        action.color === 'purple' ? 'bg-purple-600 text-white shadow-purple-100' : 'bg-blue-600 text-white shadow-blue-100'
                                    }`}>
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d={action.icon} /></svg>
                                    </div>
                                    <div className="flex-1 space-y-1">
                                        <h3 className="font-bold text-gray-800 tracking-tight text-lg group-hover:text-emerald-600 transition-colors uppercase">{action.name}</h3>
                                        <p className="text-gray-400 text-xs font-medium leading-relaxed">{action.desc}</p>
                                    </div>
                                    <div className="w-8 h-8 rounded-full border border-gray-100 flex items-center justify-center text-gray-300 group-hover:bg-emerald-50 group-hover:text-emerald-600 transition-all">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" /></svg>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right: Recent Activity */}
                <div className="lg:col-span-4 space-y-6">
                    <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm h-full flex flex-col">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-lg font-black text-gray-800 tracking-tight uppercase">Recent Activities</h2>
                            <Link to="/department/activities" className="text-[10px] font-black text-emerald-600 hover:text-emerald-800 uppercase tracking-[0.15em] py-1 px-3 bg-emerald-50 rounded-full transition-colors">View All</Link>
                        </div>

                        <div className="flex-1 space-y-5">
                            {loading ? (
                                <div className="space-y-4">
                                    {[1, 2, 3].map(i => <div key={i} className="h-20 bg-gray-50 rounded-2xl animate-pulse"></div>)}
                                </div>
                            ) : recentActivities.length > 0 ? (
                                recentActivities.map((item) => (
                                    <motion.div 
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        key={item.id} 
                                        onClick={() => navigate(`/department/activity/${item.id}`)}
                                        className="group flex items-center space-x-4 p-2 rounded-2xl hover:bg-gray-50 transition-all cursor-pointer"
                                    >
                                        <div className="w-14 h-14 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0 shadow-sm border border-gray-200">
                                            {item.photo ? (
                                                <img src={item.photo} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-gray-300 bg-gray-50">
                                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                                </div>
                                            )}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h4 className="font-bold text-gray-800 truncate text-sm leading-tight group-hover:text-emerald-600 transition-colors uppercase">{item.title}</h4>
                                            <div className="flex items-center mt-1 space-x-3">
                                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{item.date}</span>
                                                <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded-md tracking-tighter ${
                                                    item.status === 'accepted' ? 'bg-green-100 text-green-600' :
                                                    item.status === 'pending' ? 'bg-orange-100 text-orange-600' : 'bg-red-100 text-red-600'
                                                }`}>
                                                    {item.status}
                                                </span>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))
                            ) : (
                                <div className="text-center py-20">
                                    <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-dashed border-gray-200">
                                        <svg className="w-8 h-8 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                                    </div>
                                    <p className="text-gray-400 font-bold text-xs uppercase tracking-widest">No activities recorded</p>
                                </div>
                            )}
                        </div>
                        
                        <div className="mt-8 pt-6 border-t border-gray-50">
                            <div className="bg-gradient-to-br from-emerald-600 to-emerald-800 rounded-2xl p-6 text-white text-center shadow-lg shadow-emerald-100">
                                <h5 className="font-black text-[10px] uppercase tracking-[0.2em] mb-2 text-emerald-200">SVEEP Initiative</h5>
                                <p className="text-xs font-semibold leading-relaxed italic opacity-90">
                                    "Systematic Voters' Education and Electoral Participation program is the flagship program of the Election Commission of India."
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DepartmentDashboard;
