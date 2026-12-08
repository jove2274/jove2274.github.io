const phone = document.getElementById("phone");
const buttons = document.querySelectorAll(".keypad button");
const paradiseButton = document.getElementById("paradise");

const originalNumbers = Array.from(buttons, function (button) {
  return button.textContent;
});
//countdown shiz 
let countdown = null;

const originalNumbers = Array.from(buttons, function (button) {
  return button.textContent;
});

//shuffle time
function shuffle() {
  const oldNumbers = Array.from(buttons, function (button) {
    return button.textContent;
  });

  const numbers = [...oldNumbers];
  let hasUnmoved;

  do{
    for (let i = numbers.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [numbers[i], numbers[j]] = [numbers[j], numbers[i]];
    }

    hasUnmoved = numbers.some(function (number, index) {
      return number === oldNumbers[index];
    });
  } 
  while (hasUnmoved);
  buttons.forEach(function (button, index) {
    button.textContent = numbers[index];
  });
}

//number click, number go in box
function displayNumber(event) {
  const number = event.target.textContent;

    if (phone.value.length < 10) {
    phone.value += number;
    }

    if (phone.value.length === 10) {
    paradiseButton.hidden = false;
  }

  shuffle()
}
//always check display number tings
buttons.forEach(function (button) {
  button.addEventListener("click", displayNumber);
});

//reset button yay
function reset(){
  phone.value = "";
  buttons.forEach(function (button, index) {
    button.textContent = originalNumbers[index];
  });
  paradiseButton.hidden = true;
}
  paradiseButton.addEventListener("click", reset);


const timerDisplay = document.getElementById("timer");

 //* Timer that activates when the user inputs the first number. I need to figure out how to do this. :( *// 
// clear the board when timer runs out
// function timer(){
//   var countdown= "0:00";
// }

//*consider having the buttons randomize in intervals rather than on click? 
