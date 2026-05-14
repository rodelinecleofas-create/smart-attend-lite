"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();

  const logout = () => {
    localStorage.removeItem("user");
    router.push("/login");
  };

  return (
    <div className="bg-blue-600 text-white p-4 flex justify-between">
      <div className="flex gap-4">
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/attendance">Attendance</Link>
        <Link href="/students">Students</Link>
        <Link href="/reports">Reports</Link>
      </div>

      <button onClick={logout} className="bg-red-500 px-3 py-1 rounded">
        Logout
      </button>
    </div>
  );
}