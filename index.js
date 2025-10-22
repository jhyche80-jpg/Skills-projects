let count = 0;
let rem = 0;
let pastCounts = [];
const countDisplay = document.getElementById("count");
const recallDisplay = document.getElementById("recall");
const button1 = document.getElementById("btn");
const button2 = document.getElementById("resetbtn");
const button3 = document.getElementById("reset_past")


button1.addEventListener("click", () => {
  count++;
  countDisplay.textContent = count;
});

button2.addEventListener("click", () => {
  pastCounts.push(count);
  count = 0;
  countDisplay.textContent = count;
  recallDisplay.textContent = pastCounts.join(", ");
})
button3.addEventListener("click", () => {
  pastCounts=[ ];
  recallDisplay.textContent = "History cleared!";

})



