import React, { useState, useEffect } from "react";
import { API_BASE_URL } from "../utils/constant";
import { motion, AnimatePresence } from "framer-motion";

const GalleryDepartmentActivities = () => {
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    useEffect(() => {
        const fetchActivities = async () => {
            try {
                setLoading(true);
                const response = await fetch(`${API_BASE_URL}/api/common/department-activities?page=${page}`);
                const data = await response.json();
                if (data.success) {
                    const parsedActivities = data.data.map((item) => ({
                        ...item,
                        upload_photos: item.upload_photos
                            ? JSON.parse(item.upload_photos)
                            : []
                    }));

                    setActivities(parsedActivities);
                    setTotalPages(Math.ceil(data.total / data.limit) || 1);
                }
            } catch (error) {
                console.error("Error fetching department activities:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchActivities();
    }, [page]);

    if (loading && activities.length === 0) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="bg-white rounded-2xl h-80 animate-pulse shadow-sm border border-gray-100"></div>
                ))}
            </div>
        );
    }

    return (
        <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <AnimatePresence mode="popLayout">
                    {activities && activities.map((activity, idx) => (
                        <motion.div
                            key={activity.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 flex flex-col h-full"
                        >
                            <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                                {activity.upload_photos && activity.upload_photos.length > 0 ? (
                                    <img
                                        src={activity.upload_photos[0]}
                                        alt={activity.nature}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-gray-300">
                                        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                                    </div>
                                )}
                                <div className="absolute top-4 left-4">
                                    <span className="bg-white/90 backdrop-blur-md text-[#1e293b] text-[10px] font-bold px-3 py-1 rounded-full shadow-sm uppercase tracking-wider border border-white/20">
                                        {new Date(activity.created_at).toLocaleDateString("en-IN", { day: '2-digit', month: 'short' })}
                                    </span>
                                </div>
                            </div>

                            <div className="p-6 flex flex-col flex-1">
                                <div className="flex items-center space-x-2 mb-3">
                                    <div className="w-1.5 h-1.5 rounded-full bg-orange-500"></div>
                                    <span className="text-[10px] font-black text-orange-600 uppercase tracking-[0.2em]">{activity.department_name}</span>
                                </div>

                                <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-1 group-hover:text-[#f58420] transition-colors uppercase tracking-tight">
                                    {activity.nature}
                                </h3>

                                <p className="text-gray-500 text-sm line-clamp-2 mb-6 font-medium leading-relaxed">
                                    {activity.description || "No description provided for this awareness activity."}
                                </p>

                                <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between">
                                    <div className="flex items-center space-x-2 text-gray-400">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                                        <span className="text-xs font-bold">{activity.participants || 0} Participants</span>
                                    </div>
                                    <button className="text-[10px] font-black uppercase tracking-widest text-[#f58420] flex items-center space-x-1 group/btn">
                                        <span>View Detail</span>
                                        <svg className="w-3 h-3 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7"></path></svg>
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex justify-center items-center space-x-2 pt-8">
                    <button
                        onClick={() => setPage(p => Math.max(1, p - 1))}
                        disabled={page === 1}
                        className="p-2 rounded-xl border border-gray-200 text-gray-400 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                    </button>
                    {[...Array(totalPages)].map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setPage(i + 1)}
                            className={`w-10 h-10 rounded-xl text-xs font-black transition-all ${page === i + 1 ? "bg-[#f58420] text-white shadow-lg shadow-orange-200" : "bg-white border border-gray-200 text-gray-400 hover:bg-gray-50"}`}
                        >
                            {i + 1}
                        </button>
                    ))}
                    <button
                        onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                        disabled={page === totalPages}
                        className="p-2 rounded-xl border border-gray-200 text-gray-400 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                    </button>
                </div>
            )}
        </div>
    );
};

export default GalleryDepartmentActivities;
