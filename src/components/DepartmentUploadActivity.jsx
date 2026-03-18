import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../utils/constant";


const DepartmentUploadActivity = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        photos: [],
        participants: 1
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

        if (!formData.name) {
            alert("Please enter the name of activity");
            return;
        }

        if (formData.photos.length === 0) {
            alert("Please upload at least one photo");
            return;
        }

        try {
            setIsSubmitting(true);
            const fd = new FormData();
            fd.append("department_id", user.id);
            fd.append("name", formData.name);
            fd.append("description", formData.description || "");
            fd.append("participants", formData.participants);

            formData.photos.forEach((file) => {
                fd.append("upload_photos", file);
            });

            const res = await fetch(`${API_BASE_URL}/api/department/activity/create`, {
                method: "POST",
                body: fd
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.message || "Failed to submit activity");

            alert("Department activity submitted successfully!");
            navigate("/department/dashboard");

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
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="space-y-2">
                    <div className="inline-flex items-center space-x-2 px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold uppercase tracking-wider">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" /></svg>
                        <span>Department Entry Portal</span>
                    </div>
                    <h1 className="text-4xl font-black text-[#1a2d4b] tracking-tight">
                        Upload <span className="text-emerald-600">Department</span> Activity
                    </h1>
                    <p className="text-gray-500 font-medium">Record department-level SVEEP awareness initiatives.</p>
                </div>
                
                <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm backdrop-blur-xl bg-white/80">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center text-white font-bold text-lg shadow-emerald-200 shadow-lg">
                        {user?.name?.charAt(0) || "D"}
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm font-bold text-gray-800 leading-none">{user?.name || "Dept Admin"}</span>
                        <span className="text-[10px] font-bold text-emerald-500 uppercase mt-1 tracking-wider">{user?.department_id} • {user?.district}</span>
                    </div>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-20">
                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100">
                        <div className="flex items-center space-x-3 mb-6">
                            <div className="w-8 h-8 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                            </div>
                            <h2 className="text-xl font-bold text-gray-800 tracking-tight">Activity Name <span className="text-red-500">*</span></h2>
                        </div>

                        <div className="space-y-3">
                            <input
                                type="text"
                                value={formData.name}
                                onChange={(e) => setFormData(p => ({ ...p, name: e.target.value }))}
                                placeholder="Enter activity name (e.g. Rally, Awareness Seminar...)"
                                className="w-full p-5 rounded-2xl bg-[#f8fafc] border-2 border-transparent focus:border-emerald-100 focus:bg-white focus:ring-4 focus:ring-emerald-50 transition-all outline-none text-base font-bold text-gray-800"
                            />
                        </div>
                    </div>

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
                                placeholder="Details about department participation..."
                                className="w-full min-h-[160px] p-6 rounded-2xl bg-[#f8fafc] border-2 border-transparent focus:border-emerald-100 focus:bg-white focus:ring-4 focus:ring-emerald-50 transition-all outline-none text-sm font-medium resize-none text-gray-700"
                            />
                            <div className="absolute bottom-4 right-4 text-[10px] font-black uppercase tracking-widest text-gray-400 bg-white px-2 py-1 rounded-md border border-gray-100">
                                {formData.description.length}/500
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-8">
                    <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100">
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-orange-50 text-orange-600 rounded-lg flex items-center justify-center">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                </div>
                                <h2 className="text-xl font-bold text-gray-800 tracking-tight">Report Photos <span className="text-red-500">*</span></h2>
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
                                <label className="aspect-square border-2 border-dashed border-emerald-200 rounded-2xl bg-[#f8fafc] flex flex-col items-center justify-center cursor-pointer hover:bg-emerald-50/50 hover:border-emerald-400 transition-all group active:scale-[0.97]">
                                    <input type="file" multiple accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                                    <div className="w-10 h-10 border-2 border-emerald-400 border-dashed rounded-full flex items-center justify-center text-emerald-500 group-hover:scale-110 group-hover:bg-emerald-50 transition-all">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" /></svg>
                                    </div>
                                    <span className="mt-3 text-[10px] font-black text-emerald-600 uppercase tracking-[0.15em]">Add Photo</span>
                                </label>
                            )}
                        </div>
                    </div>

                    <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100">
                        <div className="flex items-center space-x-3 mb-6">
                            <div className="w-8 h-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                            </div>
                            <h2 className="text-xl font-bold text-gray-800 tracking-tight">Total Participants <span className="text-red-500">*</span></h2>
                        </div>
                        <input
                            type="number"
                            value={formData.participants}
                            onChange={(e) => setFormData(p => ({ ...p, participants: parseInt(e.target.value) || 1 }))}
                            className="w-full p-6 rounded-2xl bg-[#f8fafc] border-2 border-transparent focus:border-emerald-100 focus:bg-white focus:ring-4 focus:ring-emerald-50 transition-all outline-none text-xl font-black text-gray-800"
                        />
                    </div>

                    <div className="space-y-3">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className={`w-full py-5 bg-[#1a2d4b] text-white rounded-2xl font-black uppercase tracking-[0.2em] text-sm flex items-center justify-center space-x-3 shadow-xl transition-all active:scale-[0.98] ${isSubmitting ? "opacity-70 pointer-events-none" : "hover:bg-emerald-900 md:hover:-translate-y-1 shadow-emerald-900/10 hover:shadow-emerald-900/20"}`}
                        >
                            {isSubmitting ? (
                                <>
                                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                    <span>Uploading...</span>
                                </>
                            ) : (
                                <>
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                                    <span>Upload Activity</span>
                                </>
                            )}
                        </button>
                        <button
                            type="button"
                            onClick={() => navigate("/department/dashboard")}
                            className="w-full py-4 bg-white border border-gray-100 text-gray-400 rounded-2xl font-bold uppercase tracking-widest text-xs hover:bg-gray-50 hover:text-gray-600 transition-all overflow-hidden relative shadow-sm"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            </form>
        </motion.div>
    );
};

export default DepartmentUploadActivity;
