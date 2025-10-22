let count = 0;

const countDisplay = document.getElementById("count");
const button1 = document.getElementById("btn");
button1.addEventListener("click", () => {
  count++;
  countDisplay.textContent = count;
});
const button2 = document.getElementById("resetbtn")
button2.addEventListener("click", () => {
  count = 0
  countDisplay.textContent = count
})




