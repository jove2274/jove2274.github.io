function shuffle(){
    const numbers = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];

    for(let i = numbers.length - 1; i > 0; i--){
        const j = Math.floor(Math.random() * (i + 1));
        [numbers[i], numbers[j]] = [numbers[j], numbers[i]];
    }

    buttons.forEach(function (button, index) {
    button.textContent = numbers[index];
  });
}


const phone = document.getElementById("phone");
const buttons = document.querySelectorAll(".keypad button");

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

buttons.forEach(function (button) {
  button.addEventListener("click", displayNumber);
});

const paradiseButton = document.getElementById("paradise");

