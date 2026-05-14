"use client"; import { useEffect, useState } from "react"; import { useRouter } from "next/navigation"; import Navbar from "@/components/Navbar";

export default function Reports() { const router = useRouter(); const [attendance, setAttendance] = useState([]); const [filterDate, setFilterDate] = useState(""); const [filterStudent, setFilterStudent] = useState("");

useEffect(() => { const user = localStorage.getItem("user"); if (!user) router.push("/login");

const saved = localStorage.getItem("attendance");
const parsed = saved ? JSON.parse(saved) : [];
setAttendance(Array.isArray(parsed) ? parsed : []);

}, [router]);

const filteredAttendance = attendance.filter((a) => { const matchDate = filterDate ? a.date === filterDate : true; const matchStudent = filterStudent ? a.name.toLowerCase().includes(filterStudent.toLowerCase()) : true; return matchDate && matchStudent; });

const getStatusColor = (status) => { switch (status) { case "Present": return "text-green-600 font-bold"; case "Absent": return "text-red-600 font-bold"; case "Late": return "text-yellow-600 font-bold"; default: return ""; } };

return ( <div> <Navbar /> <div className="p-6"> <h1 className="text-xl font-bold mb-4">Reports</h1>

{/* Filters */}
    <div className="mb-4 flex gap-4 items-center">
      <div>
        <label>Date:</label>
        <input
          type="date"
          value={filterDate}
          onChange={(e) => setFilterDate(e.target.value)}
          className="border p-1 rounded ml-2"
        />
      </div>

      <div>
        <label>Student:</label>
        <input
          type="text"
          placeholder="Enter student name"
          value={filterStudent}
          onChange={(e) => setFilterStudent(e.target.value)}
          className="border p-1 rounded ml-2"
        />
      </div>
    </div>

    {/* Attendance Table */}
    {filteredAttendance.length > 0 ? (
      <table className="w-full border text-center">
        <thead>
          <tr className="bg-gray-200">
            <th className="border px-2 py-1">Date</th>
            <th className="border px-2 py-1">Name</th>
            <th className="border px-2 py-1">Status</th>
          </tr>
        </thead>
        <tbody>
          {filteredAttendance.map((a, index) => (
            <tr key={index}>
              <td className="border px-2 py-1">{a.date}</td>
              <td className="border px-2 py-1">{a.name}</td>
              <td className={`border px-2 py-1 ${getStatusColor(a.status)}`}>{a.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    ) : (
      <p>No records found.</p>
    )}
  </div>
</div>

); }