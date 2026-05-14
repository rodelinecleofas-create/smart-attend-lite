"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";

export default function Dashboard() {
  const router = useRouter();
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState([]);

  useEffect(() => {
    if (!localStorage.getItem("user")) {
      router.push("/login");
      return;
    }

    const savedStudents = localStorage.getItem("students");
    setStudents(savedStudents ? JSON.parse(savedStudents) : []);

    const savedAttendance = localStorage.getItem("attendance");
    const parsedAttendance = savedAttendance ? JSON.parse(savedAttendance) : [];
    setAttendance(Array.isArray(parsedAttendance) ? parsedAttendance : []);
  }, [router]);

  const today = new Date().toISOString().split("T")[0];
  const todayAttendance = attendance.filter((a) => a.date === today);

  const totalStudents = students.length;
  const presentCount = todayAttendance.filter((a) => a.status === "Present").length;
  const absentCount = todayAttendance.filter((a) => a.status === "Absent").length;
  const lateCount = todayAttendance.filter((a) => a.status === "Late").length;

  return (
    <div>
      <Navbar />
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-green-200 p-4 rounded-xl text-center font-bold">
            Present <div className="text-xl">{presentCount}</div>
          </div>
          <div className="bg-red-200 p-4 rounded-xl text-center font-bold">
            Absent <div className="text-xl">{absentCount}</div>
          </div>
          <div className="bg-yellow-200 p-4 rounded-xl text-center font-bold">
            Late <div className="text-xl">{lateCount}</div>
          </div>
          <div className="bg-blue-200 p-4 rounded-xl text-center font-bold">
            Total Students <div className="text-xl">{totalStudents}</div>
          </div>
        </div>

        <h2 className="text-xl font-semibold mb-2">Today's Attendance</h2>
        <table className="w-full border text-center">
          <thead>
            <tr className="bg-gray-200">
              <th className="border px-2 py-1">Name</th>
              <th className="border px-2 py-1">Status</th>
            </tr>
          </thead>
          <tbody>
            {todayAttendance.length > 0 ? (
              todayAttendance.map((a, index) => (
                <tr key={index}>
                  <td className="border px-2 py-1">{a.name}</td>
                  <td className="border px-2 py-1">{a.status}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="2" className="p-4">No attendance recorded today</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}