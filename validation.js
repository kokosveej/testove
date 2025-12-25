document.getElementById("reservationForm").addEventListener("submit", function
(e) {
e.preventDefault();
const name = document.getElementById("name").value;
const email = document.getElementById("email").value;
const movie = document.getElementById("movie").value;
const date = document.getElementById("date").value;
const time = document.getElementById("time").value;
if (!name || !email || !movie || !date || !time) {
alert("Моля, попълнете всички полета!");
return;
}
document.getElementById("message").textContent =
" Резервацията е успешна! Очакваме Ви в киното.";
document.getElementById("reservationForm").reset();
});
