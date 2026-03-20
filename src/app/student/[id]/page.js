"use client";

import { useEffect, useState } from "react";

export default function StudentProfile({ params }) {
  const [student, setStudent] = useState(null);
  const [id, setId] = useState(null);

  // Get ID from params (Next.js 16 fix)
  useEffect(() => {
    async function getId() {
      const resolvedParams = await params;
      setId(resolvedParams.id);
    }
    getId();
  }, [params]);

  // Fetch student data
  useEffect(() => {
    if (!id) return;

    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => res.json())
      .then((data) => setStudent(data));
  }, [id]);

  // Loading
  if (!student) {
    return (
      <div className="flex justify-center items-center h-screen text-xl">
        ⏳ Loading...
      </div>
    );
  }

  // UI
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600">
      
      <div className="bg-white p-8 rounded-2xl shadow-xl w-96 text-center">
        
        <h1 className="text-2xl font-bold mb-4 text-gray-800">
          {student.name}
        </h1>

        <p className="text-gray-600">📧 {student.email}</p>
        <p className="text-gray-600">📞 {student.phone}</p>
        <p className="text-gray-600">📍 {student.address?.city}</p>

        <button
          onClick={() => window.history.back()}
          className="mt-6 w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
        >
          🔙 Back
        </button>
      </div>
    </div>
  );
}