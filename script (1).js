
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");


navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});


navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});


const regForm = document.getElementById("regForm");
const formMsg = document.getElementById("formMsg");

regForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("fullName");
  const email = document.getElementById("email");
  const errName = document.getElementById("errName");
  const errEmail = document.getElementById("errEmail");

  let valid = true;
  errName.textContent = "";
  errEmail.textContent = "";
  formMsg.textContent = "";


  if (name.value.trim().length < 2) {
    errName.textContent = "Please enter your name.";
    valid = false;
  }


  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
  if (!emailOk) {
    errEmail.textContent = "Please enter a valid email address.";
    valid = false;
  }

  if (!valid) return;


  const people = document.getElementById("tickets").value;
  const activity = document.getElementById("activity").value;

  formMsg.textContent =
    `🌱 Thanks, ${name.value.trim()}! ${people === "1" ? "Your spot is" : people + " spots are"} reserved. See you at the ${activity}!`;

  regForm.reset();
});
