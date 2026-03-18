import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { API_BASE_URL } from "../utils/constant";

const CollegeActivities = () => {
    const { user } = useAuth();
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);

    const [selectedActivity, setSelectedActivity] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [detailLoading, setDetailLoading] = useState(false);

    const fetchActivityDetail = async (id) => {
        try {
            setDetailLoading(true);
            setModalOpen(true);

            const res = await fetch(`${API_BASE_URL}/api/activity/${id}`);
            const data = await res.json();

            if (!res.ok) throw new Error(data.message);

            setSelectedActivity(data.activity);
        } catch (err) {
            console.error(err);
            alert("Failed to load activity details");
            setModalOpen(false);
        } finally {
            setDetailLoading(false);
        }
    };

    useEffect(() => {
        const fetchActivities = async () => {
            try {
                const response = await fetch(`http://localhost:5000/api/college/activities/${user?.college_id}`);
                const data = await response.json();
                if (data.success) {
                    setActivities(data.activities);
                }
            } catch (err) {
                console.error("Failed to fetch activities:", err);
            } finally {
                setLoading(false);
            }
        };

        if (user?.college_id) fetchActivities();
    }, [user]);

    const updateStatus = async (id, status) => {
        try {
            const res = await fetch(`${API_BASE_URL}/api/activity/status/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ status })
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.message);

            // update UI instantly
            setActivities(prev =>
                prev.map(a =>
                    a.id === id ? { ...a, status } : a
                )
            );

        } catch (err) {
            console.error(err);
            alert("Failed to update status");
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">Campus Activities</h2>
                    <p className="text-sm text-gray-500 font-medium">View and manage SVEEP activities uploaded by students.</p>
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50/50 border-b border-gray-100">
                                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest">Date</th>
                                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest">Activity Type</th>
                                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest">Student</th>
                                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest">Status</th>
                                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {loading ? (
                                [1, 2, 3].map(i => (
                                    <tr key={i} className="animate-pulse">
                                        <td colSpan="5" className="px-6 py-4 h-12 bg-gray-50/20"></td>
                                    </tr>
                                ))
                            ) : activities.length > 0 ? (
                                activities.map((activity) => (
                                    <tr key={activity.id} className="hover:bg-gray-50/50 transition-all group">
                                        <td className="px-6 py-4">
                                            <span className="text-sm font-semibold text-gray-600">{new Date(activity.created_at).toLocaleDateString()}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col">
                                                <span className="text-sm font-bold text-gray-800 tracking-tight">{activity.activity_type}</span>
                                                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">{activity.location || "On-Campus"}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="text-sm text-gray-600 font-medium">{activity.student_name}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${activity.status === "accepted" ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"
                                                }`}>
                                                {activity.status || "Pending Review"}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button
                                                onClick={() => fetchActivityDetail(activity.id)}
                                                className="text-gray-400 hover:text-orange-600 transition-colors p-1 bg-white border border-gray-100 rounded-lg">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                                            </button>
                                            {activity.status?.toLowerCase() === "pending" && (
                                                <>
                                                    <button
                                                        onClick={() => updateStatus(activity.id, "accepted")}
                                                        className="px-2 py-1 text-xs font-bold bg-green-100 text-green-700 rounded-lg hover:bg-green-200">
                                                        Accept
                                                    </button>

                                                    <button
                                                        onClick={() => updateStatus(activity.id, "rejected")}
                                                        className="px-2 py-1 text-xs font-bold bg-red-100 text-red-700 rounded-lg hover:bg-red-200">
                                                        Reject
                                                    </button>
                                                </>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" className="px-6 py-12 text-center">
                                        <div className="flex flex-col items-center">
                                            <svg className="w-12 h-12 text-gray-200 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M4 6h16M4 10h16M4 14h16M4 18h16"></path></svg>
                                            <p className="text-gray-400 font-medium italic text-sm">No activities submitted by students of this college yet.</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
            {modalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">

                    <div className="bg-white w-full max-w-3xl rounded-2xl shadow-xl overflow-hidden animate-fadeIn">

                        {/* HEADER */}
                        <div className="flex justify-between items-center p-5 border-b">
                            <h3 className="text-lg font-bold text-gray-800">
                                Activity Details
                            </h3>
                            <button
                                onClick={() => setModalOpen(false)}
                                className="text-gray-400 hover:text-red-500"
                            >
                                ✕
                            </button>
                        </div>

                        {/* BODY */}
                        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">

                            {detailLoading ? (
                                <div className="text-center text-gray-400">Loading...</div>
                            ) : selectedActivity && (
                                <>
                                    {/* TYPE */}
                                    <div>
                                        <p className="text-xs text-gray-400 uppercase font-bold">Activity</p>
                                        <p className="font-semibold text-gray-800">
                                            {selectedActivity.nature}
                                        </p>
                                    </div>

                                    {/* DESCRIPTION */}
                                    <div>
                                        <p className="text-xs text-gray-400 uppercase font-bold">Description</p>
                                        <p className="text-gray-600">
                                            {selectedActivity.description || "-"}
                                        </p>
                                    </div>

                                    {/* STATUS */}
                                    <div>
                                        <span className={`px-3 py-1 text-xs font-bold rounded-full ${selectedActivity.status === "accepted"
                                            ? "bg-green-100 text-green-700"
                                            : selectedActivity.status === "rejected"
                                                ? "bg-red-100 text-red-700"
                                                : "bg-yellow-100 text-yellow-700"
                                            }`}>
                                            {selectedActivity.status}
                                        </span>
                                    </div>

                                    {/* PHOTOS */}
                                    <div>
                                        <p className="text-xs text-gray-400 uppercase font-bold mb-2">
                                            Photos
                                        </p>

                                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                            {selectedActivity.upload_photos?.map((img, i) => (
                                                <img
                                                    key={i}
                                                    src={img}
                                                    alt="activity"
                                                    className="w-full h-32 object-cover rounded-lg border hover:scale-105 transition"
                                                />
                                            ))}
                                        </div>
                                    </div>

                                    {/* STUDENT INFO */}
                                    <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                                        <div>
                                            <p className="text-xs text-gray-400 uppercase font-bold">Student</p>
                                            <p className="text-gray-700 font-medium">
                                                {selectedActivity.student_name}
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-xs text-gray-400 uppercase font-bold">Phone</p>
                                            <p className="text-gray-700 font-medium">
                                                {selectedActivity.student_phone}
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-xs text-gray-400 uppercase font-bold">College</p>
                                            <p className="text-gray-700 font-medium">
                                                {selectedActivity.college_name}
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-xs text-gray-400 uppercase font-bold">Date</p>
                                            <p className="text-gray-700 font-medium">
                                                {new Date(selectedActivity.created_at).toLocaleString()}
                                            </p>
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CollegeActivities;
