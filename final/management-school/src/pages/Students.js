import React, { useEffect, useState } from "react";

function Students() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch users with role=student
    fetch("http://127.0.0.1:8000/api/users/?role=student")
      .then((res) => res.json())
      .then((data) => {
        setStudents(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading students...</p>;
  if (students.length === 0) return <p>No students found.</p>;

  return (
    <div className="page">
      <h2>Students</h2>
      <button>Add Student</button>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Username</th>
            <th>Email</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.username}</td>
              <td>{student.email}</td>
              <td>{student.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Students;