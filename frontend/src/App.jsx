import { useState } from "react";
import { graphql } from "./graphql";
import "./App.css";

const TABS = ["Students", "Courses", "Enrollments"];

export default function App() {
  const [tab, setTab] = useState("Students");
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [loaded, setLoaded] = useState(false);

  async function fetchAll() {
    setError("");
    setLoading(true);
    try {
      const [sData, cData, eData] = await Promise.all([
        graphql(`{ Query { Students: Records(from: { class: "com.example.Student" }) { items { ... on Student { studentId firstName lastName email } } } } }`),
        graphql(`{ Query { Courses: Records(from: { class: "com.example.Course" }) { items { ... on Course { courseCode courseName description } } } } }`),
        graphql(`{ Query { Enrollments: Records(from: { class: "com.example.Enrollment" }) { items { ... on Enrollment { student { firstName lastName studentId } course { courseCode courseName } semester grade } } } } }`),
      ]);
      setStudents(sData.Query?.Students?.items || []);
      setCourses(cData.Query?.Courses?.items || []);
      setEnrollments(eData.Query?.Enrollments?.items || []);
      setLoaded(true);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <h1>Student Management System</h1>

      <div className="toolbar">
        <button onClick={fetchAll} disabled={loading}>
          {loading ? "Loading..." : "Load Data"}
        </button>
      </div>

      {error && <div className="error">Error: {error}</div>}

      <div className="tabs">
        {TABS.map((t) => (
          <button key={t} className={`tab ${tab === t ? "active" : ""}`} onClick={() => setTab(t)}>
            {t}
          </button>
        ))}
      </div>

      {tab === "Students" && (
        <table>
          <thead>
            <tr><th>Student ID</th><th>First Name</th><th>Last Name</th><th>Email</th></tr>
          </thead>
          <tbody>
            {!loaded ? (
              <tr><td colSpan={4} className="status">Click &quot;Load Data&quot; to fetch students</td></tr>
            ) : students.length === 0 ? (
              <tr><td colSpan={4} className="status">No students found. Add some in the CMS!</td></tr>
            ) : students.map((s, i) => (
              <tr key={i}>
                <td>{s.studentId}</td><td>{s.firstName}</td><td>{s.lastName}</td><td>{s.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {tab === "Courses" && (
        <table>
          <thead>
            <tr><th>Code</th><th>Name</th><th>Description</th></tr>
          </thead>
          <tbody>
            {!loaded ? (
              <tr><td colSpan={3} className="status">Click &quot;Load Data&quot; to fetch courses</td></tr>
            ) : courses.length === 0 ? (
              <tr><td colSpan={3} className="status">No courses found. Add some in the CMS!</td></tr>
            ) : courses.map((c, i) => (
              <tr key={i}>
                <td>{c.courseCode}</td><td>{c.courseName}</td><td>{c.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {tab === "Enrollments" && (
        <table>
          <thead>
            <tr><th>Student</th><th>Course</th><th>Semester</th><th>Grade</th></tr>
          </thead>
          <tbody>
            {!loaded ? (
              <tr><td colSpan={4} className="status">Click &quot;Load Data&quot; to fetch enrollments</td></tr>
            ) : enrollments.length === 0 ? (
              <tr><td colSpan={4} className="status">No enrollments found. Add some in the CMS!</td></tr>
            ) : enrollments.map((e, i) => (
              <tr key={i}>
                <td>{e.student?.firstName} {e.student?.lastName} ({e.student?.studentId})</td>
                <td>{e.course?.courseCode} - {e.course?.courseName}</td>
                <td>{e.semester}</td>
                <td>{e.grade}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}