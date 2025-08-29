import React, { useEffect, useState } from "react";

function Results() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/results/")
      .then((res) => res.json())
      .then((data) => {
        setResults(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load results.");
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading results...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (results.length === 0) return <p>No results found.</p>;

  return (
    <div className="page">
      <h2>Results</h2>
      <button>Record Result</button>
      <table>
        <thead>
          <tr>
            <th>Student</th>
            <th>Course</th>
            <th>Marks</th>
            <th>Grade</th>
          </tr>
        </thead>
        <tbody>
          {results.map((result) => (
            <tr key={result.id}>
              <td>{result.student_name}</td>
              <td>{result.course_code}</td>
              <td>{result.marks}</td>
              <td>{result.grade}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Results;
