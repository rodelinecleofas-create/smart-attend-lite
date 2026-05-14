import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  orderBy,
  Timestamp,
} from "firebase/firestore";
import { db } from "./firebase";

// ===== STUDENTS =====
export const addStudent = async (name, email = "") => {
  try {
    const docRef = await addDoc(collection(db, "students"), {
      name,
      email,
      createdAt: Timestamp.now(),
    });
    return { id: docRef.id, name, email };
  } catch (error) {
    console.error("Error adding student:", error);
    throw error;
  }
};

export const getStudents = async () => {
  try {
    const q = query(
      collection(db, "students"),
      orderBy("createdAt", "desc")
    );
    const querySnapshot = await getDocs(q);
    const students = [];
    querySnapshot.forEach((doc) => {
      students.push({ id: doc.id, ...doc.data() });
    });
    return students;
  } catch (error) {
    console.error("Error getting students:", error);
    throw error;
  }
};

export const updateStudent = async (studentId, updates) => {
  try {
    await updateDoc(doc(db, "students", studentId), updates);
  } catch (error) {
    console.error("Error updating student:", error);
    throw error;
  }
};

export const deleteStudent = async (studentId) => {
  try {
    await deleteDoc(doc(db, "students", studentId));
  } catch (error) {
    console.error("Error deleting student:", error);
    throw error;
  }
};

// ===== ATTENDANCE =====
export const recordAttendance = async (studentId, date, status) => {
  try {
    const docRef = await addDoc(collection(db, "attendance"), {
      studentId,
      date: Timestamp.fromDate(new Date(date)),
      status, // "present", "absent", "late"
      createdAt: Timestamp.now(),
    });
    return { id: docRef.id, studentId, date, status };
  } catch (error) {
    console.error("Error recording attendance:", error);
    throw error;
  }
};

export const getAttendanceByDate = async (date) => {
  try {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const q = query(
      collection(db, "attendance"),
      where("date", ">=", Timestamp.fromDate(startOfDay)),
      where("date", "<=", Timestamp.fromDate(endOfDay))
    );

    const querySnapshot = await getDocs(q);
    const records = [];
    querySnapshot.forEach((doc) => {
      records.push({ id: doc.id, ...doc.data() });
    });
    return records;
  } catch (error) {
    console.error("Error getting attendance:", error);
    throw error;
  }
};

export const getAttendanceByStudent = async (studentId) => {
  try {
    const q = query(
      collection(db, "attendance"),
      where("studentId", "==", studentId),
      orderBy("date", "desc")
    );

    const querySnapshot = await getDocs(q);
    const records = [];
    querySnapshot.forEach((doc) => {
      records.push({ id: doc.id, ...doc.data() });
    });
    return records;
  } catch (error) {
    console.error("Error getting student attendance:", error);
    throw error;
  }
};

// ===== REPORTS =====
export const getAttendanceStats = async (startDate, endDate) => {
  try {
    const records = await getDocs(collection(db, "attendance"));
    const stats = {};

    records.forEach((doc) => {
      const { studentId, status, date } = doc.data();
      const recordDate = date.toDate();

      if (recordDate >= startDate && recordDate <= endDate) {
        if (!stats[studentId]) {
          stats[studentId] = { present: 0, absent: 0, late: 0, total: 0 };
        }
        stats[studentId][status]++;
        stats[studentId].total++;
      }
    });

    return stats;
  } catch (error) {
    console.error("Error getting attendance stats:", error);
    throw error;
  }
};
