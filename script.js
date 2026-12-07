
// BUNK BUDDY - Attendance Calculator

const calculateBtn = document.getElementById("calculateBtn");

calculateBtn.addEventListener("click", calculateAttendance);

function calculateAttendance() {

    const total = Number(document.getElementById("totalClasses").value);
    const attended = Number(document.getElementById("attendedClasses").value);

    const results = document.getElementById("results");
    const error = document.getElementById("error");

    error.textContent = "";
    results.style.display = "none";

    // Input validation
    if (
        document.getElementById("totalClasses").value === "" ||
        document.getElementById("attendedClasses").value === "" ||
        !Number.isInteger(total) ||
        !Number.isInteger(attended) ||
        total <= 0 ||
        attended < 0 ||
        attended > total
    ) {
        error.textContent = "Please enter valid class numbers. Attended classes cannot exceed total classes.";
        return;
    }

    // Calculate attendance
    const percentage = (attended / total) * 100;

    let bunk = 0;
    let required = 0;
    let message = "";

    if (percentage >= 75) {

        bunk = Math.max(
            0,
            Math.floor((attended / 0.75) - total)
        );

        message = bunk > 0
            ? `You can safely bunk ${bunk} more classes!`
            : "You are exactly at the 75% limit. Attend your next class!";

    } else {

        required = Math.ceil(
            (0.75 * total - attended) / 0.25
        );

        message = `Attend ${required} consecutive classes to reach 75%.`;
    }

    // Display results
document.getElementById("percentage").textContent =
    percentage.toFixed(2) + "%";


document.getElementById("bunkCount").textContent = bunk;

document.getElementById("requiredCount").textContent = required;


document.getElementById("statusMessage").textContent = message;

results.style.display = "grid";

} // End of calculateAttendance()

// MULTIPLE SUBJECTS FEATURE

const subjectList = document.getElementById("subjectList");
const addSubjectBtn = document.getElementById("addSubjectBtn");

addSubjectBtn.addEventListener("click", addSubject);

function addSubject() {

    const subjectCard = document.createElement("div");
    subjectCard.className = "subject-card";

    subjectCard.innerHTML = `
        <h3>New Subject</h3>

        <input type="text" class="subjectName"
            placeholder="Enter subject name">

        <input type="number" class="subjectTotal"
            placeholder="Total classes" min="1">

        <input type="number" class="subjectAttended"
            placeholder="Classes attended" min="0">

        <button class="calculateSubjectBtn">Calculate</button>

        <div class="subjectResult"></div>
    `;

    subjectList.appendChild(subjectCard);

    const calculateBtn =
        subjectCard.querySelector(".calculateSubjectBtn");

    calculateBtn.addEventListener("click", function () {
        calculateSubject(subjectCard);
    });
}

function calculateSubject(card) {

    const name = card.querySelector(".subjectName").value.trim();
    const total = Number(card.querySelector(".subjectTotal").value);
    const attended = Number(card.querySelector(".subjectAttended").value);

    const result = card.querySelector(".subjectResult");

    if (
        !name ||
        card.querySelector(".subjectTotal").value === "" ||
        card.querySelector(".subjectAttended").value === "" ||
        !Number.isInteger(total) ||
        !Number.isInteger(attended) ||
        total <= 0 ||
        attended < 0 ||
        attended > total
    ) {
        result.textContent = "Please enter valid subject details.";
        return;
    }

    const percentage = (attended / total) * 100;

    let message;

    if (percentage >= 75) {
        const bunk = Math.floor(attended / 0.75 - total);
        message = `You can bunk ${Math.max(0, bunk)} classes.`;
    } else {
        const required = Math.ceil(
            (0.75 * total - attended) / 0.25
        );
        message = `Attend ${required} consecutive classes to recover.`;
    }

    result.innerHTML = `
        <h4>${name}: ${percentage.toFixed(2)}%</h4>
        <p>${message}</p>
    `;
}

