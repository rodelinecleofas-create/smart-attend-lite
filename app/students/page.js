"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { students as initialStudents } from "@/lib/data";

export default function Students() {
  const router = useRouter();
  const [students, setStudents] = useState([]);
  const [newStudent, setNewStudent] = useState("");

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) router.push("/login");

    const saved = localStorage.getItem("students");
    if (saved) setStudents(JSON.parse(saved));
    else setStudents(initialStudents);
  }, [router]);

  const addStudent = () => {
    if (!newStudent.trim()) return;
    const newData = { id: Date.now(), name: newStudent };
    const updated = [...students, newData];
    setStudents(updated);
    localStorage.setItem("students", JSON.stringify(updated));
    setNewStudent("");
  };

  const deleteStudent = (id) => {
    const updated = students.filter((s) => s.id !== id);
    setStudents(updated);
    localStorage.setItem("students", JSON.stringify(updated));
  };

  return (
    <div>
      <Navbar />
      <div className="p-6">
        <h1 className="text-xl font-bold mb-4">Students</h1>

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

        {students.map((s) => (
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
        ))}
      </div>
    </div>
  );
}