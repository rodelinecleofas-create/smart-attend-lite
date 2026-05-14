"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { students as initialStudents } from "@/lib/data";

export default function Attendance() {
  const router = useRouter();
  const [students, setStudents] = useState([]);

  useEffect(() => {
    if (!localStorage.getItem("user")) router.push("/login");

    const saved = localStorage.getItem("students");
    if (saved) setStudents(JSON.parse(saved));
    else setStudents(initialStudents);
  }, [router]);

  const markAttendance = (student, status) => {
    const today = new Date().toISOString().split("T")[0];

    // Update student status
    const updatedStudents = students.map((s) =>
      s.id === student.id ? { ...s, status } : s
    );
    setStudents(updatedStudents);
    localStorage.setItem("students", JSON.stringify(updatedStudents));

    // Save attendance history
    const existing = JSON.parse(localStorage.getItem("attendance")) || [];
    const filtered = existing.filter(
      (a) => !(a.name === student.name && a.date === today)
    );

    const newRecord = { name: student.name, date: today, status };
    localStorage.setItem(
      "attendance",
      JSON.stringify([...filtered, newRecord])
    );
  };

  return (
    <div>
      <Navbar />
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Attendance</h1>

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
                <td className="border p-2">{s.status || "Not Set"}</td>
                <td className="border p-2 flex justify-center gap-2">
                  <button
                    onClick={() => markAttendance(s, "Present")}
                    className="bg-green-500 text-white px-2 py-1 rounded"
                  >
                    Present
                  </button>
                  <button
                    onClick={() => markAttendance(s, "Absent")}
                    className="bg-red-500 text-white px-2 py-1 rounded"
                  >
                    Absent
                  </button>
                  <button
                    onClick={() => markAttendance(s, "Late")}
                    className="bg-yellow-500 text-white px-2 py-1 rounded"
                  >
                    Late
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}