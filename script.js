// Mark page-ku load noqdo
document.addEventListener("DOMContentLoaded", function () {

    // Get Started Button (Home)
    let startBtn = document.getElementById("startBtn");
    if (startBtn) {
        startBtn.onclick = function () {
            alert("Welcome to Attendance System 😊");
            window.location.href = "signup.html";
        };
    }

    // Contact Form Validation
    let contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.onsubmit = function (e) {
            e.preventDefault();

            let name = document.getElementById("cName").value;
            let email = document.getElementById("cEmail").value;
            let msg = document.getElementById("cMsg").value;

            if (name == "" || email == "" || msg == "") {
                alert("Fadlan buuxi dhammaan fields-ka ❌");
            } else {
                alert("Message sent successfully ✅");
                contactForm.reset();
            }
        };
    }
});
//attendace system code //

let attendanceList = [];
let present = 0;
let absent = 0;
function addAttendance() {
    let name = document.getElementById("studentName").value.trim();
    let status = document.getElementById("status").value;
    let error = document.getElementById("error");

    // Name waa inuu ahaadaa xarfo kaliya
    let namePattern = /^[A-Za-z\s]+$/;

    if (name === "" || status === "") {
        error.textContent = "Fadlan geli magaca iyo status-ka";
        return;
    }

    if (!namePattern.test(name)) {
        error.textContent = "Magaca waa inuu ahaadaa xarfo kaliya";
        return;
    }

    error.textContent = "";

    attendanceList.push({
        studentName: name,
        status: status
    });

    if (status === "Present") {
        present++;
    } else {
        absent++;
    }

    displayAttendance();

    document.getElementById("studentName").value = "";
    document.getElementById("status").value = "";
}

function displayAttendance() {
    let list = document.getElementById("list");
    list.innerHTML = "";

    attendanceList.forEach((item) => {
        let li = document.createElement("li");
        li.textContent = item.studentName + " - " + item.status;

        // Delete button waa laga saaray
        list.appendChild(li);
    });

    document.getElementById("presentCount").textContent = present;
    document.getElementById("absentCount").textContent = absent;

    updatePercentage();
}

// function updatePercentage() {
//     let total = present + absent;
//     let percent = total === 0 ? 0 : Math.round((present / total) * 100);
//     document.getElementById("percentage").textContent = percent + "%";
// }
