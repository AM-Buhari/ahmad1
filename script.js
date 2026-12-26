const studentForm = document.getElementById("studentForm");
const studentNameInput = document.getElementById("studentName");
const schoolNameInput = document.getElementById("schoolName");
const courseInput = document.getElementById("course");
const formMessage = document.getElementById("formMessage");

const cardResult = document.getElementById("cardResult");
const cardStudentName = document.getElementById("cardStudentName");
const cardSchoolName = document.getElementById("cardSchoolName");
const cardCourse = document.getElementById("cardCourse");
const cardNumber = document.getElementById("cardNumber");

let cardCounter = 1;

function generateCardNumber() {
  const year = new Date().getFullYear();
  const serial = String(cardCounter).padStart(4, "0");
  cardCounter += 1;
 
}

studentForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const fullName = studentNameInput.value.trim();
  const schoolName = schoolNameInput.value.trim();
  const course = courseInput.value.trim();

  if (!fullName || !schoolName || !course) {
    formMessage.textContent = "Please fill in your full name, school name, and course of study.";
    cardResult.hidden = true;
    return;
  }

  formMessage.textContent = "";

  cardStudentName.textContent = fullName;
  cardSchoolName.textContent = schoolName;
  cardCourse.textContent = course;
  cardNumber.textContent = generateCardNumber();

  cardResult.hidden = false;
});