import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import { API_BASE_URL } from "../utils/constant";

/* ── Reusable Modal Wrapper ── */
const ModalOverlay = ({ children, onClose }) => (
    <motion.div
        className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
    >
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
        <motion.div
            className="relative z-10 bg-white rounded-2xl shadow-2xl w-full max-w-md mx-auto overflow-hidden"
            initial={{ scale: 0.85, opacity: 0, y: 40 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.85, opacity: 0, y: 40 }}
            transition={{ type: "spring", damping: 22, stiffness: 260 }}
        >
            {children}
        </motion.div>
    </motion.div>
);

/* ── Pledge Modal ── */
const PledgeModal = ({ onClose, phone, onSuccess }) => {
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    const handleConfirm = async () => {
        setSubmitting(true);
        setError("");
        try {
            const res = await fetch(`${API_BASE_URL}/api/citizen/mark-pledge`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ phone }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.message || "Failed to mark pledge");
            onSuccess(data);
            onClose();
        } catch (err) {
            setError(err.message);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <ModalOverlay onClose={onClose}>
            <div className="p-6 sm:p-8">
                <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center"><span className="text-xl">📋</span></div>
                        <h2 className="text-lg font-bold text-[#1e293b]">Take Voter's Pledge</h2>
                    </div>
                    <button onClick={onClose} className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
                        <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>

                <div className="bg-blue-50/60 rounded-xl p-4 mb-5 border border-blue-100">
                    <p className="text-sm text-[#1e293b] leading-relaxed">
                        <strong>"I, a citizen of India, do solemnly pledge to uphold the democratic traditions of our country and the dignity of free, fair and peaceful elections. I shall vote in every election fearlessly and without being influenced by considerations of religion, race, caste, community, language or any inducement."</strong>
                    </p>
                </div>

                {error && <p className="text-sm text-red-500 bg-red-50 rounded-lg px-3 py-2 mb-4">{error}</p>}

                <div className="flex space-x-3">
                    <button onClick={onClose} className="flex-1 px-4 py-2.5 rounded-xl text-sm font-semibold border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors">Cancel</button>
                    <button onClick={handleConfirm} disabled={submitting} className="flex-1 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] hover:from-[#1d4ed8] hover:to-[#1e40af] shadow-md transition-all active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed">
                        {submitting ? "Submitting…" : "I Pledge"}
                    </button>
                </div>
            </div>
        </ModalOverlay>
    );
};

/* ── Selfie Modal ── */
const SelfieModal = ({ onClose, phone, onSuccess }) => {
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [dragOver, setDragOver] = useState(false);
    const inputRef = useRef(null);

    const handleFile = (f) => {
        if (!f) return;
        if (!f.type.startsWith("image/")) { setError("Please select an image file"); return; }
        if (f.size > 5 * 1024 * 1024) { setError("Image must be under 5 MB"); return; }
        setError("");
        setFile(f);
        setPreview(URL.createObjectURL(f));
    };

    const handleUpload = async () => {
        if (!file) return;
        setSubmitting(true);
        setError("");
        try {
            const fd = new FormData();
            fd.append("phone", phone);
            fd.append("selfie", file);
            const res = await fetch(`${API_BASE_URL}/api/citizen/upload-selfie`, { method: "POST", body: fd });
            const data = await res.json();
            if (!res.ok) throw new Error(data.message || "Upload failed");
            onSuccess(data);
            onClose();
        } catch (err) {
            setError(err.message);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <ModalOverlay onClose={onClose}>
            <div className="p-6 sm:p-8">
                <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center"><span className="text-xl">🤳</span></div>
                        <h2 className="text-lg font-bold text-[#1e293b]">Upload Selfie</h2>
                    </div>
                    <button onClick={onClose} className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
                        <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>

                {/* Drop / pick area */}
                {!preview ? (
                    <div
                        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                        onDragLeave={() => setDragOver(false)}
                        onDrop={(e) => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files[0]); }}
                        onClick={() => inputRef.current?.click()}
                        className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${dragOver ? "border-purple-400 bg-purple-50" : "border-gray-200 hover:border-purple-300 hover:bg-purple-50/40"}`}
                    >
                        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleFile(e.target.files[0])} />
                        <svg className="w-10 h-10 mx-auto text-gray-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                        <p className="text-sm text-gray-500 font-medium">Drag & drop or <span className="text-purple-600 underline">browse</span></p>
                        <p className="text-xs text-gray-400 mt-1">JPG, PNG — max 5 MB</p>
                    </div>
                ) : (
                    <div className="relative rounded-xl overflow-hidden mb-1">
                        <img src={preview} alt="Preview" className="w-full h-52 object-cover rounded-xl border border-gray-200" />
                        <button onClick={() => { setFile(null); setPreview(null); }} className="absolute top-2 right-2 bg-black/50 hover:bg-black/70 text-white w-7 h-7 rounded-full flex items-center justify-center text-xs transition-colors">✕</button>
                    </div>
                )}

                {error && <p className="text-sm text-red-500 bg-red-50 rounded-lg px-3 py-2 mt-3">{error}</p>}

                <div className="flex space-x-3 mt-5">
                    <button onClick={onClose} className="flex-1 px-4 py-2.5 rounded-xl text-sm font-semibold border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors">Cancel</button>
                    <button onClick={handleUpload} disabled={!file || submitting} className="flex-1 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#9333ea] to-[#7c3aed] hover:from-[#7c3aed] hover:to-[#6d28d9] shadow-md transition-all active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed">
                        {submitting ? "Uploading…" : "Upload Selfie"}
                    </button>
                </div>
            </div>
        </ModalOverlay>
    );
};

const CitizenDashboard = () => {
    const navigate = useNavigate();
    const { user, isAuthenticated, loading, logout, updateUser } = useAuth();
    const [totalPledges, setTotalPledges] = useState(0);
    const [activeTab, setActiveTab] = useState("home");
    const [showPledgeModal, setShowPledgeModal] = useState(false);
    const [showSelfieModal, setShowSelfieModal] = useState(false);

    // Redirect to login if not authenticated
    useEffect(() => {
        if (!loading && !isAuthenticated) {
            navigate("/public-login");
        }
    }, [loading, isAuthenticated, navigate]);

    // Simulate total pledges count (replace with API call)
    useEffect(() => {
        // Animate counter
        let start = 0;
        const end = 1835;
        const duration = 1500;
        const stepTime = Math.abs(Math.floor(duration / end));
        const timer = setInterval(() => {
            start += 17;
            if (start >= end) {
                start = end;
                clearInterval(timer);
            }
            setTotalPledges(start);
        }, stepTime);
        return () => clearInterval(timer);
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="flex flex-col items-center space-y-4">
                    <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
                    <p className="text-gray-500 text-sm">Loading dashboard...</p>
                </div>
            </div>
        );
    }

    if (!user) return null;

    const firstName = user.name?.split(" ")[0] || "Citizen";
    const isPledgeTaken = user.is_pledge_taken === 1;
    const isSelfieUploaded = !!user.selfie;

    const formatDate = (dateStr) => {
        if (!dateStr) return "";
        const d = new Date(dateStr);
        return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
    };

    const handleLogout = async () => {
        await logout();
        navigate("/public-login");
    };

    return (
        <div className="min-h-screen bg-[#f0f2f5] font-sans flex flex-col">
            {/* ─── Top Navigation Bar ─── */}
            <nav className="bg-gradient-to-r from-[#1a2d4b] to-[#243b5e] px-4 sm:px-8 py-3 flex items-center justify-between shadow-lg sticky top-0 z-50">
                <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                    </div>
                    <span className="text-white font-bold text-lg tracking-wide">SVEEP Citizen</span>
                </div>
                <div className="flex items-center space-x-3">
                    <span className="text-white/80 text-sm hidden sm:block">{firstName}</span>
                    <button
                        onClick={handleLogout}
                        className="bg-white/10 hover:bg-white/20 text-white/90 hover:text-white px-3 py-1.5 rounded-lg text-sm flex items-center space-x-1.5 transition-all duration-200 border border-white/10"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        <span className="hidden sm:inline">Logout</span>
                    </button>
                </div>
            </nav>

            {/* ─── Main Content ─── */}
            <main className="flex-grow max-w-4xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-24">
                {/* Page Title */}
                <h1 className="text-xl sm:text-2xl font-bold text-[#1e293b] mb-6">My Dashboard</h1>

                {/* ─── Welcome Card ─── */}
                <div className="bg-gradient-to-r from-[#1a2d4b] to-[#2d4a73] rounded-2xl p-5 sm:p-6 flex items-center space-x-4 mb-6 shadow-lg relative overflow-hidden">
                    {/* Decorative circles */}
                    <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/5 rounded-full"></div>
                    <div className="absolute -right-5 -bottom-10 w-24 h-24 bg-white/3 rounded-full"></div>

                    <div className="relative z-10 w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/10 border-2 border-white/20 flex items-center justify-center flex-shrink-0 overflow-hidden">
                        {user.selfie ? (
                            <img src={user.selfie} alt="Profile" className="w-full h-full object-cover rounded-full" />
                        ) : (
                            <svg className="w-8 h-8 text-white/70" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                            </svg>
                        )}
                    </div>
                    <div className="relative z-10">
                        <h2 className="text-white text-lg sm:text-xl font-bold">Welcome, {firstName}!</h2>
                        <div className="flex items-center space-x-2 mt-1">
                            <svg className="w-4 h-4 text-white/50" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                            </svg>
                            <span className="text-white/60 text-sm">{user.phone}</span>
                            <span className="text-white/30 text-sm">·</span>
                            <span className="text-white/60 text-sm">Age {user.age}</span>
                        </div>
                    </div>
                </div>

                {/* ─── Stats Row ─── */}
                <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-6">
                    {/* Total Pledges */}
                    <div className="bg-white rounded-2xl p-4 sm:p-5 text-center shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <p className="text-2xl sm:text-3xl font-bold text-[#1e293b]">{totalPledges.toLocaleString()}</p>
                        <p className="text-[10px] sm:text-xs text-gray-400 font-semibold tracking-wider uppercase mt-1">Total Pledges</p>
                    </div>

                    {/* My Pledge Status */}
                    <div className="bg-white rounded-2xl p-4 sm:p-5 text-center shadow-sm border-2 border-green-200 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-center mb-1">
                            {isPledgeTaken ? (
                                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-green-100 rounded-xl flex items-center justify-center">
                                    <svg className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                            ) : (
                                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                                    <span className="text-gray-400 text-lg">—</span>
                                </div>
                            )}
                        </div>
                        <p className="text-[10px] sm:text-xs text-gray-400 font-semibold tracking-wider uppercase mt-1">My Pledge</p>
                    </div>

                    {/* My Selfie Status */}
                    <div className="bg-white rounded-2xl p-4 sm:p-5 text-center shadow-sm border-2 border-green-200 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-center mb-1">
                            {isSelfieUploaded ? (
                                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-green-100 rounded-xl flex items-center justify-center">
                                    <svg className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                            ) : (
                                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                                    <span className="text-gray-400 text-lg">—</span>
                                </div>
                            )}
                        </div>
                        <p className="text-[10px] sm:text-xs text-gray-400 font-semibold tracking-wider uppercase mt-1">My Selfie</p>
                    </div>
                </div>

                {/* ─── Pledge & Selfie Cards ─── */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 mb-6">
                    {/* Voter's Pledge Card */}
                    <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border-2 border-dashed border-blue-200 hover:border-blue-300 transition-all hover:shadow-md group">
                        <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                            <span className="text-xl">📋</span>
                        </div>
                        <h3 className="font-bold text-[#1e293b] text-base sm:text-lg mb-1">Voter's Pledge</h3>
                        <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-4">
                            Take the voter's pledge and become part of the Voter Awareness Campaign.
                        </p>
                        {isPledgeTaken ? (
                            <div className="flex items-center space-x-2 bg-green-50 rounded-full px-4 py-2 w-fit">
                                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                <span className="text-green-600 font-semibold text-sm">
                                    Pledged on {formatDate(user.pledge_taken_on)}
                                </span>
                            </div>
                        ) : (
                            <button
                                onClick={() => setShowPledgeModal(true)}
                                className="bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] hover:from-[#1d4ed8] hover:to-[#1e40af] text-white px-6 py-2.5 rounded-xl text-sm font-semibold shadow-md shadow-blue-100 hover:shadow-lg transition-all active:scale-95 flex items-center space-x-2"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                                </svg>
                                <span>Take Pledge</span>
                            </button>
                        )}
                    </div>

                    {/* Voter Awareness Selfie Card */}
                    <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border-2 border-dashed border-purple-200 hover:border-purple-300 transition-all hover:shadow-md group">
                        <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                            <span className="text-xl">🤳</span>
                        </div>
                        <h3 className="font-bold text-[#1e293b] text-base sm:text-lg mb-1">Voter Awareness Selfie</h3>
                        <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-4">
                            Upload your selfie for the Voter Awareness Campaign.
                        </p>
                        {isSelfieUploaded ? (
                            <div className="flex items-center space-x-3">
                                <img src={user.selfie} alt="Selfie" className="w-10 h-10 rounded-lg object-cover border border-gray-200" />
                                <div className="flex items-center space-x-2 bg-green-50 rounded-full px-4 py-2">
                                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                    <span className="text-green-600 font-semibold text-sm">
                                        Uploaded on {formatDate(user.selfie_uploaded_on)}
                                    </span>
                                </div>
                            </div>
                        ) : (
                            <button
                                onClick={() => setShowSelfieModal(true)}
                                className="bg-gradient-to-r from-[#9333ea] to-[#7c3aed] hover:from-[#7c3aed] hover:to-[#6d28d9] text-white px-6 py-2.5 rounded-xl text-sm font-semibold shadow-md shadow-purple-100 hover:shadow-lg transition-all active:scale-95 flex items-center space-x-2"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                <span>Upload Selfie</span>
                            </button>
                        )}
                    </div>
                </div>

                {/* ─── Certificate Download Section ─── */}
                <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center space-x-3 mb-5">
                        <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center">
                            <span className="text-xl">🏅</span>
                        </div>
                        <div>
                            <h3 className="font-bold text-[#1e293b] text-base sm:text-lg">Certificate Download</h3>
                            <p className="text-gray-400 text-xs sm:text-sm">Download your participation certificate</p>
                        </div>
                    </div>

                    <div className="bg-[#f8fafc] rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-3 sm:space-y-0 border border-gray-100">
                        <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                <span className="text-base">🏆</span>
                            </div>
                            <div>
                                <p className="font-semibold text-[#1e293b] text-sm sm:text-base">Participation Certificate</p>
                                <p className="text-gray-400 text-xs">SVEEP Voter Awareness — {user.district} District</p>
                            </div>
                        </div>
                        <button
                            disabled={!isPledgeTaken}
                            className={`flex items-center space-x-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all active:scale-95 ${isPledgeTaken
                                ? "bg-gradient-to-r from-[#16a34a] to-[#15803d] hover:from-[#15803d] hover:to-[#166534] text-white shadow-md shadow-green-100 hover:shadow-lg"
                                : "bg-gray-100 text-gray-400 cursor-not-allowed"
                                }`}
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                            </svg>
                            <span>Download Certificate</span>
                        </button>
                    </div>
                    {!isPledgeTaken && (
                        <p className="text-xs text-amber-500 mt-3 flex items-center space-x-1">
                            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15v-2h2v2h-2zm0-4V7h2v6h-2z" />
                            </svg>
                            <span>Complete your pledge to download the certificate</span>
                        </p>
                    )}
                </div>
            </main>

            {/* ─── Bottom Navigation Bar ─── */}
            <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-[0_-4px_16px_rgba(0,0,0,0.06)] z-50">
                <div className="max-w-4xl mx-auto flex items-center justify-around py-2">
                    {[
                        {
                            id: "home",
                            label: "Home",
                            icon: (
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                                </svg>
                            ),
                        },
                        {
                            id: "pledge",
                            label: "Pledge",
                            completed: isPledgeTaken,
                            icon: (
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                                </svg>
                            ),
                        },
                        {
                            id: "selfie",
                            label: "Selfie",
                            completed: isSelfieUploaded,
                            icon: (
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            ),
                        },
                    ].map((tab) => {
                        const isCompleted = tab.completed;

                        return (
                            <button
                                key={tab.id}
                                disabled={isCompleted && tab.id !== "home"}
                                onClick={() => {
                                    setActiveTab(tab.id);

                                    if (tab.id === "pledge" && !isCompleted) {
                                        setShowPledgeModal(true);
                                    }

                                    if (tab.id === "selfie" && !isCompleted) {
                                        setShowSelfieModal(true);
                                    }
                                }}
                                className={`relative flex flex-col items-center space-y-1 px-4 py-1.5 rounded-xl transition-all duration-200
                ${isCompleted
                                        ? "text-green-600"
                                        : activeTab === tab.id
                                            ? "text-[#1a2d4b]"
                                            : "text-gray-400 hover:text-gray-600"
                                    }
                ${isCompleted ? "cursor-not-allowed opacity-70" : ""}
            `}
                            >
                                {/* ICON */}
                                <div className={`relative transition-all duration-200 ${activeTab === tab.id ? "scale-110" : ""}`}>
                                    {tab.icon}

                                    {/* ✅ Checkmark badge */}
                                    {isCompleted && tab.id !== "home" && (
                                        <div className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                                            <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                                            </svg>
                                        </div>
                                    )}
                                </div>

                                {/* LABEL */}
                                <span className={`text-[10px] font-semibold tracking-wide`}>
                                    {tab.label}
                                </span>

                                {/* ACTIVE DOT (only if not completed) */}
                                {activeTab === tab.id && !isCompleted && (
                                    <div className="w-1 h-1 bg-[#1a2d4b] rounded-full"></div>
                                )}
                            </button>
                        );
                    })}
                </div>
            </nav>
            <AnimatePresence>
                {showPledgeModal && (
                    <PledgeModal
                        phone={user.phone}
                        onClose={() => setShowPledgeModal(false)}
                        onSuccess={(data) => {
                            updateUser({
                                ...user,
                                is_pledge_taken: 1,
                                pledge_taken_on: new Date().toISOString(),
                            });
                        }}
                    />
                )}

                {showSelfieModal && (
                    <SelfieModal
                        phone={user.phone}
                        onClose={() => setShowSelfieModal(false)}
                        onSuccess={(data) => {
                            updateUser({
                                ...user,
                                selfie: data.selfieUrl,
                                selfie_uploaded_on: new Date().toISOString(),
                            });
                        }}
                    />
                )}
            </AnimatePresence>
        </div>
    );
};

export default CitizenDashboard;
