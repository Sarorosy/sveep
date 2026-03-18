import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../utils/constant";
import { activityCategories as categories } from "../data/activityCategories";

const UploadActivity = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [expandedCategory, setExpandedCategory] = useState("regular");
    const [formData, setFormData] = useState({
        nature: "",
        description: "",
        photos: [],
        allowSharing: false
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handlePhotoUpload = (e) => {
        const files = Array.from(e.target.files);
        if (formData.photos.length + files.length > 5) {
            alert("Maximum 5 photos allowed");
            return;
        }
        
        const validFiles = files.filter(file => {
            const isValidSize = file.size <= 5 * 1024 * 1024;
            const isValidType = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'].includes(file.type);
            return isValidSize && isValidType;
        });

        if (validFiles.length !== files.length) {
            alert("Some files were rejected. Only JPG/PNG/WEBP under 5MB are allowed.");
        }

        setFormData(prev => ({
            ...prev,
            photos: [...prev.photos, ...validFiles]
        }));
    };

    const removePhoto = (index) => {
        setFormData(prev => ({
            ...prev,
            photos: prev.photos.filter((_, i) => i !== index)
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.nature) {
            alert("Please select the nature of activity");
            return;
        }

        if (formData.photos.length === 0) {
            alert("Please upload at least one photo");
            return;
        }

        try {
            setIsSubmitting(true);
            const fd = new FormData();
            fd.append("student_id", user.id);
            fd.append("nature", formData.nature);
            fd.append("description", formData.description || "");
            fd.append("share_consent", formData.allowSharing ? 1 : 0);

            formData.photos.forEach((file) => {
                fd.append("upload_photos", file);
            });

            const res = await fetch(`${API_BASE_URL}/api/activity/create`, {
                method: "POST",
                body: fd
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.message || "Failed to submit activity");

            alert("Activity submitted successfully!");
            navigate("/student/dashboard");

        } catch (err) {
            console.error(err);
            alert(err.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="max-w-5xl mx-auto space-y-8"
        >
            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="space-y-2">
                    <div className="inline-flex items-center space-x-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold uppercase tracking-wider">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" /></svg>
                        <span>Student Activity Portal</span>
                    </div>
                    <h1 className="text-4xl font-black text-[#1a2d4b] tracking-tight">
                        Upload <span className="text-blue-600">SVEEP</span> Activity
                    </h1>
                    <p className="text-gray-500 font-medium">Contribute to voter awareness and earn recognition.</p>
                </div>
                
                {/* User Info Strip - More compact and professional */}
                <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm backdrop-blur-xl bg-white/80">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white font-bold text-lg shadow-blue-200 shadow-lg">
                        {user?.name?.charAt(0) || "S"}
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm font-bold text-gray-800 leading-none">{user?.name || "Student"}</span>
                        <span className="text-[10px] font-bold text-blue-500 uppercase mt-1 tracking-wider">{user?.college_id} • {user?.district}</span>
                    </div>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-20">
                {/* Left Side: Form Controls */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Category Selection */}
                    <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100">
                        <div className="flex items-center space-x-3 mb-6">
                            <div className="w-8 h-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                            </div>
                            <h2 className="text-xl font-bold text-gray-800 tracking-tight">Select Activity Nature <span className="text-red-500">*</span></h2>
                        </div>

                        <div className="space-y-3">
                            {categories.map((cat) => (
                                <div key={cat.id} className={`rounded-2xl border transition-all duration-300 overflow-hidden ${expandedCategory === cat.id ? "border-blue-200 bg-blue-50/20 shadow-sm" : "border-gray-100 bg-[#f8fafc] hover:bg-white"}`}>
                                    <button
                                        type="button"
                                        onClick={() => setExpandedCategory(expandedCategory === cat.id ? null : cat.id)}
                                        className="w-full flex items-center justify-between p-5"
                                    >
                                        <div className="flex items-center space-x-4">
                                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${expandedCategory === cat.id ? "bg-blue-600 text-white shadow-lg shadow-blue-200" : "bg-white text-gray-500 shadow-sm"}`}>
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={cat.icon}></path></svg>
                                            </div>
                                            <span className={`font-bold tracking-tight text-sm md:text-base ${expandedCategory === cat.id ? "text-blue-900" : "text-gray-700"}`}>{cat.title}</span>
                                        </div>
                                        <motion.div animate={{ rotate: expandedCategory === cat.id ? 180 : 0 }}>
                                            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7"></path></svg>
                                        </motion.div>
                                    </button>

                                    <AnimatePresence>
                                        {expandedCategory === cat.id && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="px-5 pb-5 pt-0"
                                            >
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                                                    {cat.options.map((option) => (
                                                        <label 
                                                            key={option}
                                                            className={`relative flex items-center p-3 rounded-xl border-2 cursor-pointer transition-all active:scale-[0.98] ${
                                                                formData.nature === option 
                                                                ? "border-blue-500 bg-white shadow-md shadow-blue-100" 
                                                                : "border-transparent bg-white/60 hover:bg-white hover:border-gray-200"
                                                            }`}
                                                        >
                                                            <input type="radio" name="nature" value={option} checked={formData.nature === option} onChange={(e) => setFormData(p => ({...p, nature: e.target.value}))} className="sr-only" />
                                                            <div className={`w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${formData.nature === option ? "border-blue-600" : "border-gray-300"}`}>
                                                                {formData.nature === option && <div className="w-2 h-2 rounded-full bg-blue-600"></div>}
                                                            </div>
                                                            <span className={`ml-3 text-xs md:text-[13px] font-bold leading-tight ${formData.nature === option ? "text-blue-900" : "text-gray-600"}`}>{option}</span>
                                                        </label>
                                                    ))}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Description */}
                    <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100">
                        <div className="flex items-center space-x-3 mb-6">
                            <div className="w-8 h-8 bg-purple-50 text-purple-600 rounded-lg flex items-center justify-center">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" /></svg>
                            </div>
                            <h2 className="text-xl font-bold text-gray-800 tracking-tight">Description <span className="text-gray-400 font-medium text-sm">(Optional)</span></h2>
                        </div>
                        <div className="relative">
                            <textarea
                                value={formData.description}
                                onChange={(e) => setFormData(p => ({ ...p, description: e.target.value.slice(0, 500) }))}
                                placeholder="Describe the impact and participation of your activity..."
                                className="w-full min-h-[160px] p-6 rounded-2xl bg-[#f8fafc] border-2 border-transparent focus:border-blue-100 focus:bg-white focus:ring-4 focus:ring-blue-50 transition-all outline-none text-sm font-medium resize-none text-gray-700"
                            />
                            <div className="absolute bottom-4 right-4 text-[10px] font-black uppercase tracking-widest text-gray-400 bg-white px-2 py-1 rounded-md border border-gray-100">
                                {formData.description.length}/500
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side: Uploads & Actions */}
                <div className="space-y-8">
                    {/* Media Upload */}
                    <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100">
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-orange-50 text-orange-600 rounded-lg flex items-center justify-center">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                </div>
                                <h2 className="text-xl font-bold text-gray-800 tracking-tight">Activity Photos <span className="text-red-500">*</span></h2>
                            </div>
                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest bg-gray-50 px-2 py-1 rounded-md">{formData.photos.length}/5</span>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <AnimatePresence>
                                {formData.photos.map((photo, index) => (
                                    <motion.div 
                                        initial={{ scale: 0.8, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        exit={{ scale: 0.8, opacity: 0 }}
                                        key={index}
                                        className="aspect-square relative rounded-2xl overflow-hidden shadow-sm ring-2 ring-gray-100 group"
                                    >
                                        <img src={URL.createObjectURL(photo)} alt="Preview" className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-500" />
                                        <button 
                                            type="button" 
                                            onClick={() => removePhoto(index)}
                                            className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-all hover:scale-110 shadow-lg active:scale-95"
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
                                        </button>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                            {formData.photos.length < 5 && (
                                <label className="aspect-square border-2 border-dashed border-blue-200 rounded-2xl bg-[#f8fafc] flex flex-col items-center justify-center cursor-pointer hover:bg-blue-50/50 hover:border-blue-400 transition-all group active:scale-[0.97]">
                                    <input type="file" multiple accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                                    <div className="w-10 h-10 border-2 border-blue-400 border-dashed rounded-full flex items-center justify-center text-blue-500 group-hover:scale-110 group-hover:bg-blue-50 transition-all">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" /></svg>
                                    </div>
                                    <span className="mt-3 text-[10px] font-black text-blue-600 uppercase tracking-[0.15em]">Add Photo</span>
                                </label>
                            )}
                        </div>
                        <p className="mt-4 text-[11px] text-gray-400 font-bold text-center leading-relaxed">
                            Support JPG, PNG, WEBP. Max 5MB per file.<br/>Up to 5 images allowed.
                        </p>
                    </div>

                    {/* Consent Strip */}
                    <div className="bg-green-50/50 border border-green-100 rounded-3xl p-6 shadow-sm">
                        <label className="flex gap-4 cursor-pointer group">
                            <div className="relative flex-shrink-0">
                                <input type="checkbox" checked={formData.allowSharing} onChange={(e) => setFormData(p => ({ ...p, allowSharing: e.target.checked }))} className="sr-only" />
                                <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${formData.allowSharing ? "bg-green-600 border-green-600" : "bg-white border-green-200 group-hover:border-green-400"}`}>
                                    {formData.allowSharing && <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>}
                                </div>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-sm font-black text-green-900 leading-none">Social Media Consent</span>
                                <p className="text-[11px] text-green-700/80 font-semibold mt-2 leading-relaxed">
                                    I allow ECI to feature my photos/videos on official SVEEP social channels.
                                </p>
                            </div>
                        </label>
                    </div>

                    {/* Submit Bar */}
                    <div className="space-y-3">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className={`w-full py-5 bg-[#1a2d4b] text-white rounded-2xl font-black uppercase tracking-[0.2em] text-sm flex items-center justify-center space-x-3 shadow-xl transition-all active:scale-[0.98] ${isSubmitting ? "opacity-70 pointer-events-none" : "hover:bg-blue-900 md:hover:-translate-y-1 shadow-blue-900/10 hover:shadow-blue-900/20"}`}
                        >
                            {isSubmitting ? (
                                <>
                                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                    <span>Processing...</span>
                                </>
                            ) : (
                                <>
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                                    <span>Submit Activity</span>
                                </>
                            )}
                        </button>
                        <button
                            type="button"
                            onClick={() => navigate("/student/dashboard")}
                            className="w-full py-4 bg-white border border-gray-100 text-gray-400 rounded-2xl font-bold uppercase tracking-widest text-xs hover:bg-gray-50 hover:text-gray-600 transition-all overflow-hidden relative shadow-sm"
                        >
                            Back to Dashboard
                        </button>
                    </div>
                </div>
            </form>
        </motion.div>
    );
};

export default UploadActivity;
