// Starter data
const students = [
  { name: "Anna", grade: 92 },
  { name: "Ben", grade: 78 },
  { name: "Clara", grade: 88 },
  { name: "David", grade: 84 },
  { name: "Ella" } // no grade, should use default
];

// Start coding here...
// Uppercase Names
const upperNames = students.map(s => s.name.toUpperCase());
document.getElementById("updated_names").textContent = upperNames.join(", ");

// Top Students (grade >= 85)
const topStudents = students.filter(s => s.grade >= 85);
document.getElementById("top_students").innerHTML = topStudents
  .map(s => `<li>${s.name} - ${s.grade}</li>`)
  .join("");

// Average Grade
const validGrades = students
  .filter(s => s.grade !== undefined)
  .map(s => s.grade);
const avg = validGrades.reduce((sum, g) => sum + g, 0) / validGrades.length;
document.getElementById("average_grade").textContent = avg.toFixed(2);

// Student Details
const details = students
  .map(s => `${s.name}: ${s.grade ?? "No Grade"}`)
  .join(" | ");

document.getElementById("student_details").textContent = details;
