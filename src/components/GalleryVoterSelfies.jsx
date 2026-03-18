import React, { useState, useEffect } from "react";
import { API_BASE_URL } from "../utils/constant";
import { motion, AnimatePresence } from "framer-motion";

const GalleryVoterSelfies = () => {
    const [selfies, setSelfies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    useEffect(() => {
        const fetchSelfies = async () => {
            try {
                setLoading(true);
                const response = await fetch(`${API_BASE_URL}/api/common/citizen-selfies?page=${page}`);
                const data = await response.json();
                if (data.success) {
                    setSelfies(data.data);
                    setTotalPages(Math.ceil(data.total / data.limit) || 1);
                }
            } catch (error) {
                console.error("Error fetching voter selfies:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchSelfies();
    }, [page]);

    if (loading && selfies.length === 0) {
        return (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                    <div key={i} className="bg-white rounded-2xl h-80 animate-pulse shadow-sm border border-gray-100"></div>
                ))}
            </div>
        );
    }

    if (!loading && selfies.length === 0) {
        return (
            <div className="w-full text-center py-20 text-gray-400 border-2 border-dashed border-gray-200 rounded-2xl bg-white">
                <svg className="w-12 h-12 mx-auto mb-4 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path></svg>
                <span className="font-bold text-xs uppercase tracking-widest">No Voter Selfies Found</span>
            </div>
        );
    }

    return (
        <div className="space-y-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <AnimatePresence mode="popLayout">
                    {selfies && selfies.map((item, idx) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: idx * 0.05 }}
                            className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 flex flex-col"
                        >
                            <div className="relative aspect-square overflow-hidden bg-gray-100">
                                {item.selfie ? (
                                    <img
                                        src={item.selfie}
                                        alt={item.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-gray-300">
                                        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                                    </div>
                                )}
                                
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                                    <div className="text-white">
                                        <p className="font-bold text-sm truncate">{item.name}</p>
                                        <p className="text-[10px] text-white/80">{item.district}</p>
                                    </div>
                                </div>

                                <div className="absolute top-3 right-3">
                                    <div className="bg-white/90 backdrop-blur-md rounded-full p-1.5 shadow-sm">
                                        <svg className="w-3.5 h-3.5 text-purple-600" fill="currentColor" viewBox="0 0 20 20"><path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"></path></svg>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="p-4 flex flex-col">
                                <h3 className="text-sm font-bold text-gray-800 line-clamp-1 mb-1">
                                    {item.name}
                                </h3>
                                <div className="flex items-center justify-between">
                                    <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">{item.district}</span>
                                    <span className="text-[9px] font-medium text-gray-400">
                                        {new Date(item.selfie_uploaded_on).toLocaleDateString("en-IN", { day: '2-digit', month: 'short' })}
                                    </span>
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

export default GalleryVoterSelfies;
