import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function StudentList() {
  const [student, setStudents] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:3000/student') // Adjust to your NestJS URL
      .then(response => setStudents(response.data))
      .catch(error => console.error('Error fetching students:', error));
  }, []);

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Submitted Students</h2>
      {student.length === 0 ? (
        <p>No students submitted yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Father Name</th>
              <th>Age</th>
              <th>Class</th>
              <th>Subject</th>
              <th>Phone</th>
            </tr>
          </thead>
          <tbody>
            {student.map((s: any) => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.firstName}</td>
                <td>{s.lastName}</td>
                <td>{s.fatherName}</td>
                <td>{s.age}</td>
                <td>{s.class}</td>
                <td>{s.subject}</td>
                <td>{s.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
