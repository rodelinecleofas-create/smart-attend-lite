"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";

export default function Attendance() {
  const router = useRouter();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [todayAttendance, setTodayAttendance] = useState({});

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) router.push("/login");
    else {
      fetchStudents();
      fetchTodayAttendance();
    }
  }, [router]);

  const fetchStudents = async () => {
    try {
      const response = await fetch("/api/students");
      if (!response.ok) throw new Error("Failed to fetch students");
      const data = await response.json();
      setStudents(data);
      setError(null);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const fetchTodayAttendance = async () => {
    try {
      const today = new Date().toISOString().split("T")[0];
      const response = await fetch(`/api/attendance?date=${today}`);
      if (!response.ok) throw new Error("Failed to fetch attendance");
      const data = await response.json();
      
      const attendanceMap = {};
      data.forEach((record) => {
        attendanceMap[record.studentId] = record.status;
      });
      setTodayAttendance(attendanceMap);
    } catch (err) {
      console.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const markAttendance = async (studentId, status) => {
    try {
      const today = new Date().toISOString().split("T")[0];
      const response = await fetch("/api/attendance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentId, date: today, status }),
      });
      if (!response.ok) throw new Error("Failed to record attendance");
      
      setTodayAttendance({
        ...todayAttendance,
        [studentId]: status,
      });
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Attendance</h1>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {loading ? (
          <div className="text-center py-4">Loading students...</div>
        ) : students.length === 0 ? (
          <div className="text-center py-4">No students added yet</div>
        ) : (
          <table className="w-full border">
            <thead>
              <tr className="bg-gray-200">
                <th>Name</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {students.map((s) => (
                <tr key={s.id} className="text-center">
                  <td className="border p-2">{s.name}</td>
                  <td className="border p-2">{todayAttendance[s.id] || "Not Set"}</td>
                  <td className="border p-2 flex justify-center gap-2">
                    <button
                      onClick={() => markAttendance(s.id, "present")}
                      className="bg-green-500 text-white px-2 py-1 rounded"
                    >
                      Present
                    </button>
                    <button
                      onClick={() => markAttendance(s.id, "absent")}
                      className="bg-red-500 text-white px-2 py-1 rounded"
                    >
                      Absent
                    </button>
                    <button
                      onClick={() => markAttendance(s.id, "late")}
                      className="bg-yellow-500 text-white px-2 py-1 rounded"
                    >
                      Late
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}