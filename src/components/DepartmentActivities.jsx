import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { API_BASE_URL } from "../utils/constant";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const TABS = [
  { key: "all", label: "All" },
  { key: "pending", label: "Pending" },
  { key: "approved", label: "Approved" },
  { key: "rejected", label: "Rejected" }
];

const DepartmentActivities = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [activities, setActivities] = useState([]);
  const [activeTab, setActiveTab] = useState("all");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user?.id) return;
    fetchActivities();
  }, [user?.id]);

  const fetchActivities = async () => {
    try {
      setLoading(true);
      const res = await fetch(
        `${API_BASE_URL}/api/department/activity/${user?.id}`
      );
      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      setActivities(data.activities || []);
    } catch (err) {
      console.error(err);
      // alert("Failed to load activities");
    } finally {
      setLoading(false);
    }
  };

  const filteredActivities =
    activeTab === "all"
      ? activities
      : activities.filter(
          (a) => a.status?.toLowerCase() === activeTab
        );

  const counts = {
    all: activities.length,
    pending: activities.filter((a) => a.status === "pending").length,
    approved: activities.filter((a) => a.status === "accepted").length,
    rejected: activities.filter((a) => a.status === "rejected").length
  };

  const getStatusBadge = (status) => {
    const base = "px-3 py-1 text-[10px] font-black rounded-lg capitalize tracking-wider";

    switch (status?.toLowerCase()) {
      case "pending":
        return `${base} bg-orange-100 text-orange-700`;
      case "accepted":
      case "approved":
        return `${base} bg-emerald-100 text-emerald-700`;
      case "rejected":
        return `${base} bg-red-100 text-red-700`;
      default:
        return `${base} bg-gray-100 text-gray-600`;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-7xl mx-auto space-y-8 pb-20"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
           <h1 className="text-3xl font-black text-[#1a2d4b] tracking-tight uppercase">My Activities</h1>
           <p className="text-gray-500 font-medium text-sm mt-1">Track and manage your department's SVEEP submissions.</p>
        </div>
        <button 
           onClick={() => navigate("/department/upload-activity")}
           className="px-6 py-3 bg-emerald-600 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100 active:scale-95 flex items-center space-x-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" /></svg>
          <span>New Upload</span>
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
              activeTab === tab.key
                ? "bg-[#1a2d4b] text-white shadow-xl shadow-blue-900/10 scale-105"
                : "bg-white text-gray-400 border border-gray-100 hover:bg-gray-50 hover:text-gray-600"
            }`}
          >
            {tab.label}
            <span className={`ml-2 px-2 py-0.5 rounded-full text-[10px] ${activeTab === tab.key ? "bg-white/20" : "bg-gray-100"}`}>
              {counts[tab.key] || 0}
            </span>
          </button>
        ))}
      </div>

      <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="p-20 text-center">
             <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
             <p className="text-gray-400 font-bold text-xs uppercase tracking-widest">Fetching your work...</p>
          </div>
        ) : filteredActivities.length === 0 ? (
          <div className="p-20 text-center flex flex-col items-center">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6 border border-dashed border-gray-200">
               <svg className="w-10 h-10 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
            </div>
            <p className="text-gray-400 font-bold text-xs uppercase tracking-widest mb-1">No activities found</p>
            <p className="text-gray-300 text-[10px] font-medium uppercase tracking-[0.1em]">Try switching tabs or upload your first activity</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-gray-50/50 border-b border-gray-100">
                  <th className="px-8 py-5 text-left text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">#</th>
                  <th className="px-8 py-5 text-left text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Activity Details</th>
                  <th className="px-8 py-5 text-left text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Status</th>
                  <th className="px-8 py-5 text-left text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Date Created</th>
                  <th className="px-8 py-5 text-right text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredActivities.map((act, index) => (
                  <tr
                    key={act.id}
                    className="group border-b border-gray-50 last:border-0 hover:bg-blue-50/10 transition-all cursor-default"
                  >
                    <td className="px-8 py-6 text-gray-400 font-bold text-xs">{index + 1}</td>

                    <td className="px-8 py-6">
                      <div className="flex items-center space-x-4">
                         <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-sm">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                         </div>
                         <div className="flex flex-col min-w-0">
                            <span className="font-black text-gray-800 tracking-tight text-sm uppercase group-hover:text-emerald-600 transition-colors truncate max-w-[250px]">{act.nature}</span>
                            <span className="text-[10px] font-bold text-gray-400 mt-0.5 truncate max-w-[250px]">{act.description || "No description provided"}</span>
                         </div>
                      </div>
                    </td>

                    <td className="px-8 py-6">
                      <span className={getStatusBadge(act.status)}>
                        {act.status}
                      </span>
                    </td>

                    <td className="px-8 py-6 text-gray-500 font-bold text-xs">
                       {new Date(act.created_at).toLocaleDateString("en-IN", { day: '2-digit', month: 'short', year: 'numeric' })}
                    </td>

                    <td className="px-8 py-6 text-right">
                      <button 
                         onClick={() => navigate(`/department/activity/${act.id}`)}
                         className="px-4 py-2 bg-white border border-gray-200 text-gray-500 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-[#1a2d4b] hover:text-white hover:border-[#1a2d4b] transition-all group/btn"
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default DepartmentActivities;
