// Starter data
const students = [
  { name: "Anna", grade: 92 },
  { name: "Ben", grade: 78 },
  { name: "Clara", grade: 88 },
  { name: "David", grade: 84 },
  { name: "Ella" } // no grade, should use default
];

// Start coding here...


const upperCaseNames = students.map(student => student.name.toUpperCase());
console.log("Uppercase Names:", upperCaseNames);

const studentsWithGrades = students.map(({ name, grade = 0 }) => ({ name, grade }));
const highScorers = studentsWithGrades.filter(student => student.grade >= 85);
console.log("Students with grade ≥ 85:", highScorers);

const totalGrades = studentsWithGrades.reduce((sum, student) => sum + student.grade, 0);
const averageGrade = totalGrades / studentsWithGrades.length;
console.log("Average Grade:", averageGrade);

function displayStudent({ name, grade = 0 }) {
  return `Student: ${name}, Grade: ${grade}`;
}

students.forEach(student => {
  console.log(displayStudent(student));
});
