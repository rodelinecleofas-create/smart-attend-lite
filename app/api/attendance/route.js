import { NextResponse } from "next/server";
import {
  recordAttendance,
  getAttendanceByDate,
  getAttendanceByStudent,
  getAttendanceStats,
} from "@/lib/db";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const date = searchParams.get("date");
    const studentId = searchParams.get("studentId");
    const startDate = searchParams.get("startDate");
    const endDate = searchParams.get("endDate");

    if (date) {
      const records = await getAttendanceByDate(date);
      return NextResponse.json(records);
    }

    if (studentId) {
      const records = await getAttendanceByStudent(studentId);
      return NextResponse.json(records);
    }

    if (startDate && endDate) {
      const stats = await getAttendanceStats(
        new Date(startDate),
        new Date(endDate)
      );
      return NextResponse.json(stats);
    }

    return NextResponse.json(
      { error: "Please provide date, studentId, or date range" },
      { status: 400 }
    );
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { studentId, date, status } = await request.json();

    if (!studentId || !date || !status) {
      return NextResponse.json(
        { error: "studentId, date, and status are required" },
        { status: 400 }
      );
    }

    const record = await recordAttendance(studentId, date, status);
    return NextResponse.json(record, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
