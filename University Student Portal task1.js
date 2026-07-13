// University Student Portal

let studentName = "MohamedEsawy";
let attendance = 85;
let midtermScore = 20;
let finalExamScore = 50;
let assignmentScore = 20;
let tuitionPaid = true;

// Check tuition payment
if (!tuitionPaid) {
    console.log("You cannot view your result because tuition fees are unpaid.");
} 
// Check attendance
else if (attendance < 75) {
    console.log("Student: " + studentName);
    console.log("Status: Failed due to low attendance.");
} 
else {
    // Calculate total score
    let totalScore = midtermScore + finalExamScore + assignmentScore;

    // Determine grade
    let grade;

    if (totalScore >= 90) {
        grade = "A";
    } else if (totalScore >= 80) {
        grade = "B";
    } else if (totalScore >= 70) {
        grade = "C";
    } else if (totalScore >= 60) {
        grade = "D";
    } else {
        grade = "F";
    }

    console.log("===== Student Result =====");
    console.log("Student Name: " + studentName);
    console.log("Attendance: " + attendance + "%");
    console.log("Total Score: " + totalScore);
    console.log("Grade: " + grade);

    if (grade === "F") {
        console.log("Status: Failed");
    } else {
        console.log("Status: Passed");
    }

    // Bonus
    if (grade === "A") {
        console.log("Congratulations! You are eligible for a scholarship.");
    }
}