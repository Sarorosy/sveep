import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../utils/constant";
import { motion } from "framer-motion";

const ActivityDetail = () => {
  const { activityId } = useParams();
  const navigate = useNavigate();

  const [activity, setActivity] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchActivity();
  }, []);

  const fetchActivity = async () => {
    try {
      const res = await fetch(
        `${API_BASE_URL}/api/activity/${activityId}`
      );
      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      setActivity(data.activity);
    } catch (err) {
      console.error(err);
      alert("Failed to load activity");
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const base =
      "px-3 py-1 text-xs font-bold rounded-full capitalize";

    switch (status?.toLowerCase()) {
      case "pending":
        return `${base} bg-yellow-100 text-yellow-700`;
      case "approved":
        return `${base} bg-green-100 text-green-700`;
      case "rejected":
        return `${base} bg-red-100 text-red-700`;
      default:
        return `${base} bg-gray-100 text-gray-600`;
    }
  };

  if (loading) {
    return (
      <div className="p-10 text-center text-gray-400">
        Loading...
      </div>
    );
  }

  if (!activity) {
    return (
      <div className="p-10 text-center text-red-500">
        Activity not found
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-5xl mx-auto space-y-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-gray-800">
            Activity Details
          </h1>
          <p className="text-sm text-gray-500">
            {activity.college_name} • {activity.student_district}
          </p>
        </div>

        <button
          onClick={() => navigate(-1)}
          className="px-4 py-2 text-sm font-bold bg-gray-100 rounded-lg hover:bg-gray-200"
        >
          Back
        </button>
      </div>

      {/* Status */}
      <div>
        <span className={getStatusBadge(activity.status)}>
          {activity.status}
        </span>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-6">
        {/* Nature */}
        <div>
          <h2 className="text-sm text-gray-400 font-bold uppercase">
            Activity Type
          </h2>
          <p className="text-lg font-bold text-gray-800 mt-1">
            {activity.nature}
          </p>
        </div>

        {/* Description */}
        <div>
          <h2 className="text-sm text-gray-400 font-bold uppercase">
            Description
          </h2>
          <p className="text-gray-600 mt-1">
            {activity.description || "No description provided"}
          </p>
        </div>

        {/* Photos */}
        <div>
          <h2 className="text-sm text-gray-400 font-bold uppercase mb-3">
            Photos
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {activity.upload_photos?.map((url, i) => (
              <div
                key={i}
                className="rounded-xl overflow-hidden border"
              >
                <img
                  src={url}
                  alt="activity"
                  className="w-auto h-auto object-cover hover:scale-105 transition"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Meta Info */}
        <div className="grid md:grid-cols-2 gap-4 pt-4 border-t">
          <div>
            <span className="text-xs text-gray-400 font-bold uppercase">
              Student
            </span>
            <p className="font-semibold text-gray-700">
              {activity.student_name}
            </p>
          </div>

          <div>
            <span className="text-xs text-gray-400 font-bold uppercase">
              Phone
            </span>
            <p className="font-semibold text-gray-700">
              {activity.student_phone}
            </p>
          </div>

          <div>
            <span className="text-xs text-gray-400 font-bold uppercase">
              College
            </span>
            <p className="font-semibold text-gray-700">
              {activity.college_name}
            </p>
          </div>

          <div>
            <span className="text-xs text-gray-400 font-bold uppercase">
              Submitted On
            </span>
            <p className="font-semibold text-gray-700">
              {new Date(activity.created_at).toLocaleString()}
            </p>
          </div>
        </div>

        {/* Consent */}
        <div className="pt-4 border-t">
          <span className="text-xs text-gray-400 font-bold uppercase">
            Social Sharing Consent
          </span>
          <p
            className={`font-semibold mt-1 ${
              activity.share_consent
                ? "text-green-600"
                : "text-gray-500"
            }`}
          >
            {activity.share_consent
              ? "Allowed"
              : "Not Allowed"}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default ActivityDetail;