const students = [
    { name: "Zech", grades: [75, 67, 54], passed: false },
    { name: "Bobby", grades: [46, 88, 76], passed: false },
    { name: "Lilly", grades: [54, 94, 63], passed: false },
    { name: "Michelle", grades: [64, 67, 97], passed: false },
    { name: "Harry", grades: [75, 72, 77], passed: false }
]

const studentsWithAverages = students.map(s => {
    const total = s.grades.reduce((sum, grade) => sum + grade, 0);
    const average = total / s.grades.length;
    return {
        name: s.name,
        grades: s.grades,
        passed: s.passed,
        averageGrade: average
    }
});

studentsWithAverages.forEach(s => {
    if (s.averageGrade >= 70) {
        s.passed = true;
        console.log(`${s.name} has passed.`);
    } else {
        s.passed = false;
        console.log(`${s.name} has failed.`);
    }
});

const studentsWhoFailed = studentsWithAverages.filter(s => s.passed === false);
console.log("Students who failed:", studentsWhoFailed.map(s => s.name));

const findZech = students.findIndex(s => s.name === "Zech");
console.log(`Zech's Index: ${findZech}`);

const findBobby = students.findIndex(s => s.name === "Zech");
console.log(`Bobby's Index: ${findBobby}`);

const findLilly = students.findIndex(s => s.name === "Zech");
console.log(`Lilly's Index: ${findLilly}`);

const findMichelle = students.findIndex(s => s.name === "Zech");
console.log(`Michelle's Index: ${findMichelle}`);

const findHarry = students.findIndex(s => s.name === "Zech");
console.log(`Harry's Index: ${findHarry}`);

const overallAverage = students.map(s => s.grades.reduce((sum, grade) => sum + grade, 0) / s.grades.length).reduce((sum, avg) => sum + avg, 0) / students.length;
console.log(`The overall average grade of all students is ${Math.floor(Math.round(overallAverage))}`)

