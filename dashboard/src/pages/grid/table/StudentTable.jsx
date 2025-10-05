import React from "react";
import "./StudentTable.css";

const students = [
  { roll: 1, name: "Aarav Sharma", prn: "PRN001", subject: "Math", attendance: "85%", grade: "A" },
  { roll: 2, name: "Ishita Verma", prn: "PRN002", subject: "Science", attendance: "90%", grade: "A+" },
  { roll: 3, name: "Rohan Gupta", prn: "PRN003", subject: "English", attendance: "75%", grade: "B+" },
  { roll: 4, name: "Neha Singh", prn: "PRN004", subject: "History", attendance: "80%", grade: "A" },
  { roll: 5, name: "Aryan Patil", prn: "PRN005", subject: "Geography", attendance: "95%", grade: "A+" },
  { roll: 6, name: "Sanya Mehta", prn: "PRN006", subject: "Physics", attendance: "78%", grade: "B" },
  ,
];

const StudentTable = () => {
  return (
    <div className="table-container">
      <h2>Student Attendance & Grades</h2>
      <table>
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Student Name</th>
            <th>PRN Number</th>
            <th>Subject</th>
            <th>Attendance</th>
            <th>Marks/Grade</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.roll}>
              <td>{student.roll}</td>
              <td>{student.name}</td>
              <td>{student.prn}</td>
              <td>{student.subject}</td>
              <td>{student.attendance}</td>
              <td>{student.grade}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentTable;
