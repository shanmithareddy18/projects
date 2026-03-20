"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Home() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");

  // Load initial data
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setStudents(data));
  }, []);

  // ➕ ADD student
  const addStudent = () => {
    if (!name.trim()) return;

    const newStudent = {
      id: Date.now(), // unique id
      name: name,
      email: "new@student.com",
      address: { city: "Unknown" },
    };

    setStudents([newStudent, ...students]);
    setName("");
  };

  // ❌ DELETE student
  const deleteStudent = (id) => {
    const updated = students.filter((s) => s.id !== id);
    setStudents(updated);
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-500 to-purple-600 p-6">
      
      <h1 className="text-4xl text-white text-center font-bold mb-6">
        🎓 Student Dashboard
      </h1>

      {/* ➕ Add Student */}
      <div className="flex justify-center mb-6 gap-2">
        <input
          type="text"
          placeholder="Enter student name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="px-4 py-2 rounded-lg outline-none"
        />
        <button
          onClick={addStudent}
          className="bg-green-500 text-white px-4 py-2 rounded-lg"
        >
          Add
        </button>
      </div>

      {/* Student Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        {students.map((student) => (
          <div
            key={student.id}
            className="bg-white p-5 rounded-2xl shadow-lg"
          >
            <h2 className="text-xl font-semibold">{student.name}</h2>
            <p className="text-gray-600">📧 {student.email}</p>
            <p className="text-gray-500">
              📍 {student.address?.city}
            </p>

            <div className="flex gap-2 mt-4">
              {/* View */}
              <Link href={`/student/${student.id}`}>
                <button className="bg-blue-500 text-white px-3 py-1 rounded">
                  View
                </button>
              </Link>

              {/* Delete */}
              <button
                onClick={() => deleteStudent(student.id)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}