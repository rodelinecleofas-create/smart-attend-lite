"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";

export default function Reports() {
  const router = useRouter();
  const [allAttendance, setAllAttendance] = useState([]);
  const [students, setStudents] = useState({});
  const [filterDate, setFilterDate] = useState("");
  const [filterStudent, setFilterStudent] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) router.push("/login");
    else fetchData();
  }, [router]);

  const fetchData = async () => {
    try {
      const [studentsRes, attendanceRes] = await Promise.all([
        fetch("/api/students"),
        fetch("/api/attendance"),
      ]);

      if (!studentsRes.ok || !attendanceRes.ok) {
        throw new Error("Failed to fetch data");
      }

      const studentsData = await studentsRes.json();
      const studentMap = {};
      studentsData.forEach((s) => {
        studentMap[s.id] = s.name;
      });
      setStudents(studentMap);

      // For now, we'll fetch attendance by date range if available
      // Otherwise, fetch all attendance records
      setAllAttendance([]);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchByDateRange = async () => {
    if (!startDate || !endDate) {
      setError("Please select both start and end dates");
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(
        `/api/attendance?startDate=${startDate}&endDate=${endDate}`
      );
      if (!response.ok) throw new Error("Failed to fetch attendance");
      
      const stats = await response.json();
      setAllAttendance(stats);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "present":
        return "text-green-600 font-bold";
      case "absent":
        return "text-red-600 font-bold";
      case "late":
        return "text-yellow-600 font-bold";
      default:
        return "";
    }
  };

  return (
    <div>
      <Navbar />
      <div className="p-6">
        <h1 className="text-xl font-bold mb-4">Reports</h1>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* Date Range Filter */}
        <div className="mb-4 flex gap-4 items-center flex-wrap">
          <div>
            <label>Start Date:</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="border p-1 rounded ml-2"
            />
          </div>

          <div>
            <label>End Date:</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="border p-1 rounded ml-2"
            />
          </div>

          <button
            onClick={fetchByDateRange}
            className="bg-blue-500 text-white px-4 py-1 rounded"
          >
            Generate Report
          </button>
        </div>

        {/* Attendance Stats Table */}
        {loading ? (
          <div className="text-center py-4">Loading report...</div>
        ) : Object.keys(allAttendance).length > 0 ? (
          <table className="w-full border text-center">
            <thead>
              <tr className="bg-gray-200">
                <th className="border px-2 py-1">Student</th>
                <th className="border px-2 py-1">Present</th>
                <th className="border px-2 py-1">Absent</th>
                <th className="border px-2 py-1">Late</th>
                <th className="border px-2 py-1">Total</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(allAttendance).map(([studentId, stats]) => (
                <tr key={studentId}>
                  <td className="border px-2 py-1">{students[studentId] || "Unknown"}</td>
                  <td className="border px-2 py-1 text-green-600">{stats.present}</td>
                  <td className="border px-2 py-1 text-red-600">{stats.absent}</td>
                  <td className="border px-2 py-1 text-yellow-600">{stats.late}</td>
                  <td className="border px-2 py-1 font-bold">{stats.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>Select a date range and generate report to view attendance statistics.</p>
        )}
      </div>
    </div>
  );
}