const students = [
  { name: "John", score: 80 },
  { name: "Jane", score: 90 },
  { name: "Jim", score: 85 },
  { name: "Joan", score: 95 },
];

function getAverageStudentScore(students) {
  const scores = students.reduce((sum, student) => (sum + student.score),0);
  return console.log(scores/students.length);

}

getAverageStudentScore(students); // Output: 87.5
