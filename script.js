const form = document.querySelector("form");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Application Submitted Successfully!");
  form.reset();
});