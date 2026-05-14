"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";

export default function Students() {
  const router = useRouter();
  const [students, setStudents] = useState([]);
  const [newStudent, setNewStudent] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) router.push("/login");
    else fetchStudents();
  }, [router]);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/students");
      if (!response.ok) throw new Error("Failed to fetch students");
      const data = await response.json();
      setStudents(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const addStudent = async () => {
    if (!newStudent.trim()) return;
    try {
      const response = await fetch("/api/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newStudent }),
      });
      if (!response.ok) throw new Error("Failed to add student");
      const newData = await response.json();
      setStudents([newData, ...students]);
      setNewStudent("");
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  };

  const deleteStudent = async (id) => {
    try {
      const response = await fetch("/api/students", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if (!response.ok) throw new Error("Failed to delete student");
      setStudents(students.filter((s) => s.id !== id));
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="p-6">
        <h1 className="text-xl font-bold mb-4">Students</h1>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <div className="mb-4 flex gap-2">
          <input
            type="text"
            placeholder="Enter student name"
            value={newStudent}
            onChange={(e) => setNewStudent(e.target.value)}
            className="border p-2 rounded w-full"
          />
          <button
            onClick={addStudent}
            className="bg-blue-500 text-white px-4 rounded"
          >
            Add
          </button>
        </div>

        {loading ? (
          <div className="text-center py-4">Loading students...</div>
        ) : students.length === 0 ? (
          <div className="text-center py-4">No students added yet</div>
        ) : (
          students.map((s) => (
            <div
              key={s.id}
              className="border p-2 flex justify-between items-center mb-2"
            >
              <span>{s.name}</span>
              <button
                onClick={() => deleteStudent(s.id)}
                className="bg-red-500 text-white px-2 py-1 rounded"
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}