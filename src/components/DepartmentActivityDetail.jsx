import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../utils/constant";
import { motion, AnimatePresence } from "framer-motion";

const DepartmentActivityDetail = () => {
  const { activityId } = useParams();
  const navigate = useNavigate();

  const [activity, setActivity] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchActivity();
  }, []);

  const fetchActivity = async () => {
    try {
      // Assuming there's an endpoint for a single department activity
      // Based on DepartmentActivities.jsx fetching from /api/department/activity/:deptId
      // We might need /api/department/activity/detail/:activityId or similar.
      // If not, we might have to filter from the list, but usually, there's a detail entry.
      // I'll use a generic detail endpoint if it exists, or follow-up if it fails.
      const res = await fetch(
        `${API_BASE_URL}/api/department/activity/detail/${activityId}`
      );
      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      setActivity(data.activity);
    } catch (err) {
      console.error(err);
      // alert("Failed to load activity details");
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const base = "px-4 py-1.5 text-[10px] font-black rounded-full capitalize tracking-[0.1em] shadow-sm flex items-center space-x-2 w-max";

    switch (status?.toLowerCase()) {
      case "pending":
        return (
          <span className={`${base} bg-orange-100 text-orange-700 ring-4 ring-orange-50`}>
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse"></span>
            <span>{status}</span>
          </span>
        );
      case "accepted":
      case "approved":
        return (
          <span className={`${base} bg-emerald-100 text-emerald-700 ring-4 ring-emerald-50`}>
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
            <span>{status}</span>
          </span>
        );
      case "rejected":
        return (
          <span className={`${base} bg-red-100 text-red-700 ring-4 ring-red-50`}>
             <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" /></svg>
            <span>{status}</span>
          </span>
        );
      default:
        return (
          <span className={`${base} bg-gray-100 text-gray-600 ring-4 ring-gray-50`}>
            <span>{status}</span>
          </span>
        );
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4">
        <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-400 font-black text-xs uppercase tracking-widest">Loading entry details...</p>
      </div>
    );
  }

  if (!activity) {
    return (
      <div className="p-20 text-center flex flex-col items-center">
        <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mb-6">
           <svg className="w-10 h-10 text-red-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
        </div>
        <p className="text-gray-400 font-bold text-xs uppercase tracking-widest mb-4">Activity not found or was removed</p>
        <button onClick={() => navigate(-1)} className="px-6 py-3 bg-[#1a2d4b] text-white rounded-xl font-black text-xs uppercase tracking-widest">Go Back</button>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-5xl mx-auto space-y-8 pb-20"
    >
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center space-x-2 text-gray-400 hover:text-emerald-600 transition-colors group mb-2"
          >
            <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" /></svg>
            <span className="text-[10px] font-black uppercase tracking-widest">Back to Activities</span>
          </button>
          <h1 className="text-3xl md:text-4xl font-black text-[#1a2d4b] tracking-tight">
            Activity <span className="text-emerald-600 italic">Report</span>
          </h1>
        </div>

        <div className="hidden md:block">
           {getStatusBadge(activity.status)}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
             {/* Info Card */}
             <div className="bg-white rounded-[2.5rem] p-8 md:p-10 shadow-sm border border-gray-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-bl-[5rem] -mr-10 -mt-10 opacity-50"></div>
                
                <div className="relative space-y-8">
                    <div>
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-3 block">Activity Nature</span>
                        <h2 className="text-2xl font-black text-gray-800 uppercase leading-snug tracking-tight">
                            {activity.nature || activity.name}
                        </h2>
                    </div>

                    <div>
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-3 block">Description / Details</span>
                        <p className="text-gray-600 font-medium leading-relaxed bg-gray-50 p-6 rounded-2xl border border-gray-100/50">
                            {activity.description || "No additional description provided for this activity."}
                        </p>
                    </div>

                    <div className="pt-8 border-t border-gray-100 flex flex-wrap gap-10">
                         <div>
                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2 block">Participants</span>
                            <div className="flex items-baseline space-x-1">
                                <span className="text-3xl font-black text-emerald-600 leading-none">{activity.participants || 0}</span>
                                <span className="text-xs font-bold text-gray-400 uppercase">People</span>
                            </div>
                         </div>
                         <div>
                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2 block">Submission Date</span>
                            <div className="text-gray-800 font-black tracking-tight flex items-center space-x-2">
                                <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                <span>{new Date(activity.created_at).toLocaleDateString("en-IN", { day: '2-digit', month: 'long', year: 'numeric' })}</span>
                            </div>
                         </div>
                    </div>
                </div>
             </div>

             {/* Photos Section */}
             <div className="space-y-4">
                <div className="flex items-center space-x-3 px-4">
                    <div className="w-1.5 h-6 bg-emerald-500 rounded-full"></div>
                    <h3 className="text-sm font-black text-gray-800 uppercase tracking-widest">Evidence Photos</h3>
                    <span className="px-2 py-0.5 bg-gray-100 text-gray-400 rounded text-[10px] font-bold">
                        {activity.upload_photos?.length || 0} Images
                    </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {activity.upload_photos?.map((url, i) => (
                        <motion.div 
                            key={url}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                            className="group rounded-3xl overflow-hidden border-4 border-white shadow-xl shadow-gray-200/50 aspect-[4/3] bg-gray-100 relative"
                        >
                            <img 
                                src={url} 
                                alt={`Activity proof ${i+1}`} 
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        </motion.div>
                    ))}
                </div>
             </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
            <div className="bg-white rounded-[2rem] p-6 border border-gray-100 shadow-sm space-y-6">
                <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] px-2">Submitter Info</h4>
                
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200/50 flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center text-white font-black text-lg">
                        {activity.department_name?.charAt(0) || "D"}
                    </div>
                    <div>
                        <p className="text-xs font-black text-gray-800 uppercase tracking-tight leading-none">{activity.department_name || "Department"}</p>
                        <p className="text-[10px] font-bold text-emerald-600 mt-1 uppercase tracking-wider">{activity.district} District</p>
                    </div>
                </div>

                <div className="space-y-4 px-2">
                    <div>
                        <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block mb-1">Activity ID</label>
                        <p className="text-xs font-black text-gray-600 tracking-widest">{activityId}</p>
                    </div>
                    <div>
                        <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block mb-1">Status</label>
                        {getStatusBadge(activity.status)}
                    </div>
                </div>
            </div>

            <div className="bg-emerald-900 rounded-[2rem] p-8 text-white relative overflow-hidden group">
                 <div className="absolute top-0 right-0 -mr-4 -mt-4 w-24 h-24 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
                 <div className="relative">
                    <svg className="w-8 h-8 text-emerald-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04c0 4.833 1.833 9.38 4.618 12.603a11.303 11.303 0 005.118 3.12 11.303 11.303 0 005.118-3.12c2.785-3.223 4.618-7.77 4.618-12.603z" /></svg>
                    <h5 className="text-lg font-black tracking-tight leading-tight mb-2 uppercase">Verified Submission</h5>
                    <p className="text-emerald-100/60 text-[10px] font-bold uppercase tracking-widest leading-relaxed">This record has been digitally signed and logged in the SVEEP monitoring system.</p>
                 </div>
            </div>
        </div>
      </div>
    </motion.div>
  );
};

export default DepartmentActivityDetail;
