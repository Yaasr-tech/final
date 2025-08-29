import React, { useEffect, useState } from "react";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await fetch("http://127.0.0.1:8000/api/courses/");
        const data = await res.json();
        if (res.ok) {
          setCourses(data);
        } else {
          setError(data.error || "Failed to load courses.");
        }
      } catch (err) {
        console.error(err);
        setError("An error occurred. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  if (loading) return <p>Loading courses...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (courses.length === 0) return <p>No courses available.</p>;

  return (
    <div className="page">
      <h2>Courses</h2>
      <button>Add Course</button>
      <ul>
        {courses.map((course) => (
          <li key={course.id}>
            {course.code} - {course.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Courses;
