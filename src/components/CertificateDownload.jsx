import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { API_BASE_URL } from "../utils/constant";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const CertificateDownload = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchActivities();
  }, []);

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

  // 🔥 DERIVED DATA
  const activitiesCount = activities.length;
  const approvedCount = activities.filter(
    (a) => a.status?.toLowerCase() === "approved"
  ).length;

  const pendingCount = activities.filter(
    (a) => a.status?.toLowerCase() === "pending"
  ).length;

  const isEligible = approvedCount >= 1;

  if (loading) {
    return (
      <div className="p-10 text-center text-gray-400">
        Loading...
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      
      {/* HEADER */}
      <div className="bg-gradient-to-r from-[#1a2d4b] to-blue-700 text-white rounded-2xl p-6 shadow relative overflow-hidden">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full border border-yellow-400 flex items-center justify-center text-yellow-300 font-bold">
            {user?.name?.charAt(0)}
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest text-yellow-300">
              SVEEP – SystemATIC VOTERS' EDUCATION
            </p>
            <h1 className="text-2xl font-bold mt-1">
              Your Certificates
            </h1>
            <p className="text-xs opacity-80 mt-1">
              {user?.name} • {user?.college_id} • {user?.district}
            </p>
          </div>
        </div>
      </div>

      {/* WARNING */}
      {!isEligible && (
        <div className="bg-yellow-100 border border-yellow-300 rounded-xl p-4 flex gap-3">
          <div className="text-yellow-600 text-xl">🔒</div>
          <div>
            <p className="font-semibold text-yellow-800">
              Certificates not yet unlocked
            </p>
            <p className="text-sm text-yellow-700">
              Complete at least one approved activity to unlock your certificates.
            </p>
          </div>
        </div>
      )}

      {/* STATS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Activities" value={activitiesCount} />
        <StatCard label="Approved" value={approvedCount} />
        <StatCard label="Pending" value={pendingCount} />
        <StatCard label="Passed" value={approvedCount > 0 ? 1 : 0} />
      </div>

      {/* MAIN BOX */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white border border-dashed border-gray-300 rounded-2xl p-8 text-center"
      >
        {!isEligible ? (
          <>
            <div className="w-20 h-20 mx-auto rounded-full bg-yellow-100 mb-4" />

            <h2 className="text-lg font-semibold text-gray-700">
              Unlock Your Certificates
            </h2>

            <p className="text-sm text-gray-500 mt-2">
              Complete any of the following:
            </p>

            <ul className="mt-4 text-sm text-gray-600 space-y-2">
              <li>
                • Upload activity and get approved{" "}
                <span className="text-orange-500">
                  ({pendingCount} pending)
                </span>
              </li>
              <li>
                • Participate in a Voter Awareness Quiz
              </li>
            </ul>

            <div className="flex justify-center gap-4 mt-6 flex-wrap">
              <button
                onClick={() => navigate("/student/upload-activity")}
                className="px-6 py-3 bg-yellow-500 text-white rounded-xl font-semibold shadow hover:opacity-90"
              >
                ➕ Upload Activity
              </button>

              <button
                onClick={() => navigate("/student/quiz")}
                className="px-6 py-3 border border-blue-300 text-blue-600 rounded-xl font-semibold hover:bg-blue-50"
              >
                ⚡ Take a Quiz
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="w-20 h-20 mx-auto rounded-full bg-green-100 mb-4 flex items-center justify-center text-green-600 text-3xl">
              ✓
            </div>

            <h2 className="text-lg font-semibold text-gray-700">
              Certificate Unlocked 🎉
            </h2>

            <p className="text-sm text-gray-500 mt-2">
              You are eligible to download your certificate.
            </p>

            <button className="mt-6 px-6 py-3 bg-green-600 text-white rounded-xl font-semibold shadow hover:opacity-90">
              ⬇ Download Certificate
            </button>
          </>
        )}
      </motion.div>
    </div>
  );
};

const StatCard = ({ label, value }) => (
  <div className="bg-white border rounded-xl p-4 text-center shadow-sm">
    <p className="text-xl font-bold text-[#1a2d4b]">
      {value}
    </p>
    <p className="text-xs text-gray-500 uppercase mt-1">
      {label}
    </p>
  </div>
);

export default CertificateDownload;