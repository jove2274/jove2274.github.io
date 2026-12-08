//variable time
const phone = document.getElementById("phone");
const buttons = document.querySelectorAll(".keypad button");
const paradiseButton = document.getElementById("paradise");
const timerDisplay = document.getElementById("timer");

let countdown = null;
let shuffler = null;

//shuffle time
function shuffle() {
  const oldNumbers = Array.from(buttons, function (button) {
    return button.textContent;
  });

  const numbers = [...oldNumbers];
  let hasUnmoved;

  do {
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

//timer..time..
function startTimer() {
  let secondsLeft = 20;
  timerDisplay.textContent = secondsLeft;
  timerDisplay.hidden = false;

  countdown = setInterval(function () {
    secondsLeft--;
    timerDisplay.textContent = secondsLeft;

    if (secondsLeft === 0) {
      reset();
    }
  }, 1000);
}


function stopTimer() {
  clearInterval(countdown);
  countdown = null;
  timerDisplay.hidden = true;
}

//number click, number go in box
function displayNumber(event) {
  const number = event.target.textContent;
  if (shuffler === null) {
    shuffler = setInterval(shuffle, 1000);
  }

  if (countdown === null) {
    startTimer();
  }

  if (phone.value.length < 10) {
    phone.value += number;
  }

  if (phone.value.length === 10) {
    paradiseButton.hidden = false;
  }
}

//reset button yay
function reset() {
  stopTimer();
  phone.value = "";
  paradiseButton.hidden = true;
}

//always check display number tings
buttons.forEach(function (button) {
  button.addEventListener("click", displayNumber);
});

paradiseButton.addEventListener("click", reset);
//im so tired