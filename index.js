let count = 0;
let rem = 0;
let pastCounts = [];
const countDisplay = document.getElementById("count");
const recallDisplay = document.getElementById("recall");
const messageDisplay = document.getElementById("message")
const button1 = document.getElementById("btn");
const button2 = document.getElementById("resetbtn");
const button3 = document.getElementById("reset_past")


button1.addEventListener("click", () => {
  count++;
  countDisplay.textContent = count;

  if (count === 100){
    messageDisplay.textContent= "Oh you reached 100 clicks......"
  }
  if (count === 200){
    messageDisplay.textContent= "Wow you are really going at it "
  }
  if (count === 300){
    messageDisplay.textContent= "Are you ok???"
  }
  if (count === 400){
    messageDisplay.textContent= " Doesn't your finger get tired"
  }
  if (count === 500){
    messageDisplay.textContent= "😴😴😴😴😴"
  }
  if (count === 550){
    messageDisplay.textContent= "Oh ... youre still at it ...."
  }
  if (count === 600){
    messageDisplay.textContent= "Imma head out you just go get some fresh air or something...."
  }
  if (count === 800){
    messageDisplay.textContent= "I am back!!! Oh you are still at it ..."
  }
  if (count === 875){
    messageDisplay.textContent= "You know theres a life outside of this!"
  }
  if (count === 1000){
    messageDisplay.textContent= "You just keep going im still here 🤭"
  }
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



