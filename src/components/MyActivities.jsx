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

const MyActivities = () => {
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
        `${API_BASE_URL}/api/activity/student/${user?.id}`
      );
      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      setActivities(data.activities || []);
    } catch (err) {
      console.error(err);
      alert("Failed to load activities");
    } finally {
      setLoading(false);
    }
  };

  // filter logic
  const filteredActivities =
    activeTab === "all"
      ? activities
      : activities.filter(
          (a) => a.status?.toLowerCase() === activeTab
        );

  // counts
  const counts = {
    all: activities.length,
    pending: activities.filter((a) => a.status === "pending").length,
    approved: activities.filter((a) => a.status === "approved").length,
    rejected: activities.filter((a) => a.status === "rejected").length
  };

  const getStatusBadge = (status) => {
    const base =
      "px-3 py-1 text-xs font-bold rounded-full capitalize";

    switch (status) {
      case "Pending":
        return `${base} bg-yellow-100 text-yellow-700`;
      case "Approved":
        return `${base} bg-green-100 text-green-700`;
      case "Rejected":
        return `${base} bg-red-100 text-red-700`;
      default:
        return `${base} bg-gray-100 text-gray-600`;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-6xl mx-auto space-y-6"
    >
      {/* Tabs */}
      <div className="flex flex-wrap gap-3">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-5 py-2 rounded-xl text-sm font-bold transition-all ${
              activeTab === tab.key
                ? "bg-[#1a2d4b] text-white shadow"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {tab.label}{" "}
            <span className="ml-2 text-xs opacity-70">
              {counts[tab.key]}
            </span>
          </button>
        ))}
      </div>

      {/* Table Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="flex items-center justify-between p-5 border-b">
          <h2 className="font-bold text-lg text-gray-800">
            My Activities
          </h2>
          <span className="text-sm text-gray-500">
            Showing {filteredActivities.length} of {activities.length}
          </span>
        </div>

        {loading ? (
          <div className="p-10 text-center text-gray-400">
            Loading...
          </div>
        ) : filteredActivities.length === 0 ? (
          <div className="p-10 text-center text-gray-400">
            No activities found
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-5 py-3 text-left">#</th>
                  <th className="px-5 py-3 text-left">Category</th>
                  <th className="px-5 py-3 text-left">
                    Activity Type
                  </th>
                  <th className="px-5 py-3 text-left">
                    Description
                  </th>
                  <th className="px-5 py-3 text-left">Status</th>
                  <th className="px-5 py-3 text-left">
                    Submitted
                  </th>
                  <th className="px-5 py-3 text-left">Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredActivities.map((act, index) => (
                  <tr
                    key={act.id}
                    className="border-t hover:bg-gray-50 transition"
                  >
                    <td className="px-5 py-4">
                      {index + 1}
                    </td>

                    <td className="px-5 py-4">
                      <span className="px-3 py-1 bg-blue-50 text-blue-600 text-xs font-bold rounded-lg">
                        {act.category || "Regular SVEEP"}
                      </span>
                    </td>

                    <td className="px-5 py-4 font-semibold text-gray-800">
                      {act.nature}
                    </td>

                    <td className="px-5 py-4 text-gray-500 max-w-xs truncate">
                      {act.description || "-"}
                    </td>

                    <td className="px-5 py-4">
                      <span className={getStatusBadge(act.status)}>
                        {act.status}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-gray-500">
                      {new Date(act.created_at).toLocaleDateString()}
                    </td>

                    <td className="px-5 py-4">
                      <button 
                      onClick={() => navigate(`/student/activity/${act.id}`)}
                      className="px-3 py-1 border border-blue-200 text-blue-600 rounded-lg text-xs font-bold hover:bg-blue-50">
                        View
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

export default MyActivities;