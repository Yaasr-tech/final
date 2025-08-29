import React, { useEffect, useState } from "react";

function Dashboard() {
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalCourses: 0,
    totalResults: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch("http://127.0.0.1:8000/api/dashboard/");
        const data = await res.json();
        if (res.ok) {
          setStats({
            totalStudents: data.total_students,
            totalCourses: data.total_courses,
            totalResults: data.total_results,
          });
        } else {
          setError(data.error || "Failed to load dashboard stats.");
        }
      } catch (err) {
        console.error(err);
        setError("An error occurred. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) return <p>Loading dashboard...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div className="page">
      <h2>Dashboard</h2>
      <div className="stats">
        <div className="card">Total Students: {stats.totalStudents}</div>
        <div className="card">Total Courses: {stats.totalCourses}</div>
        <div className="card">Total Results: {stats.totalResults}</div>
      </div>
    </div>
  );
}

export default Dashboard;
