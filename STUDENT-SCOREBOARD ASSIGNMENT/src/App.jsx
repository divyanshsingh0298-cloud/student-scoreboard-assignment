import { useState } from "react";
import Header from "./components/Header";
import StudentTable from "./components/StudentTable";
import AddStudentForm from "./components/Addstudentform";
import "./App.css";

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "ARMAN", score: 78 },
    { id: 2, name: "MOHIL", score: 45 },
    { id: 3, name: "KRISH", score: 90 },
    { id: 4, name: "ANSH", score: 32 },
  ]);

  const updateScore = (id, newScore) => {
    setStudents(
      students.map((s) =>
        s.id === id ? { ...s, score: Number(newScore) } : s
      )
    );
  };

  const addStudent = (name, score) => {
    setStudents([
      ...students,
      { id: Date.now(), name, score: Number(score) },
    ]);
  };

  return (
    <div className="container">
      <Header />
      <AddStudentForm addStudent={addStudent} />
      <StudentTable students={students} updateScore={updateScore} />
    </div>
  );
}

export default App;